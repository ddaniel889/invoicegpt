const { Router } = require("express");
const path = require("path");
const fs = require("fs");
const { authenticateToken } = require("../middlewares/auth/auth");

const multer = require("multer");
const { createWorkspaceController, getWorkspacesByMemberController } = require("../controllers/workspaces");


const workspacesManagerRouter = Router();

const storage = multer.memoryStorage();

const upload = multer({ storage: storage });


workspacesManagerRouter
  .post("/create-workspace", createWorkspaceController)
  .get("/get-workspace-by-id/:userId", getWorkspacesByMemberController)
//   .get("/db/backup", downloadBackup)
 

 
module.exports = workspacesManagerRouter;
