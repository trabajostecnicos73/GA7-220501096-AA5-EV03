// src/controllers/parking.controller.js
const parkingModel = require('../models/parking.model');

// Obtener datos generales del parqueadero
async function obtenerDatos(req, res) {
  try {
    const parqueadero = await parkingModel.obtenerParqueadero();
    res.json(parqueadero);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener datos del parqueadero.' });
  }
}

// Obtener disponibilidad completa
async function disponibilidad(req, res) {
  try {
    const espacios = await parkingModel.obtenerDisponibilidad();
    res.json(espacios);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener disponibilidad.' });
  }
}

// Filtrar por categoría (ej: MOTOCICLETA)
async function filtrar(req, res) {
  const { categoria } = req.query;
  if (!categoria) return res.status(400).json({ error: 'Categoría requerida.' });

  try {
    const resultado = await parkingModel.filtrarPorCategoria(categoria.toUpperCase());
    res.json(resultado);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al filtrar disponibilidad.' });
  }
}

module.exports = { obtenerDatos, disponibilidad, filtrar };
