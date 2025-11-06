// src/routes/payment.routes.js
const express = require('express');
const router = express.Router();
const pagoController = require('../controllers/payment.controller');

router.post('/pagos/factura', pagoController.generar);
router.post('/pagos', pagoController.pagar);
router.get('/pagos/historial/:cedula', pagoController.historial);

module.exports = router;
