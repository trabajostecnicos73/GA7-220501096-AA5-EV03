// src/models/auth.model.js
const db = require('../config/db');

// Buscar usuario por cédula
async function buscarPorCedula(cedula) {
  const [rows] = await db.execute(
    'SELECT * FROM usuarios WHERE cedula = ?',
    [cedula]
  );
  return rows[0];
}

// Registrar nuevo usuario
async function registrar(data) {
  const { nombre, apellido, cedula, telefono, correo, contraseña } = data;
  await db.execute(
    'INSERT INTO usuarios (nombre, apellido, cedula, telefono, correo, contraseña) VALUES (?, ?, ?, ?, ?, ?)',
    [nombre, apellido, cedula, telefono, correo, contraseña]
  );
  return true;
}

module.exports = { buscarPorCedula, registrar };
