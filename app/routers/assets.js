const { Router } = require("express");

const { authenticateToken } = require("../middlewares/auth/auth");

const {
  getAllAssets,
  updateAsset,
  createAsset,
  deleteAsset,
} = require("../controllers/assets");

// const { get } = require("jquery");
const assetsRouter = Router();

assetsRouter
  .post("/getAllAssets", authenticateToken, getAllAssets)
  .put("/updateAsset/:assetId", authenticateToken, updateAsset)
  .post("/createAsset", authenticateToken, createAsset)
  .delete("/deleteAsset", authenticateToken, deleteAsset);

module.exports = assetsRouter;
