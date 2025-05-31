const { Router } = require("express");
const stripeRouter = Router();

const { authenticateToken } = require('../middlewares/auth/auth')

const {
  // createPaymentRecurrentController,
  // createPaymentIntentController,
  createSetupIntentController,
  attachCustomPaymentMethodController,
  createCustomPaymentIntentController,
  deletePaymentMethod,
} = require("../controllers/stripe");

// -------------------------------
stripeRouter
  // .post("/create-payment-recurrent", authenticateToken, createPaymentRecurrentController)
  // .post("/create-payment-intent", authenticateToken, createPaymentIntentController)
  .post("/create-setup-intent", authenticateToken, createSetupIntentController)
  .post("/attach-custom-payment-method", authenticateToken, attachCustomPaymentMethodController)
  .post("/create-custom-payment-intent", authenticateToken, createCustomPaymentIntentController)
  .post("/delete-payment-method", authenticateToken, deletePaymentMethod);

module.exports = stripeRouter;
