

const { Router } = require("express");
const { syncNews, getNews, getStock, checkNewsHour, recordNewsHour, autocompleteController } = require("../controllers/news");
const { catchedAsync } = require("../utils/err");

const { authenticateToken } = require('../middlewares/auth/auth')

const pluginsRouter = Router();


const {
    fnTest,

    getChat,
    postChat,
    deleteChat,
    cloneChat
    getPlugin
} = require("../controllers/plugins");


pluginsRouter.get("/test", authenticateToken, catchedAsync(fnTest))

pluginsRouter.get("/chat/:chatId", authenticateToken, catchedAsync(getChat))
pluginsRouter.post("/chat/:chatId", authenticateToken, catchedAsync(postChat))
pluginsRouter.delete("/chat/:chatId", authenticateToken, catchedAsync(deleteChat))
pluginsRouter.post("/chat/:chatId/clone", authenticateToken, catchedAsync(cloneChat))
pluginsRouter.get("/plugin/:pluginId", authenticateToken, catchedAsync(getPlugin))





module.exports = pluginsRouter;
