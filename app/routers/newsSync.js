const { Router } = require("express");
const { syncNewsController } = require("../controllers/newsSync");
const { catchedAsync } = require("../utils/err");

const newsSyncRouter = Router();

newsSyncRouter.get("/sync-news", catchedAsync(syncNewsController));

module.exports = newsSyncRouter;
