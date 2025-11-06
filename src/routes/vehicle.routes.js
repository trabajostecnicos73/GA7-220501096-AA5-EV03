// src/routes/vehicle.routes.js
const express = require('express');
const router = express.Router();
const vehicleController = require('../controllers/vehicle.controller');

router.post('/vehicles', vehicleController.registrar);
router.get('/vehicles/user/:cedula', vehicleController.consultarPorUsuario);
router.put('/vehicles/:id', vehicleController.editar);
router.delete('/vehicles/:id', vehicleController.eliminar);

module.exports = router;
