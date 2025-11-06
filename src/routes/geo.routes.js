// src/routes/geo.routes.js
const express = require('express');
const router = express.Router();
const geoController = require('../controllers/geo.controller');

// Obtener ubicación del parqueadero
router.get('/geo/parqueadero', geoController.obtenerUbicacion);

// Calcular ruta desde origen (POST con body JSON)
router.post('/geo/ruta', geoController.calcularRuta);

module.exports = router;
