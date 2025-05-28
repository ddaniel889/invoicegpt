const { Router } = require("express");
const { getNews } = require("../controllers/news");
const { catchedAsync } = require("../utils/err");

const newsRouter = Router();

newsRouter.get("/", catchedAsync(getNews));


module.exports = newsRouter;

