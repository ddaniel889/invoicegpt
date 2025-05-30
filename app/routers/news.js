const { Router } = require("express");
const { syncNews } = require("../controllers/news");
const { catchedAsync } = require("../utils/err");

const { authenticateToken } = require('../middlewares/auth/auth')

const newsRouter = Router();

// // Obtener noticias
// newsRouter.get("/", catchedAsync(getNews));

// Sincronizar noticias
newsRouter.get("/sync", authenticateToken, catchedAsync(syncNews));

module.exports = newsRouter;
