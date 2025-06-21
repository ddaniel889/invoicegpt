const { Router } = require("express");
const path = require("path");
const fs = require("fs");
const { authenticateToken } = require("../middlewares/auth/auth");

const multer = require("multer");

const {
  getDB,
  downloadBackup,
  uploadBackup,
  processBackupImport,
  // getEmailsByQuery,

  sendEmail,
  getEmail,
  getFile,

  getAllAccountsController,
  updateAccountPasswordController,
  deleteAccountController,
  createAccountController,

  loginToManagerController,
  // addNewClientController,
  // getAllClientsController,
  // deleteClientController,
  // updateClientController,
  updateAccountController,
  generateAndSendOtpController,
  verifyOTPController,
  sendNewsletter,

  addNotificationController,
  getAllNotificationsController,
  deleteNotificationController,

  getResumeAccount,
  deleteResumeAccount,

  createRandomUser,
  deleteRandomUser,

  uploadFileController,
  getUploadedFilesController,
  getUniqueFileController,
  deleteFileController,
  sendEmailUser,
  createVariable,
  getVariablesByType,
  updateVariableSelected,
  deleteVariable,
  getFileMetadataController,
  deleteBillingDetailController,
  getProfileImageById,
  getPdfAsBase64Controller,
  setFinishTutorialTrueController,
  updateSecondFactorAuth,
  generateAndSend2FaController,
  validateSecondFactorAuthController,
  logicalDeletedAccount,

  // getTotalContactsAssetsDocuments,
  generateAndSendRecoveryCodeController,
  seenNotification,
  testEmails,
  

  // upload,
  // deleteAllDB,
  // getDB
} = require("../controllers/user");

// const { goAutomate } = require("../services/automate");

const userManagerRouter = Router();

// Configurar almacenamiento en memoria para subir directamente a CouchDB
const storage = multer.memoryStorage();

const upload = multer({ storage: storage });

// -------------------------------
userManagerRouter
  // .post("/automate", upload.single("file"), goAutomate)

  .get("/db", getDB)
  .get("/db/backup", downloadBackup)
  .get("/db/:type", getDB)
  .post("/uploadBackup", uploadBackup)
  .post("/processBackupImport", processBackupImport)
  // .get("/deleteAllDB", deleteAllDB)

  .post("/user/addRandom", createRandomUser)
  .post("/user/deleteRandom", deleteRandomUser)
  
  .post("/resume/:userId", authenticateToken, getResumeAccount)
  .post("/deleteResume", authenticateToken, deleteResumeAccount)

  .post("/addNotification", authenticateToken, addNotificationController)
  .post("/getAllNotifications", authenticateToken, getAllNotificationsController)
  .post("/deleteNotification", authenticateToken, deleteNotificationController)

  .post("/getAllAccounts", authenticateToken, getAllAccountsController)
  .post(`/getImageAccount/:id/avatar`, authenticateToken, getProfileImageById)
  .put("/updateAccount", authenticateToken, updateAccountController)
  .put("/finishTutorial", authenticateToken, setFinishTutorialTrueController)
  .post("/deleteAccount", authenticateToken, deleteAccountController)
  .delete("/deleteBillingDetail/:email/:billingDetailId", authenticateToken, deleteBillingDetailController)

  .post("/updateAccountPassword", updateAccountPasswordController)
  .post("/loginToManager", loginToManagerController)
  .post("/validateSecondFactorAuth", validateSecondFactorAuthController)
  // .post("/addNewClient", addNewClientController)
  // .get("/getAllClients", getAllClientsController)
  // .delete("/deleteClient", deleteClientController)
  // .put("/updateClient", updateClientController)

  .post("/createAccount", createAccountController)
  .post("/send-otp", generateAndSendOtpController)
  .post("/send-code",generateAndSend2FaController)
  .post("/testEmails",testEmails)
  .post("/verify-otp", verifyOTPController)
  .post("/newsletter", sendNewsletter)
  .post("/send-email", sendEmail)
  .get("/get-email", getEmail)
  .get("/get-file/:name", getFile)

  // Rutas para manejar archivos PDF
  .post("/upload", authenticateToken, upload.single("pdf"), uploadFileController) // Controlador para subir archivo
  .get("/get-file-pdf/:etag", authenticateToken, getUniqueFileController)
  .get("/get-metadata-file-pdf/:etag", authenticateToken, getFileMetadataController)
  .delete("/delete-file-pdf/:etag", authenticateToken, deleteFileController)
  .get("/getPdfBase64/:pdfId", authenticateToken, getPdfAsBase64Controller)


  .post("/create-variable", authenticateToken, createVariable)
  .get("/get-variable/:type", authenticateToken, getVariablesByType)
  .put("/update-selectedVariable/:variableId", authenticateToken, updateVariableSelected)
  .delete("/delete-variable/:variableId", authenticateToken, deleteVariable)

  .post("/emailNotify", authenticateToken, sendEmailUser)
  .post("/send-emailUser", upload.single("file"), sendEmailUser)
  .put("/setFactorAuth",authenticateToken,updateSecondFactorAuth)
  .put("/logical-deleted-account",logicalDeletedAccount)

  // .post("/get-total-contactsAssetsDocuments", authenticateToken, getTotalContactsAssetsDocuments)
  .post("/send-recovery-code", authenticateToken, generateAndSendRecoveryCodeController)
  .put('/seen-Notification',authenticateToken, seenNotification)
  
module.exports = userManagerRouter;
