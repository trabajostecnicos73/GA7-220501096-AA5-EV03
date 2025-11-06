// src/models/reservation.model.js
const db = require('../config/db');

// Crear reserva
async function crearReserva(data) {
  const { cedula, categoria, fecha_reserva, hora_inicio, hora_fin } = data;
  await db.execute(
    'INSERT INTO reservas (cedula, categoria, fecha_reserva, hora_inicio, hora_fin) VALUES (?, ?, ?, ?, ?)',
    [cedula, categoria, fecha_reserva, hora_inicio, hora_fin]
  );
}

// Consultar reservas activas por usuario
async function obtenerActivasPorUsuario(cedula) {
  const [rows] = await db.execute(
    'SELECT * FROM reservas WHERE cedula = ? AND estado = "ACTIVA"',
    [cedula]
  );
  return rows;
}

// Cancelar reserva
async function cancelarReserva(id) {
  await db.execute(
    'UPDATE reservas SET estado = "CANCELADA" WHERE id = ?',
    [id]
  );
}

// Historial de reservas
async function obtenerHistorial(cedula) {
  const [rows] = await db.execute(
    'SELECT * FROM reservas WHERE cedula = ? ORDER BY fecha_reserva DESC',
    [cedula]
  );
  return rows;
}

// funcion auxiliar 
async function obtenerHistorialPorId(id) {
  const [rows] = await db.execute('SELECT * FROM reservas WHERE id = ?', [id]);
  return rows[0]; // ← Devuelve directamente la reserva
}


module.exports = {
  crearReserva,
  obtenerActivasPorUsuario,
  cancelarReserva,
  obtenerHistorial,
  obtenerHistorialPorId
};

