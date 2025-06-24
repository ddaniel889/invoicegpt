const { Router } = require("express");
const automationsRouter = Router();

const multer = require("multer");
const upload = multer();

const { authenticateToken } = require('../middlewares/auth/auth')

const {
  importDataController,

  createAutomationController,
  getAllUserAutomationsController,
  getAllUserAutomationsControllerWithFilter,
  updateAutomationController,
  deleteAutomationController,

  addAuthController,
  getAuthController,
  deleteAuthController,
  getAutomatesByIdsController,
  getAllUserAutomationsByInputSeachController,
  filterGptController,
  filterImageGptController,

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

  getTelematelTokenController,
  telematelIsAuthenticatedController,
  telematelFilesController,
} = require("../controllers/automate");

// const { 
//   // goAutomate,
//   // validAutomate,
//   // goFilterAutomate,
//   // iniAutomate
//  } = require("../services/automate/index");

const { getStatsPolling } = require("../services/automate/core");

// -------------------------------
automationsRouter
// .post("/go", authenticateToken, upload.single("file"), goAutomate)
// .post("/goFilter", authenticateToken, upload.single("file"), goFilterAutomate)

// .post("/ini", authenticateToken, iniAutomate)
// .get("/refresh", iniAutomate)

// .get("/valid", validAutomate)
.get("/status/polling", authenticateToken, getStatsPolling)
.post("/tryConnectionAutomate", authenticateToken, tryConnectionAutomateController)
.post("/importConnectionAttachment", authenticateToken, importConnectionAttachmentController)

.post("/importData", authenticateToken, importDataController)

.post("/createAutomation", authenticateToken, createAutomationController)
.get("/getAllUserAutomations/:userId", authenticateToken, getAllUserAutomationsController)
.post("/getAllUserAutomationsWithFilter/:userId", authenticateToken, getAllUserAutomationsControllerWithFilter)
.put("/updateAutomation/:automationId", authenticateToken, updateAutomationController)
.delete("/deleteAutomation/:automationId", authenticateToken, deleteAutomationController)

.get("/outlookAuth/:id/:from", outlookAuthController)
.get("/outlookRedirect", outlookRedirectController)
.get("/outlookIsAuthenticated", authenticateToken, outlookIsAuthenticatedController)
.get("/outlookLogOut", outlookLogOutController)
.post("/outlookEmails", authenticateToken, outlookEmails)

.get("/driveAuth/:id/:from", driveAuthController)
.get("/driveRedirect", driveRedirectController)
.get("/driveIsAuthenticated", authenticateToken, driveIsAuthenticatedController)
.get("/driveLogOut", driveLogOutController)
.post("/driveFiles", authenticateToken, driveFiles)

.post("/addAuth", authenticateToken, addAuthController)
.get("/getAuth/:type", authenticateToken, getAuthController)
.delete("/deleteAuth/:authId", authenticateToken, deleteAuthController) 
.post("/getAutomatesByIds", authenticateToken, getAutomatesByIdsController)
.post("/getAllUserAutomations", authenticateToken, getAllUserAutomationsByInputSeachController)
.post("/filtergpt", authenticateToken, filterGptController)
.post("/filterImageGpt", authenticateToken, upload.single("file"), filterImageGptController)

.get("/oneDriveAuth/:id/:from", oneDriveAuthController)
.get("/oneDriveRedirect", oneDriveRedirectController)
.get("/oneDriveIsAuthenticated", authenticateToken, oneDriveIsAuthenticatedController)
.get("/oneDriveLogOut", oneDriveLogOutController)
.post("/oneDriveFiles", authenticateToken, oneDriveFiles)

.post("/getTelematelToken", authenticateToken, getTelematelTokenController)
.get("/telematelIsAuthenticated", authenticateToken, telematelIsAuthenticatedController)
.post("/telematelFiles", authenticateToken, telematelFilesController)
module.exports = automationsRouter;
