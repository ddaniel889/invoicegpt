

const { Router } = require("express");
const { syncNews, getNews, getStock, checkNewsHour, recordNewsHour, autocompleteController } = require("../controllers/news");
const { catchedAsync } = require("../utils/err");

const { authenticateToken } = require('../middlewares/auth/auth')

const pluginsRouter = Router();


const {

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

    gptPlugin,
} = require("../controllers/plugins");



pluginsRouter.get("/", authenticateToken, getPlugins)
pluginsRouter.get("/:pluginId", authenticateToken, getPlugin)
pluginsRouter.post("/:pluginId", authenticateToken, postPlugin)
pluginsRouter.delete("/:pluginId", authenticateToken, deletePlugin)
pluginsRouter.post("/:pluginId/clone", authenticateToken, clonePlugin)
pluginsRouter.get("/:pluginId/:appId", authenticateToken, getChatPlugin)

pluginsRouter.get("/:pluginId/:chatId/gpt", authenticateToken, gptPlugin)





module.exports = pluginsRouter;
