const { Router } = require("express");
const path = require("path");
const fs = require("fs");
const { authenticateToken } = require("../middlewares/auth/auth");

const upgradeRouter = Router();

const {
    test
} = require("../controllers/upgrade");


upgradeRouter
  .get("/test", test)

module.exports = upgradeRouter;
