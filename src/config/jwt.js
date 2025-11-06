// src/config/jwt.js
const jwt = require('jsonwebtoken');

const secret = process.env.JWT_SECRET;

// Generar token
function generarToken(payload, expiresIn = '2h') {
  return jwt.sign(payload, secret, { expiresIn });
}

// Verificar token
function verificarToken(token) {
  return jwt.verify(token, secret);
}

module.exports = { generarToken, verificarToken };
