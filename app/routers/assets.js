const { Router } = require("express");

const { authenticateToken } = require("../middlewares/auth/auth");

const {
  getAllAssets,
  updateAsset,
  createAsset,
  deleteAsset,
  getAsset,
  deleteAllAssets,
  setDocIdInAsset
} = require("../controllers/assets");

// const { get } = require("jquery");
const assetsRouter = Router();

assetsRouter
  .post("/getAllAssets", authenticateToken, getAllAssets)
  .post("/getAsset", authenticateToken, getAsset)
  .put("/updateAsset/:assetId", authenticateToken, updateAsset)
  .put("/setDocIdInAsset/:assetId", authenticateToken, setDocIdInAsset)
  .post("/createAsset", authenticateToken, createAsset)
  .delete("/deleteAsset", authenticateToken, deleteAsset)
  .delete("/deleteAllAssets", authenticateToken, deleteAllAssets);

module.exports = assetsRouter;
