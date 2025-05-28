const { Router } = require("express");
const mainRouter = Router();

// const routerReseller = require("./reseller");
// const routerEmailManager = require("./emailManager");
const routerStripe = require("./stripe");
const routerUser = require("./user");
const automateRouter = require("./automate");
const scalewayRouter = require("./scaleway");
const contactsRouter = require("./contacts");
const assetsRouter = require("./assets");
const docsRouter = require("./docs");
const chatRouter = require("./chat");
const notificationRouter = require("./notifications");
const whatsappTokenRouter = require("./whatsappToken");
// mainRouter.use("/emailManager", routerEmailManager);

const newsRouter = require("./news");
mainRouter.use("/news", newsRouter); // habilita /api/news

const newsSyncRouter = require("./newsSync");
mainRouter.use("/", newsSyncRouter);


mainRouter.use("/user", routerUser);
mainRouter.use("/stripe", routerStripe);
mainRouter.use("/scaleway", scalewayRouter);

mainRouter.use("/assets", assetsRouter);
mainRouter.use("/contacts", contactsRouter);
mainRouter.use("/docs", docsRouter);

mainRouter.use("/notifications", notificationRouter);
mainRouter.use("/chat", chatRouter);
mainRouter.use("/automate", automateRouter);
mainRouter.use("/whatsappToken", whatsappTokenRouter);


module.exports = mainRouter;
