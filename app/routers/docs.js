const { Router } = require("express");

const { authenticateToken } = require('../middlewares/auth/auth')


const {
  getAllDocsByContactController,
  deleteDocsController,
  deleteAssetFromDocsController,
  getDocByIdController,

  automateDocsController,
  addDoc,
  updateContactId,
} = require("../controllers/docs");


// const { get } = require("jquery");
const docsByClientRouter = Router();

docsByClientRouter
  .get("/active", authenticateToken, automateDocsController)
  .post("/alldocsByContact", authenticateToken, getAllDocsByContactController)
  .post("/deleteDocs", authenticateToken, deleteDocsController)
  .post("/deleteAssetFromDocs", authenticateToken, deleteAssetFromDocsController)
  .get("/getOneDocs/:docId", authenticateToken, getDocByIdController)
  .post("/addDocs", authenticateToken, addDoc)
  .put("/updateContactId", authenticateToken, updateContactId)

module.exports = docsByClientRouter;
