// src/models/parking.model.js
const db = require('../config/db');

// Obtener datos del parqueadero principal
async function obtenerParqueadero() {
  const [rows] = await db.execute('SELECT * FROM parqueadero WHERE id = 1');
  return rows[0];
}

// Obtener disponibilidad por categoría
async function obtenerDisponibilidad() {
  const [rows] = await db.execute('SELECT categoria, capacidad_total, espacios_disponibles FROM disponibilidad WHERE parqueadero_id = 1');
  return rows;
}

// Filtrar por categoría específica
async function filtrarPorCategoria(categoria) {
  const [rows] = await db.execute('SELECT * FROM disponibilidad WHERE parqueadero_id = 1 AND categoria = ?', [categoria]);
  return rows[0];
}

module.exports = {
  obtenerParqueadero,
  obtenerDisponibilidad,
  filtrarPorCategoria
};
