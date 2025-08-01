const path = require("path");
const fs = require("fs");
const nano = require("nano")("http://admin:1234@127.0.0.1:5984");
const { v4: uuidv4 } = require("uuid");
const { connectDB } = require("./utils");
const jwt = require("jsonwebtoken");
const { catchedAsync } = require("../utils/err");

const createWorkspaceController = async (req, res) => {
  try {
    const { workspace, createdBy,owner } = req.body;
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
            type:"owner"
          },
          email:owner?.email,
          name:owner?.nombre,
          profileImage:owner?.profileImage,
          memberSince:new Date().toISOString()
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

const getWorkspacesByMemberController = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({ message: "Missing userId parameter." });
    }

    const db = await connectDB("db_workspaces");

    const result = await db.find({
      selector: {
        members: {
          $elemMatch: { _id: userId },
        },
      },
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
      return res.status(404).json({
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
          profileImage: account?.profileImage,
          memberSince:new Date().toISOString()
        });
      }
      return accum;
    }, []);
    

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
    const workspace = await workspacesDb.get(selectedWorkspace).catch((err) => {
      if (err.statusCode === 404) return null;
      throw err;
    });

    if (!workspace) {
      return res.status(404).json({ message: "Selected workspace not found." });
    }

    const members = Array.isArray(workspace.members) ? workspace.members : [];
    // Buscar el miembro que corresponde al userId
    const currentMember = members.find((m) => m._id === userId) || null;
    res.status(200).json({ members, accountInfo:currentMember });
  } catch (error) {
    console.error("Error fetching selected workspace members for user:", error);
    res.status(500).json({ message: "Internal server error." });
  }
};

const updateMemberStatusController = async (req, res) => {
  try {
    const { userId, workspaceId, type } = req.body;
console.log('userId',userId)
console.log('workspaceId',workspaceId)
console.log('type',type)
    if (!userId || !workspaceId || !type) {
      return res.status(400).json({ message: "userId, workspaceId and type are required." });
    }

    if (!["denied", "accepted"].includes(type)) {
      return res.status(400).json({ message: "type must be either 'denied' or 'accepted'." });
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

    const existingMembers = Array.isArray(workspaceDoc.members) ? workspaceDoc.members : [];

    const memberIndex = existingMembers.findIndex((m) => m._id === userId);
    if (memberIndex === -1) {
      return res.status(404).json({ message: "Member not found in workspace." });
    }

    // Clonar para no mutar directamente
    const updatedMembers = [...existingMembers];

    if (type === "denied") {
      // Remover el miembro
      updatedMembers.splice(memberIndex, 1);
    } else if (type === "accepted") {
      // Eliminar el campo status del objeto del miembro
      const member = { ...updatedMembers[memberIndex] };
      if ("status" in member) {
        delete member.status;
        updatedMembers[memberIndex] = member;
      }
    }

    // Si no hay cambio (por ejemplo accepted pero no tenía status), aún así podemos responder
    const updatedWorkspace = {
      ...workspaceDoc,
      members: updatedMembers,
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
  updateMemberStatusController: catchedAsync(
    updateMemberStatusController
  ),
};
