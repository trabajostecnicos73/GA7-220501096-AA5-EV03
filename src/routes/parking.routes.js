// src/routes/parking.routes.js
const express = require('express');
const router = express.Router();
const parkingController = require('../controllers/parking.controller');

router.get('/parking', parkingController.obtenerDatos); // Datos generales
router.get('/parking/disponibilidad', parkingController.disponibilidad); // Todas las categorías
router.get('/parking/disponibilidad/filter', parkingController.filtrar); // Por categoría

module.exports = router;
