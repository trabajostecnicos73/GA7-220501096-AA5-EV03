// src/models/vehicle.model.js
const db = require('../config/db');

// Registrar vehículo
async function registrarVehiculo(data) {
  const { cedula, placa, marca, modelo, color, tipo } = data;
  await db.execute(
    'INSERT INTO vehiculos (cedula, placa, marca, modelo, color, tipo) VALUES (?, ?, ?, ?, ?, ?)',
    [cedula, placa, marca, modelo, color, tipo]
  );
  return true;
}

// Consultar vehículos por cédula
async function obtenerVehiculosPorUsuario(cedula) {
  const [rows] = await db.execute(
    'SELECT * FROM vehiculos WHERE cedula = ?',
    [cedula]
  );
  return rows;
}

// Editar vehículo
async function editarVehiculo(id, data) {
  const { placa, marca, modelo, color, tipo } = data;
  await db.execute(
    'UPDATE vehiculos SET placa = ?, marca = ?, modelo = ?, color = ?, tipo = ? WHERE id = ?',
    [placa, marca, modelo, color, tipo, id]
  );
  return true;
}

// Eliminar vehículo
async function eliminarVehiculo(id) {
  await db.execute('DELETE FROM vehiculos WHERE id = ?', [id]);
  return true;
}

module.exports = {
  registrarVehiculo,
  obtenerVehiculosPorUsuario,
  editarVehiculo,
  eliminarVehiculo
};
