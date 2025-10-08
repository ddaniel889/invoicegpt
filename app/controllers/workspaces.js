const path = require("path");
const fs = require("fs");
const nano = require("nano")("http://admin:1234@127.0.0.1:5984");
const { v4: uuidv4 } = require("uuid");
const { connectDB } = require("./utils");
const jwt = require("jsonwebtoken");
const { catchedAsync } = require("../utils/err");
const { sendWorkspacesInvitation } = require("../services/email");

const createWorkspaceController = async (req, res) => {
  try {
    const { workspace, createdBy, owner } = req.body;
    if (!workspace || typeof workspace !== "object") {
      return res.status(400).json({ message: "Datos de workspace inválidos." });
    }
    const db = await connectDB("db_workspaces"); 

    const newWorkspace = {
      _id: uuidv4(),
      ...workspace,
      createdAt: workspace.createdAt || new Date().toISOString(),
      createdBy,
      members: [
        {
          _id: createdBy,
          role: {
            type: "owner",
          },
          email: owner?.email,
          name: owner?.nombre,
          profileImage: owner?.profileImage,
          memberSince: new Date().toISOString(),
        },
      ],
    };

    await db.insert(newWorkspace);

    const dbAccounts = await connectDB("db_accounts");

    let account;
    try {
      const selector = {
        selector: {
          email: owner?.email
        },
        limit: 1
      };
      const result = await dbAccounts.find(selector);
      account = result.docs && result.docs.length > 0 ? result.docs[0] : null;
    } catch (err) {
      console.error("Error buscando la cuenta del owner:", err);
      account = null;
    }

    if (account) {
      if (!Array.isArray(account.workspacesOwner)) {
        account.workspacesOwner = [];
      }
      if (!Array.isArray(account.workspacesMember)) {
        account.workspacesMember = [];
      }

      if (!account.workspacesOwner.includes(newWorkspace._id)) {
        account.workspacesOwner.push(newWorkspace._id);
      }
      if (!account.workspacesMember.includes(newWorkspace._id)) {
        account.workspacesMember.push(newWorkspace._id);
      }

      try {
        await dbAccounts.insert({
          ...account,
          _rev: account._rev
        });
      } catch (err) {
        console.error("Error actualizando la cuenta con los workspaces:", err);
      }
    } else {
      console.warn("No se encontró la cuenta del owner para actualizar los workspaces.");
    }

    res.status(201).json({
      message: "Workspace creado exitosamente.",
      workspace: newWorkspace,
    });
  } catch (error) {
    console.error("Error creando workspace:", error);
    res.status(500).json({ message: "Error interno del servidor." });
  }
};

const updateWorkspaceController = async (req, res) => {
  try {
    const { workspace: workspaceUpdates, workspaceId, roles } = req.body;
    console.log(workspaceId,"workspaceId")
    if (!workspaceId) {
      return res
        .status(400)
        .json({ message: "workspaceId is required in params." });
    }

    if (!workspaceUpdates || typeof workspaceUpdates !== "object") {
      return res
        .status(400)
        .json({ message: "workspace updates must be an object." });
    }
    console.log(roles,'roles')
     if (roles !== undefined) {
      if (!Array.isArray(roles)) {
        return res.status(400).json({ message: "roles must be an array." });
      }
      for (const role of roles) {
        if (typeof role !== "object" || role === null) {
          return res.status(400).json({ message: "Each role must be an object." });
        }
      }
    }

    const db = await connectDB("db_workspaces");

    const existing = await db.get(workspaceId).catch((err) => {
      if (err.statusCode === 404) return null;
      throw err;
    });

    if (!existing) {
      return res.status(404).json({ message: "Workspace not found." });
    }

    const updatedWorkspace = {
      ...existing,
      ...workspaceUpdates,
      ...(roles !== undefined && { roles }),
      updatedAt: new Date().toISOString(),
      _rev: existing._rev,
    };

    const insertResult = await db.insert(updatedWorkspace);

    updatedWorkspace._rev = insertResult.rev;

    res.status(200).json({
      message: "Workspace updated successfully.",
      workspace: updatedWorkspace,
    });
  } catch (error) {
    console.error("Error updating workspace:", error);
    res.status(500).json({ message: "Internal server error." });
  }
};

