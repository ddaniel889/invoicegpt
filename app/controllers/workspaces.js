const path = require("path");
const fs = require("fs");
const nano = require("nano")("http://admin:1234@127.0.0.1:5984");
const { v4: uuidv4 } = require("uuid");
const { connectDB } = require("./utils");
const jwt = require("jsonwebtoken");
const { catchedAsync } = require("../utils/err");

const createWorkspaceController = async (req, res) => {
  try {
    const { workspace, createdBy } = req.body;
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
      members: [createdBy],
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
  
      const workspaces = await db.find({
        selector: {
          members: { $elemMatch: { $eq: userId } } // busca si el userId está en el array "members"
        }
      });
  
      res.status(200).json({
        workspaces: workspaces.docs
      });
    } catch (error) {
      console.error("Error fetching workspaces by member:", error);
      res.status(500).json({ message: "Internal server error." });
    }
  };


module.exports = {
  createWorkspaceController: catchedAsync(createWorkspaceController),
  getWorkspacesByMemberController: catchedAsync(getWorkspacesByMemberController),
  
};
