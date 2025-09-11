const { Router } = require("express");
const path = require("path");
const fs = require("fs");
const { authenticateToken } = require("../middlewares/auth/auth");

const updateRouter = Router();

const {
  getUpdateNotes,
  updateNote,
  fixedNote,
  deleteUpdateNote,
  deleteCategoryNote,
  translateNote,
  updateReactionNote,
} = require("../controllers/update");


updateRouter
.get("/", getUpdateNotes)
.post("/", authenticateToken, updateNote)
.post("/fixed", authenticateToken, fixedNote)
.post("/translate", authenticateToken, translateNote)
.post("/reaction", authenticateToken, updateReactionNote)
.post("/delete", authenticateToken, deleteUpdateNote)
.post("/deleteCategory", authenticateToken, deleteCategoryNote)


module.exports = updateRouter;
