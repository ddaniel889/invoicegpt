

const { Router } = require("express");
const { syncNews, getNews, getStock, checkNewsHour, recordNewsHour, autocompleteController } = require("../controllers/news");
const { catchedAsync } = require("../utils/err");

const { authenticateToken } = require('../middlewares/auth/auth')

const pluginsRouter = Router();


const {
    fnTest,
} = require("../controllers/plugins");


pluginsRouter.get("/test", authenticateToken, catchedAsync(fnTest));


module.exports = pluginsRouter;
