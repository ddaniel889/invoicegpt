

const { Router } = require("express");

const { authenticateToken } = require('../middlewares/auth/auth')


const {

  getAllAssets,
} = require("../controllers/assets");


// const { get } = require("jquery");
const assetsRouter = Router();

assetsRouter
.post("/getAllAssets", authenticateToken, getAllAssets)

module.exports = assetsRouter;
