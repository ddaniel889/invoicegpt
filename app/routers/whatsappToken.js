const { Router } = require("express");
const whatsappTokenRouter = Router();
const {
  createWhatsappTokenController,
} = require("../controllers/whatsappToken");

whatsappTokenRouter.post("/createWhatsappToken", createWhatsappTokenController);

module.exports = whatsappTokenRouter;