const getWorkspacesByMemberController = async (req, res) => {
  try {
    const { userId } = req.params;
    const { search } = req.query;
    if (!userId) {
      return res.status(400).json({ message: "Falta el parámetro userId." });
    }

    const accountsDb = await connectDB("db_accounts");
    const userAccount = await accountsDb.get(userId).catch((err) => {
      if (err.statusCode === 404) return null;
      throw err;
    });

    if (!userAccount) {
      return res.status(404).json({ message: "Usuario no encontrado." });
    }

    const workspacesMember = Array.isArray(userAccount.workspacesMember)
      ? userAccount.workspacesMember
      : [];

    if (workspacesMember.length === 0) {
      return res.status(200).json({ workspaces: [] });
    }

    const workspacesDb = await connectDB("db_workspaces");

    let selector = {
      _id: { $in: workspacesMember },
    };

    if (search) {
      selector.title = {
        $regex: `(?i)${search}`,
      };
    }

    const result = await workspacesDb.find({
      selector,
      limit: 999999,
    });

    const workspaces = (result.docs || []).map((workspace) => {
      const members = Array.isArray(workspace.members) ? workspace.members : [];
      const currentMember = members.find((m) => m._id === userId) || null;
      return {
        ...workspace,
        currentMember,
      };
    });

    res.status(200).json({
      workspaces,
    });
  } catch (error) {
    console.error("Error al obtener workspaces por miembro:", error);
    res.status(500).json({ message: "Error interno del servidor." });
  }
};

const inviteUsersToWorkspaceController = async (req, res) => {
  try {
    let { emails, workspaceId, role } = req.body;

    if (typeof emails === "string") {
      emails = emails.split(",");
    } else if (Array.isArray(emails)) {
      emails = emails.flatMap((e) =>
        typeof e === "string" ? e.split(",") : []
      );
    }

    emails = (emails || [])
      .map((e) => (typeof e === "string" ? e.trim() : ""))
      .filter((e) => e);

    if (!Array.isArray(emails) || emails.length === 0) {
      return res
        .status(400)
        .json({ message: "El campo 'emails' debe ser un array no vacío." });
    }

    if (!workspaceId) {
      return res.status(400).json({ message: "El campo 'workspaceId' es requerido." });
    }
    if (!role || typeof role !== "object") {
      return res
        .status(400)
        .json({ message: "El campo 'role' es requerido y debe ser un objeto." });
    }

    const accountsDb = await connectDB("db_accounts");
    const workspacesDb = await connectDB("db_workspaces");

    const accountsRes = await accountsDb.find({
      selector: {
        email: { $in: emails },
      },
      fields: ["_id", "email", "nombre", "profileImage", "workspacesMember", "workspacesOwner"],
    });

    const foundAccounts = accountsRes.docs || [];
    const foundEmails = foundAccounts.map((a) => a.email);
    const notFoundEmails = emails.filter((e) => !foundEmails.includes(e));
    if (foundAccounts.length === 0) {
      return res.json({
        success: false,
        code: "NO_ACCOUNTS_FOUND",
        message: "No se encontraron cuentas para los emails proporcionados.",
        notFoundEmails,
      });
    }

    const workspaceDoc = await workspacesDb.get(workspaceId).catch((err) => {
      if (err.statusCode === 404) return null;
      throw err;
    });

    if (!workspaceDoc) {
      return res.status(404).json({ message: "Workspace no encontrado." });
    }

    const existingMembers = Array.isArray(workspaceDoc.members)
      ? workspaceDoc.members
      : [];

    const accountIdsToAdd = foundAccounts.map((acc) => acc._id);
    const newMembers = accountIdsToAdd.reduce((accum, accountId) => {
      const already = existingMembers.find((m) => m._id === accountId);
      if (!already) {
        const account = foundAccounts.find((a) => a._id === accountId);
        accum.push({
          _id: accountId,
          role,
          status: "pending",
          email: account?.email,
          name: account?.nombre,
          language: account?.language || "Español",
          profileImage: account?.profileImage,
        });
      }
      return accum;
    }, []);

    if (newMembers.length > 0) {
      await Promise.allSettled(
        newMembers.map((member) =>
          sendWorkspacesInvitation(
            member.name,
            member.email,
            member.language || "Español",
            workspaceId
          )
        )
      );
    }


    for (const account of foundAccounts) {
      let needsUpdate = false;
      let updatedAccount = { ...account };

      
      if (!Array.isArray(updatedAccount.workspacesMember)) {
        updatedAccount.workspacesMember = [];
        needsUpdate = true;
      }
    

      
      if (!updatedAccount.workspacesMember.includes(workspaceId)) {
        updatedAccount.workspacesMember.push(workspaceId);
        needsUpdate = true;
      }

      
      if (needsUpdate) {
        
        let dbAccount = account;
        if (!account._rev) {
          dbAccount = await accountsDb.get(account._id);
        }
        await accountsDb.insert({
          ...dbAccount,
          workspacesMember: updatedAccount.workspacesMember,
        });
      }
    }

    if (newMembers.length === 0) {
      return res.status(200).json({
        message:
          "No se agregaron nuevos miembros (puede que ya estén en el workspace).",
        workspace: workspaceDoc,
        notFoundEmails,
      });
    }

    
    const updatedWorkspace = {
      ...workspaceDoc,
      members: [...existingMembers, ...newMembers],
    };

    
    await workspacesDb.insert(updatedWorkspace);

    res.status(200).json({
      message: "Invitaciones creadas (pendientes) para los usuarios.",
      workspace: updatedWorkspace,
      notFoundEmails,
    });
  } catch (error) {
    console.error("Error al invitar usuarios al workspace:", error);
    res.status(500).json({ message: "Error interno del servidor." });
  }
};

