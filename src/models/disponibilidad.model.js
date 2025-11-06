// src/models/disponibilidad.model.js
const db = require('../config/db');

// Restar un espacio disponible
async function ocuparEspacio(categoria) {
  const [result] = await db.execute(
    'UPDATE disponibilidad SET espacios_disponibles = espacios_disponibles - 1 WHERE parqueadero_id = 1 AND categoria = ? AND espacios_disponibles > 0',
    [categoria]
  );

  if (result.affectedRows === 0) {
    throw new Error('No se pudo ocupar espacio: disponibilidad agotada o categoría inválida.');
  }
}

// Liberar un espacio disponible
async function liberarEspacio(categoria) {
  const [result] = await db.execute(
    'UPDATE disponibilidad SET espacios_disponibles = espacios_disponibles + 1 WHERE parqueadero_id = 1 AND categoria = ?',
    [categoria]
  );
  if (result.affectedRows === 0) {
    throw new Error('No se pudo liberar espacio: categoría inválida.');
  }
}


// Verificar disponibilidad antes de reservar
async function verificarDisponibilidad(categoria) {
  const [rows] = await db.execute(
    'SELECT espacios_disponibles FROM disponibilidad WHERE parqueadero_id = 1 AND categoria = ?',
    [categoria]
  );
  return rows[0]?.espacios_disponibles || 0;
}

module.exports = { ocuparEspacio, liberarEspacio, verificarDisponibilidad };
