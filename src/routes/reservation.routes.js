// src/routes/reservation.routes.js
const express = require('express');
const router = express.Router();
const reservaController = require('../controllers/reservation.controller');

router.post('/reservas', reservaController.crear);
router.get('/reservas/activas/:cedula', reservaController.consultarActivas);
router.delete('/reservas/:id', reservaController.cancelar);
router.get('/reservas/historial/:cedula', reservaController.historial);

module.exports = router;