const getMembersSelectedWorkspacesController = async (req, res) => {
  try {
    const { user } = req;
    const { search } = req.query;
    const userId = user._id;

    if (!userId) {
      return res.status(400).json({ message: "Missing userId parameter." });
    }

    const accountsDb = await connectDB("db_accounts");
    const workspacesDb = await connectDB("db_workspaces");

    
    const account = await accountsDb.get(userId).catch((err) => {
      if (err.statusCode === 404) return null;
      throw err;
    });

    if (!account) {
      return res.status(404).json({ message: "Account not found." });
    }

    const { selectedWorkspace } = account;
    if (!selectedWorkspace) {
      return res
        .status(400)
        .json({ message: "User does not have a selectedWorkspace." });
    }

    
    const workspace = await workspacesDb
      .get(selectedWorkspace, {
        
        fields: ["members"],
      })
      .catch((err) => {
        if (err.statusCode === 404) return null;
        throw err;
      });
    if (!workspace) {
      return res.status(404).json({ message: "Selected workspace not found." });
    }

    const originalMembers = Array.isArray(workspace.members)
      ? workspace.members
      : [];

    
    const currentMember = originalMembers.find((m) => m._id === userId) || null;

    
    let filteredMembers = originalMembers;
    if (search && search.trim() !== "") {
      const lowerSearch = search.toLowerCase();
      filteredMembers = originalMembers.filter(
        (m) =>
          (typeof m.name === "string" &&
            m.name.toLowerCase().includes(lowerSearch)) ||
          (typeof m.email === "string" &&
            m.email.toLowerCase().includes(lowerSearch))
      );
    }

    res
      .status(200)
      .json({ members: filteredMembers, accountInfo: currentMember });
  } catch (error) {
    console.error("Error fetching selected workspace members for user:", error);
    res.status(500).json({ message: "Internal server error." });
  }
};
const updateMemberStatusController = async (req, res) => {
  try {
    const { userId, workspaceId, type } = req.body;

    if (!userId || !workspaceId || !type) {
      return res
        .status(400)
        .json({ message: "userId, workspaceId y type son requeridos." });
    }

    if (!["denied", "accepted"].includes(type)) {
      return res
        .status(400)
        .json({ message: "type debe ser 'denied' o 'accepted'." });
    }

    const workspacesDb = await connectDB("db_workspaces");
    const accountsDb = await connectDB("db_accounts");

    
    const workspaceDoc = await workspacesDb.get(workspaceId).catch((err) => {
      if (err.statusCode === 404) return null;
      throw err;
    });

    if (!workspaceDoc) {
      return res.status(404).json({ message: "Workspace no encontrado." });
    }

    const existingMembers = Array.isArray(workspaceDoc.members)
      ? workspaceDoc.members
      : [];

    const memberIndex = existingMembers.findIndex((m) => m._id === userId);
    if (memberIndex === -1) {
      return res
        .status(404)
        .json({ message: "Miembro no encontrado en el workspace." });
    }

    const updatedMembers = [...existingMembers];
    let shouldIncrement = false;
    if (type === "denied") {
      
      updatedMembers.splice(memberIndex, 1);

      
      try {
        
        const selector = {
          selector: {
            _id: userId
          },
          limit: 1
        };
        const result = await accountsDb.find(selector);
        let account = result.docs && result.docs.length > 0 ? result.docs[0] : null;

        if (account) {
          if (Array.isArray(account.workspacesMember)) {
            account.workspacesMember = account.workspacesMember.filter(id => id !== workspaceId);
          }
          await accountsDb.insert({
            ...account,
            _rev: account._rev
          });
        } else {
          console.warn("No se encontró la cuenta del usuario para actualizar workspacesMember.");
        }
      } catch (err) {
        console.error("Error al actualizar la cuenta del usuario al denegar:", err);
      }
    } else if (type === "accepted") {
      const member = { ...updatedMembers[memberIndex] };

      const wasPending = member.status === "pending";
      if ("status" in member) {
        delete member.status;
      }

      if (!member.memberSince) {
        member.memberSince = new Date().toISOString();
      }

      updatedMembers[memberIndex] = member;

      const historical = Array.isArray(workspaceDoc.historicalMembers)
        ? workspaceDoc.historicalMembers
        : [];

      if (!historical.includes(userId)) {
        shouldIncrement = true;
      }

      try {
        const selector = {
          selector: {
            _id: userId
          },
          limit: 1
        };
        const result = await accountsDb.find(selector);
        let account = result.docs && result.docs.length > 0 ? result.docs[0] : null;

        if (account) {
          if (!Array.isArray(account.workspacesMember)) {
            account.workspacesMember = [];
          }
          if (!account.workspacesMember.includes(workspaceId)) {
            account.workspacesMember.push(workspaceId);
          }
          await accountsDb.insert({
            ...account,
            _rev: account._rev
          });
        } else {
          console.warn("No se encontró la cuenta del usuario para actualizar workspacesMember.");
        }
      } catch (err) {
        console.error("Error actualizando workspacesMember en la cuenta:", err);
      }
    }

    const newHistorical = Array.isArray(workspaceDoc.historicalMembers)
      ? [...workspaceDoc.historicalMembers]
      : [];

    if (type === "accepted" && !newHistorical.includes(userId)) {
      newHistorical.push(userId);
    }

    const updatedWorkspace = {
      ...workspaceDoc,
      members: updatedMembers,
      historicalMembers: newHistorical,
      countMembers:
        typeof workspaceDoc.countMembers === "number"
          ? workspaceDoc.countMembers + (shouldIncrement ? 1 : 0)
          : shouldIncrement
            ? 1
            : 0,
    };

    await workspacesDb.insert(updatedWorkspace);

    res.status(200).json({
      message: "Actualización de miembro aplicada.",
      workspace: updatedWorkspace,
    });
  } catch (error) {
    console.error("Error actualizando el estado del miembro:", error);
    res.status(500).json({ message: "Error interno del servidor." });
  }
};


