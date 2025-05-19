const { Router } = require("express");

const { authenticateToken } = require('../middlewares/auth/auth')

const multer = require("multer");
const upload = multer();
const {
  getAllDocsByContactController,
  deleteDocsController,
  deleteAssetFromDocsController,
  getDocByIdController,
  // automateDocsController,
  addDoc,
  updateContactId,
  updateDoc,
} = require("../controllers/docs");


// const { get } = require("jquery");
const docsByClientRouter = Router();

docsByClientRouter
  // .get("/active", authenticateToken, automateDocsController)
  .post("/alldocsByContact", authenticateToken, getAllDocsByContactController)
  .post("/deleteDocs", authenticateToken, deleteDocsController)
  .post("/deleteAssetFromDocs", authenticateToken, deleteAssetFromDocsController)
  .get("/getOneDocs/:docId", authenticateToken, getDocByIdController)
  .post("/addDocs",  upload.array("files"),authenticateToken, addDoc)
  .put("/updateContactId", authenticateToken, updateContactId)
  .put("/updateDoc", authenticateToken, updateDoc)

module.exports = docsByClientRouter;
