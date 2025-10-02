

const { Router } = require("express");
const { syncNews, getNews, getStock, checkNewsHour, recordNewsHour, autocompleteController } = require("../controllers/news");
const { catchedAsync } = require("../utils/err");

const { authenticateToken } = require('../middlewares/auth/auth')

const pluginsRouter = Router();


const {
    fnTest,

    // getChat,
    // postChat,
    // deleteChat,
    // cloneChat,
    // getPlugin,
    getPlugins,
    getPlugin,
    postPlugin,
    deletePlugin,
    clonePlugin,
    getChatPlugin,


} = require("../controllers/plugins");


pluginsRouter.get("/test", authenticateToken, catchedAsync(fnTest))

pluginsRouter.get("/:workspaceId/chats", authenticateToken, catchedAsync(getPlugins))
pluginsRouter.get("/:workspaceId/chats/:chatId", authenticateToken, catchedAsync(getPlugin))
pluginsRouter.post("/:workspaceId/chats/:chatId", authenticateToken, catchedAsync(postPlugin))
pluginsRouter.delete("/:workspaceId/chats/:chatId", authenticateToken, catchedAsync(deletePlugin))
pluginsRouter.post("/:workspaceId/chats/:chatId/clone", authenticateToken, catchedAsync(clonePlugin))
pluginsRouter.get("/:userId/:chatId/:appId", authenticateToken, catchedAsync(getChatPlugin))





module.exports = pluginsRouter;
