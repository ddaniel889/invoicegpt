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
      return res.status(400).json({ message: "Invalid workspace data." });
    }

    const db = await connectDB("db_workspaces"); // usa el nombre correcto de tu base

    // Asegurar un _id único si no viene uno del frontend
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
    res.status(201).json({
      message: "Workspace created successfully.",
      workspace: newWorkspace,
    });
  } catch (error) {
    console.error("Error creating workspace:", error);
    res.status(500).json({ message: "Internal server error." });
  }
};

const updateWorkspaceController = async (req, res) => {
  try {
    const { workspace: workspaceUpdates, workspaceId } = req.body;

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

    const db = await connectDB("db_workspaces");

    // Obtener el workspace existente
    const existing = await db.get(workspaceId).catch((err) => {
      if (err.statusCode === 404) return null;
      throw err;
    });

    if (!existing) {
      return res.status(404).json({ message: "Workspace not found." });
    }

    // Merge: conservar lo que no se actualiza explícitamente
    const updatedWorkspace = {
      ...existing,
      ...workspaceUpdates,
      // Si en workspaceUpdates viene members o countMembers, se aplican; si no, se mantienen los actuales.
      // Si no quieres permitir que ciertos campos se sobrescriban aquí (ej. createdBy), puedes filtrarlos.
      updatedAt: new Date().toISOString(),
      _rev: existing._rev, // necesario para que CouchDB acepte la actualización
    };

    const insertResult = await db.insert(updatedWorkspace);

    // actualizar _rev en el objeto devuelto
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
      return res.status(400).json({ message: "Missing userId parameter." });
    }

    const db = await connectDB("db_workspaces");

    let selector = {
      members: {
        $elemMatch: { _id: userId },
      },
    };

    // Aplica búsqueda por título usando regex (case-insensitive)
    if (search) {
      selector.title = {
        $regex: `(?i)${search}`,
      };
    }

    const result = await db.find({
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
    console.error("Error fetching workspaces by member:", error);
    res.status(500).json({ message: "Internal server error." });
  }
};

const inviteUsersToWorkspaceController = async (req, res) => {
  try {
    let { emails, workspaceId, role } = req.body;

    // Normalizar: puede venir string con comas, o array (cada elemento también puede tener comas)
    if (typeof emails === "string") {
      emails = emails.split(",");
    } else if (Array.isArray(emails)) {
      emails = emails.flatMap((e) =>
        typeof e === "string" ? e.split(",") : []
      );
    }

    // Trim y filtrar vacíos
    emails = (emails || [])
      .map((e) => (typeof e === "string" ? e.trim() : ""))
      .filter((e) => e);

    if (!Array.isArray(emails) || emails.length === 0) {
      return res
        .status(400)
        .json({ message: "emails must be a non-empty array." });
    }

    if (!workspaceId) {
      return res.status(400).json({ message: "workspaceId is required." });
    }
    if (!role || typeof role !== "object") {
      return res
        .status(400)
        .json({ message: "role is required and must be an object." });
    }

    const accountsDb = await connectDB("db_accounts");
    const workspacesDb = await connectDB("db_workspaces");

    // Buscar cuentas por email
    const accountsRes = await accountsDb.find({
      selector: {
        email: { $in: emails },
      },
      fields: ["_id", "email", "nombre", "profileImage"],
    });

    const foundAccounts = accountsRes.docs || [];
    console.log("foundAccounts", foundAccounts);
    const foundEmails = foundAccounts.map((a) => a.email);
    const notFoundEmails = emails.filter((e) => !foundEmails.includes(e));
    if (foundAccounts.length === 0) {
      return res.json({
        success: false,
        code: "NO_ACCOUNTS_FOUND",
        message: "No accounts found for provided emails.",
        notFoundEmails,
      });
    }

    // Obtener workspace
    const workspaceDoc = await workspacesDb.get(workspaceId).catch((err) => {
      if (err.statusCode === 404) return null;
      throw err;
    });

    if (!workspaceDoc) {
      return res.status(404).json({ message: "Workspace not found." });
    }

    // Asegurar que members exista como arreglo
    const existingMembers = Array.isArray(workspaceDoc.members)
      ? workspaceDoc.members
      : [];

    // Agregar cada cuenta (sin duplicados) con role y status pending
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
    // Enviar invitaciones por cada nuevo miembro (no bloquea si alguna falla)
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

    if (newMembers.length === 0) {
      return res.status(200).json({
        message:
          "No new members added (they might already be in the workspace).",
        workspace: workspaceDoc,
        notFoundEmails,
      });
    }

    // Actualizar workspace con los nuevos miembros
    const updatedWorkspace = {
      ...workspaceDoc,
      members: [...existingMembers, ...newMembers],
    };

    // Guardar con la misma _rev
    await workspacesDb.insert(updatedWorkspace);

    res.status(200).json({
      message: "Invitations created (pending) for users.",
      workspace: updatedWorkspace,
      notFoundEmails,
    });
  } catch (error) {
    console.error("Error inviting users to workspace:", error);
    res.status(500).json({ message: "Internal server error." });
  }
};

const getMembersSelectedWorkspacesController = async (req, res) => {
  try {
    // const { userId } = req.params;
    const { user } = req;
    const { search } = req.query;
    const userId = user._id;

    if (!userId) {
      return res.status(400).json({ message: "Missing userId parameter." });
    }

    const accountsDb = await connectDB("db_accounts");
    const workspacesDb = await connectDB("db_workspaces");

    // Obtener la cuenta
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

    // Obtener el workspace correspondiente
    const workspace = await workspacesDb
      .get(selectedWorkspace, {
        // Proyección para traer solo el campo members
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

    // Guardar currentMember desde los datos originales
    const currentMember = originalMembers.find((m) => m._id === userId) || null;

    // Aplicar filtro de búsqueda sobre una copia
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
// memberSince:new Date().toISOString()
const updateMemberStatusController = async (req, res) => {
  try {
    const { userId, workspaceId, type } = req.body;
 
    if (!userId || !workspaceId || !type) {
      return res
        .status(400)
        .json({ message: "userId, workspaceId and type are required." });
    }

    if (!["denied", "accepted"].includes(type)) {
      return res
        .status(400)
        .json({ message: "type must be either 'denied' or 'accepted'." });
    }

    const workspacesDb = await connectDB("db_workspaces");

    // Obtener workspace
    const workspaceDoc = await workspacesDb.get(workspaceId).catch((err) => {
      if (err.statusCode === 404) return null;
      throw err;
    });

    if (!workspaceDoc) {
      return res.status(404).json({ message: "Workspace not found." });
    }

    const existingMembers = Array.isArray(workspaceDoc.members)
      ? workspaceDoc.members
      : [];

    const memberIndex = existingMembers.findIndex((m) => m._id === userId);
    if (memberIndex === -1) {
      return res
        .status(404)
        .json({ message: "Member not found in workspace." });
    }

    // Clonar para no mutar directamente
    const updatedMembers = [...existingMembers];
    let shouldIncrement = false;
    if (type === "denied") {
      // Remover el miembro
      updatedMembers.splice(memberIndex, 1);
    } else if (type === "accepted") {
      const member = { ...updatedMembers[memberIndex] };

      const wasPending = member.status === "pending";
      // eliminar status si existía
      if ("status" in member) {
        delete member.status;
      }

      // si no tenía memberSince, se considera primera vez aceptando (pero también se checa historial)
      if (!member.memberSince) {
        member.memberSince = new Date().toISOString();
      }

      updatedMembers[memberIndex] = member;

      // decidir si aumentar countMembers: solo si userId no está en historicalMembers
      const historical = Array.isArray(workspaceDoc.historicalMembers)
        ? workspaceDoc.historicalMembers
        : [];

      if (!historical.includes(userId)) {
        shouldIncrement = true;
      }
    }

    // Preparar histórico (solo se agrega en accepted si no estaba)
    const newHistorical = Array.isArray(workspaceDoc.historicalMembers)
      ? [...workspaceDoc.historicalMembers]
      : [];

    if (type === "accepted" && !newHistorical.includes(userId)) {
      newHistorical.push(userId);
    }

    // Construir workspace actualizado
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
      message: "Member update applied.",
      workspace: updatedWorkspace,
    });
  } catch (error) {
    console.error("Error updating member status:", error);
    res.status(500).json({ message: "Internal server error." });
  }
};


const deleteWorkspaceController = async (req, res) => {
  try {
    const { workspaceId } = req.params;
    if (!workspaceId) {
      return res.status(400).json({ message: "Missing workspaceId parameter." });
    }

    const db = await connectDB("db_workspaces");

    // Obtener documento para obtener _rev
    const doc = await db.get(workspaceId).catch((err) => {
      if (err.statusCode === 404) {
        return null;
      }
      throw err;
    });

    if (!doc) {
      return res.status(404).json({ message: "Workspace not found." });
    }

    // Eliminar documento
    await db.destroy(workspaceId, doc._rev);

    return res.status(200).json({ message: "Workspace deleted successfully." });
  } catch (error) {
    console.error("Error deleting workspace:", error);
    return res.status(500).json({ message: "Internal server error." });
  }
};
const getSelectedWorkspaceController = async (req, res) => {
  try {
    const { user } = req; // Suponiendo que `user` viene del middleware de autenticación
    const userId = user?._id;

    // Alternativa: si usas params en lugar del user del token
    // const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({ message: "Missing userId." });
    }

    const accountsDb = await connectDB("db_accounts");
    const workspacesDb = await connectDB("db_workspaces");

    // 1. Obtener la cuenta del usuario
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

    // 2. Obtener el workspace completo usando el selectedWorkspace como _id
    const workspace = await workspacesDb.get(selectedWorkspace).catch((err) => {
      if (err.statusCode === 404) return null;
      throw err;
    });

    if (!workspace) {
      return res.status(404).json({ message: "Selected workspace not found in database." });
    }

  

    // 4. Retornar el workspace completo + información útil
    return res.status(200).json({
      workspace, // ← Todo el objeto del workspace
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

    // Validaciones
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

    const db = await connectDB("db_workspaces"); // Asume que tienes una función connectDB

    // 1. Obtener el workspace
    let workspace;
    try {
      workspace = await db.get(workspaceId);
    } catch (err) {
      if (err.statusCode === 404) {
        return res.status(404).json({ message: "Workspace not found." });
      }
      throw err;
    }

    // 2. Verificar que tenga miembros
    if (!Array.isArray(workspace.members)) {
      return res.status(400).json({ message: "Workspace has no members list." });
    }
console.log('memberId',memberId)
    // 3. Buscar y actualizar el miembro
    const memberIndex = workspace.members.findIndex(m => m._id === memberId);

    if (memberIndex === -1) {
      return res.status(404).json({ message: "Member not found in workspace." });
    }

    // Actualizar el rol
    workspace.members[memberIndex].role = role;
    workspace.updatedAt = new Date().toISOString(); // Opcional: actualizar timestamp

    // 4. Guardar el documento actualizado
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

    // Validaciones iniciales
    if (!workspaceId || !memberId) {
      return res.status(400).json({
        message: "Missing workspaceId or memberId in URL parameters.",
      });
    }

    const db = await connectDB("db_workspaces"); // Asume que tienes connectDB

    let workspace;
    try {
      workspace = await db.get(workspaceId);
    } catch (err) {
      if (err.statusCode === 404) {
        return res.status(404).json({ message: "Workspace not found." });
      }
      throw err;
    }

    // Verificar que el campo `members` exista y sea un array
    if (!Array.isArray(workspace.members)) {
      return res.status(400).json({ message: "Invalid members list." });
    }

    // Buscar el índice del miembro
    const memberIndex = workspace.members.findIndex(m => m._id === memberId);

    if (memberIndex === -1) {
      return res.status(404).json({ message: "Member not found in workspace." });
    }

    // ⚠️ Opcional: Evitar eliminar al creador del workspace
    if (workspace.createdBy === memberId) {
      return res.status(400).json({
        message: "Cannot remove the creator of the workspace.",
      });
    }

    // Eliminar al miembro del array
    workspace.members.splice(memberIndex, 1);
    workspace.updatedAt = new Date().toISOString();

    // Guardar el documento actualizado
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
};