const deleteWorkspaceController = async (req, res) => {
  try {
    const { workspaceId } = req.params;
    if (!workspaceId) {
      return res.status(400).json({ message: "Falta el parámetro workspaceId." });
    }

    const db = await connectDB("db_workspaces");

    const allWorkspaces = await db.list({ include_docs: false });
    const totalWorkspaces = allWorkspaces.rows.length;

    if (totalWorkspaces <= 1) {
      return res.status(400).json({
        message: "No se puede eliminar el último workspace. Debe haber al menos uno."
      });
    }

    const doc = await db.get(workspaceId).catch((err) => {
      if (err.statusCode === 404) {
        return null;
      }
      throw err;
    });

    if (!doc) {
      return res.status(404).json({ message: "Workspace no encontrado." });
    }

    const members = Array.isArray(doc.members) ? doc.members : [];
    const accountsDb = await connectDB("db_accounts");

    for (const member of members) {
      const memberId = member._id;
      if (!memberId) continue;

      const account = await accountsDb.get(memberId).catch((err) => {
        if (err.statusCode === 404) return null;
        throw err;
      });

      let debeActualizar = false;
      let newWorkspacesMember = account && Array.isArray(account.workspacesMember)
        ? account.workspacesMember.filter(id => id !== workspaceId)
        : undefined;
      let newWorkspacesOwner = account && Array.isArray(account.workspacesOwner)
        ? account.workspacesOwner.filter(id => id !== workspaceId)
        : undefined;

      if (
        account &&
        Array.isArray(account.workspacesMember) &&
        newWorkspacesMember.length !== account.workspacesMember.length
      ) {
        debeActualizar = true;
      }

      if (
        account &&
        Array.isArray(account.workspacesOwner) &&
        newWorkspacesOwner.length !== account.workspacesOwner.length
      ) {
        debeActualizar = true;
      }

      if (account && debeActualizar) {
        await accountsDb.insert({
          ...account,
          workspacesMember: newWorkspacesMember !== undefined ? newWorkspacesMember : account.workspacesMember,
          workspacesOwner: newWorkspacesOwner !== undefined ? newWorkspacesOwner : account.workspacesOwner,
          _rev: account._rev
        });
      }
    }

    if (doc.createdBy) {
      const ownerAccount = await accountsDb.get(doc.createdBy).catch((err) => {
        if (err.statusCode === 404) return null;
        throw err;
      });
      if (ownerAccount && Array.isArray(ownerAccount.workspacesOwner)) {
        const newWorkspacesOwner = ownerAccount.workspacesOwner.filter(id => id !== workspaceId);
        if (newWorkspacesOwner.length !== ownerAccount.workspacesOwner.length) {
          await accountsDb.insert({
            ...ownerAccount,
            workspacesOwner: newWorkspacesOwner,
            _rev: ownerAccount._rev
          });
        }
      }
    }

    await db.destroy(workspaceId, doc._rev);

    return res.status(200).json({ message: "Workspace eliminado exitosamente." });
  } catch (error) {
    console.error("Error al eliminar el workspace:", error);
    return res.status(500).json({ message: "Error interno del servidor." });
  }
};
const getSelectedWorkspaceController = async (req, res) => {
  try {
    const { user } = req; 
    const userId = user?._id;

    if (!userId) {
      return res.status(400).json({ message: "Missing userId." });
    }

    const accountsDb = await connectDB("db_accounts");
    const workspacesDb = await connectDB("db_workspaces");

    const account = await accountsDb.get(userId).catch((err) => {
      if (err.statusCode === 404) return null;
      throw err;
    });

    if (!account) {
      return res.status(404).json({ message: "Account not found." });
    }

    const { selectedWorkspace } = account;
    if (!selectedWorkspace) {
      return res.status(400).json({
        message: "User does not have a selected workspace.",
      });
    }

    const workspace = await workspacesDb.get(selectedWorkspace).catch((err) => {
      if (err.statusCode === 404) return null;
      throw err;
    });

    if (!workspace) {
      return res.status(404).json({ message: "Selected workspace not found in database." });
    }

  

    return res.status(200).json({
      workspace, 
    });
  } catch (error) {
    console.error("Error fetching selected workspace:", error);
    return res.status(500).json({ message: "Internal server error." });
  }
};
const updateMemberRoleController = async (req, res) => {
  try {
    const { workspaceId, memberId } = req.params;
    const { role } = req.body;

    if (!workspaceId || !memberId) {
      return res.status(400).json({
        message: "Missing workspaceId or memberId in URL parameters.",
      });
    }

    if (!role) {
      return res.status(400).json({
        message: "Missing role in request body.",
      });
    }

    const db = await connectDB("db_workspaces"); 

    let workspace;
    try {
      workspace = await db.get(workspaceId);
    } catch (err) {
      if (err.statusCode === 404) {
        return res.status(404).json({ message: "Workspace not found." });
      }
      throw err;
    }


    if (!Array.isArray(workspace.members)) {
      return res.status(400).json({ message: "Workspace has no members list." });
    }
    
    const memberIndex = workspace.members.findIndex(m => m._id === memberId);

    if (memberIndex === -1) {
      return res.status(404).json({ message: "Member not found in workspace." });
    }

    
    workspace.members[memberIndex].role = role;
    workspace.updatedAt = new Date().toISOString(); 

    
    try {
      const response = await db.insert(workspace);
      return res.status(200).json({
        message: "Member role updated successfully.",
        rev: response.rev,
        workspaceId,
        memberId,
        role,
      });
    } catch (err) {
      console.error("Error saving updated workspace:", err);
      return res.status(500).json({ message: "Failed to save updated workspace." });
    }
  } catch (error) {
    console.error("Error in updateMemberRoleController:", error);
    return res.status(500).json({ message: "Internal server error." });
  }
};


