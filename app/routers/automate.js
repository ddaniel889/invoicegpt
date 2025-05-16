const { Router } = require("express");
const automationsRouter = Router();

const multer = require("multer");
const upload = multer();

const { authenticateToken } = require('../middlewares/auth/auth')

const {
  createAutomationController,
  getAllUserAutomationsController,
  getAllUserAutomationsControllerWithFilter,
  updateAutomationController,
  deleteAutomationController,

  addAuthController,
  getAuthController,
  deleteAuthController,
  getAllUserAutomationsByInputSeachController,
  filterGptController,

  outlookAuthController,
  outlookRedirectController,
  outlookIsAuthenticatedController,
  outlookLogOutController,
  outlookEmails,

  driveAuthController,
  driveRedirectController,
  driveIsAuthenticatedController,
  driveLogOutController,
  driveFiles,

  tryConnectionAutomateController,
  importConnectionAttachmentController,

  oneDriveAuthController,
  oneDriveRedirectController,
  oneDriveIsAuthenticatedController,
  oneDriveLogOutController,
  oneDriveFiles,
} = require("../controllers/automate");

const { 
  goAutomate,
  iniAutomate
 } = require("../services/automate/index");

// -------------------------------
automationsRouter
.post("/go", authenticateToken, upload.single("file"), goAutomate)
.post("/ini", authenticateToken, iniAutomate)
.get("/refresh", iniAutomate)

.post("/tryConnectionAutomate", authenticateToken, tryConnectionAutomateController)
.post("/importConnectionAttachment", authenticateToken, importConnectionAttachmentController)

.post("/createAutomation", authenticateToken, createAutomationController)
.get("/getAllUserAutomations/:userId", authenticateToken, getAllUserAutomationsController)
.post("/getAllUserAutomationsWithFilter/:userId", authenticateToken, getAllUserAutomationsControllerWithFilter)
.put("/updateAutomation/:automationId", authenticateToken, updateAutomationController)
.delete("/deleteAutomation/:automationId", authenticateToken, deleteAutomationController)

.get("/outlookAuth/:id", outlookAuthController)
.get("/outlookRedirect", outlookRedirectController)
.get("/outlookIsAuthenticated", authenticateToken, outlookIsAuthenticatedController)
.get("/outlookLogOut", outlookLogOutController)
.post("/outlookEmails", authenticateToken, outlookEmails)

.get("/driveAuth/:id", driveAuthController)
.get("/driveRedirect", driveRedirectController)
.get("/driveIsAuthenticated", authenticateToken, driveIsAuthenticatedController)
.get("/driveLogOut", driveLogOutController)
.post("/driveFiles", authenticateToken, driveFiles)

.post("/addAuth", authenticateToken, addAuthController)
.get("/getAuth/:type", authenticateToken, getAuthController)
.delete("/deleteAuth/:authId", authenticateToken, deleteAuthController) 
.post("/getAllUserAutomations", authenticateToken, getAllUserAutomationsByInputSeachController)
.post("/filtergpt", authenticateToken, filterGptController)

.get("/oneDriveAuth/:id", oneDriveAuthController)
.get("/oneDriveRedirect", oneDriveRedirectController)
.get("/oneDriveIsAuthenticated", authenticateToken, oneDriveIsAuthenticatedController)
.get("/oneDriveLogOut", oneDriveLogOutController)
.post("/oneDriveFiles", authenticateToken, oneDriveFiles)

module.exports = automationsRouter;
