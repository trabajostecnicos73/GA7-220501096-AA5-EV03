// src/controllers/vehicle.controller.js
const vehicleModel = require('../models/vehicle.model');

// Registrar vehículo
async function registrar(req, res) {
  const data = req.body;
  if (!data.cedula || !data.placa) {
    return res.status(400).json({ error: 'Cédula y placa son obligatorias.' });
  }

  try {
    await vehicleModel.registrarVehiculo(data);
    res.status(201).json({ mensaje: 'Vehículo registrado con éxito.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al registrar vehículo.' });
  }
}

// Consultar vehículos por usuario
async function consultarPorUsuario(req, res) {
  const { cedula } = req.params;
  try {
    const vehiculos = await vehicleModel.obtenerVehiculosPorUsuario(cedula);
    res.json(vehiculos);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al consultar vehículos.' });
  }
}

// Editar vehículo
async function editar(req, res) {
  const { id } = req.params;
  const data = req.body;
  try {
    await vehicleModel.editarVehiculo(id, data);
    res.json({ mensaje: 'Vehículo actualizado.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al editar vehículo.' });
  }
}

// Eliminar vehículo
async function eliminar(req, res) {
  const { id } = req.params;
  try {
    await vehicleModel.eliminarVehiculo(id);
    res.json({ mensaje: 'Vehículo eliminado.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al eliminar vehículo.' });
  }
}

module.exports = { registrar, consultarPorUsuario, editar, eliminar };