const removeMemberFromWorkspaceController = async (req, res) => {
  try {
    const { workspaceId, memberId } = req.params;

    
    if (!workspaceId || !memberId) {
      return res.status(400).json({
        message: "Missing workspaceId or memberId in URL parameters.",
      });
    }

    const db = await connectDB("db_workspaces"); 

    let workspace;
    try {
      workspace = await db.get(workspaceId);
    } catch (err) {
      if (err.statusCode === 404) {
        return res.status(404).json({ message: "Workspace not found." });
      }
      throw err;
    }

    
    if (!Array.isArray(workspace.members)) {
      return res.status(400).json({ message: "Invalid members list." });
    }

    
    const memberIndex = workspace.members.findIndex(m => m._id === memberId);

    if (memberIndex === -1) {
      return res.status(404).json({ message: "Member not found in workspace." });
    }

    
    if (workspace.createdBy === memberId) {
      return res.status(400).json({
        message: "Cannot remove the creator of the workspace.",
      });
    }

    
    workspace.members.splice(memberIndex, 1);
    workspace.updatedAt = new Date().toISOString();


    try {
      const response = await db.insert(workspace);
      return res.status(200).json({
        message: "Member removed successfully.",
        rev: response.rev,
        workspaceId,
        memberId,
      });
    } catch (err) {
      console.error("Error saving updated workspace:", err);
      return res.status(500).json({ message: "Failed to save changes." });
    }
  } catch (error) {
    console.error("Error in removeMemberFromWorkspaceController:", error);
    return res.status(500).json({ message: "Internal server error." });
  }
};

