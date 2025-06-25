const { Router } = require("express");
const clientsRouter = Router();

const { authenticateToken } = require('../middlewares/auth/auth')

const {
  createContactController,
  getAllContactsController,
  updateContactController,
  deleteContactController,
  getOneContactController,
  getContactImageController,
  deleteAllContactsController,
} = require("../controllers/contacts");

clientsRouter
  .post("/createContact", authenticateToken, createContactController)
  .post("/getAllContacts", authenticateToken, getAllContactsController)
  .put("/updateContact/:contactId", authenticateToken, updateContactController)
  .delete("/deleteContacts", authenticateToken, deleteContactController)
  .delete("/deleteAllContacts", authenticateToken, deleteAllContactsController)
  .get("/getContact/:clientId/:userId", authenticateToken, getOneContactController)
  .get("/getContactImage/:contactId/", authenticateToken, getContactImageController);

module.exports = clientsRouter;
