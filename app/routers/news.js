const { Router } = require("express");
const { syncNews, getNews, getStock, checkNewsHour, recordNewsHour, autocompleteController } = require("../controllers/news");
const { catchedAsync } = require("../utils/err");

const { authenticateToken } = require('../middlewares/auth/auth')

const newsRouter = Router();


newsRouter.post("/sync", authenticateToken, catchedAsync(syncNews));
newsRouter.get("/getNews", authenticateToken, catchedAsync(getNews));
newsRouter.post("/getStock", authenticateToken, catchedAsync(getStock));
newsRouter.post("/checkHour",authenticateToken, catchedAsync(checkNewsHour));
newsRouter.post("/recordHour", authenticateToken, catchedAsync(recordNewsHour))
newsRouter.post("/autocomplete", authenticateToken, catchedAsync(autocompleteController))


module.exports = newsRouter;