const getUserInfoInWorkspaceController = async (req, res) => {
  try {
    const { userId, workspaceId } = req.params;
    
    if (!userId || !workspaceId) {
      return res.status(400).json({ 
        message: "Se requieren tanto userId como workspaceId." 
      });
    }

    const db = await connectDB("db_workspaces");
    
    const workspace = await db.get(workspaceId).catch((err) => {
      if (err.statusCode === 404) return null;
      throw err;
    });

    if (!workspace) {
      return res.status(404).json({ 
        message: "Workspace no encontrado." 
      });
    }

    const members = Array.isArray(workspace.members) ? workspace.members : [];
    const userInfo = members.find(member => member._id === userId);
    if (!userInfo) {
      return res.status(404).json({ 
        message: "Usuario no encontrado en este workspace." 
      });
    }

    const accountsDb = await connectDB("db_accounts");
    let userAccount = null;
    
    try {
      userAccount = await accountsDb.get(userId);
    } catch (err) {
      if (err.statusCode !== 404) {
        console.error("Error obteniendo información de la cuenta:", err);
      }
    }

    const userWorkspaceInfo = {
      ...userInfo,
      workspaceId: workspace._id,
      workspaceTitle: workspace.title,
      workspaceDescription: workspace.description,
      workspaceType: workspace.type,
      workspaceSettings: workspace.settings,
      accountInfo: userAccount ? {
        email: userAccount.email,
        nombre: userAccount.nombre,
        apellido: userAccount.apellido,
        profileImage: userAccount.profileImage,
        plan: userAccount.plan,
        status: userAccount.status
      } : null
    };

    res.status(200).json({
      message: "Información del usuario en el workspace obtenida exitosamente.",
      userWorkspaceInfo
    });

  } catch (error) {
    console.error("Error obteniendo información del usuario en el workspace:", error);
    res.status(500).json({ 
      message: "Error interno del servidor." 
    });
  }
};

module.exports = {
  createWorkspaceController: catchedAsync(createWorkspaceController),
  getWorkspacesByMemberController: catchedAsync(
    getWorkspacesByMemberController
  ),
  inviteUsersToWorkspaceController: catchedAsync(
    inviteUsersToWorkspaceController
  ),
  getMembersSelectedWorkspacesController: catchedAsync(
    getMembersSelectedWorkspacesController
  ),
  updateMemberStatusController: catchedAsync(updateMemberStatusController),
  updateWorkspaceController: catchedAsync(updateWorkspaceController),
  deleteWorkspaceController: catchedAsync(deleteWorkspaceController),
  getSelectedWorkspaceController: catchedAsync(getSelectedWorkspaceController),
  updateMemberRoleController: catchedAsync(updateMemberRoleController),
  removeMemberFromWorkspaceController: catchedAsync(removeMemberFromWorkspaceController),
  getUserInfoInWorkspaceController: catchedAsync(getUserInfoInWorkspaceController)
};
