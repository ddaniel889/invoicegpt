const { Router } = require("express");
const { authenticateToken } = require('../middlewares/auth/auth');
const { saveQRConfiguration, getAllQRConfigurations } = require("../controllers/qrCode");

const qrCodeRouter = Router();

qrCodeRouter
  .put("/saveConfig", authenticateToken, saveQRConfiguration)
  .get("/getAllConfigs", authenticateToken, getAllQRConfigurations);

module.exports = qrCodeRouter;
