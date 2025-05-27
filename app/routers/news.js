const { Router } = require("express");
const { getAllNewsController } = require("../controllers/news");
const { catchedAsync } = require("../utils/err");

const newsRouter = Router();

newsRouter.get("/", catchedAsync(getAllNewsController));

module.exports = newsRouter;
