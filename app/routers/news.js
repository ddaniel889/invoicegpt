const { Router } = require("express");
const { syncNews, getNews, getStock } = require("../controllers/news");
const { catchedAsync } = require("../utils/err");

const { authenticateToken } = require('../middlewares/auth/auth')

const newsRouter = Router();


newsRouter.post("/sync", authenticateToken, catchedAsync(syncNews));
newsRouter.get("/getNews", authenticateToken, catchedAsync(getNews));
newsRouter.post("/getStock", authenticateToken, catchedAsync(getStock));

module.exports = newsRouter;
