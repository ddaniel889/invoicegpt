const express = require('express');
const router = express.Router();
const formulasController = require('../controllers/formulas');
const multer = require("multer");
const upload = multer();


const { Router } = require("express");

const { authenticateToken } = require('../middlewares/auth/auth')
const formulasRouter = Router();

// Endpoint para procesar fórmulas
formulasRouter.post('/process', authenticateToken, formulasController.processFormula);
formulasRouter.post("/validate-formula-basic", authenticateToken, formulasController.validateFormulaBasic)

module.exports = formulasRouter;

