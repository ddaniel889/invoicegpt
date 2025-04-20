const { Router } = require("express");

const { authenticateToken } = require('../middlewares/auth/auth')

const multer = require("multer");
const upload = multer();

const scalewayRouter = Router();
const {
  checkOrCreateUserBucketController,
  getUserFilesController,
  uploadFilesController,
  createFolderController,
  moveObjectController,
  deleteObjectController,
  changeLocation,
} = require("../controllers/scaleway");

// -------------------------------
scalewayRouter
  .get("/check-user-bucket/:userId", authenticateToken, checkOrCreateUserBucketController)
  .get("/get-user-files/:userId", authenticateToken, getUserFilesController)
  .post("/upload-files", authenticateToken, upload.array("files"), uploadFilesController)
  .post("/create-folder", authenticateToken, createFolderController)
  .post("/move-object", authenticateToken, moveObjectController)
  .put("/change-location-object", authenticateToken, changeLocation)
  .post("/delete-object", authenticateToken, deleteObjectController);

module.exports = scalewayRouter;
