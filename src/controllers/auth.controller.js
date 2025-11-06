const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const authModel = require('../models/auth.model');

// Registro de usuario
async function registrarUsuario(req, res) {
  const { nombre, apellido, cedula, telefono, correo, contraseña } = req.body;

  if (!nombre || !apellido || !cedula || !telefono || !correo || !contraseña) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios.' });
  }

  try {
    const existente = await authModel.buscarPorCedula(cedula);
    if (existente) {
      return res.status(409).json({ error: 'El usuario ya está registrado.' });
    }

    const hash = await bcrypt.hash(contraseña, 10);
    await authModel.registrar({ nombre, apellido, cedula, telefono, correo, contraseña: hash });

    return res.status(201).json({ mensaje: 'Usuario registrado con éxito.' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Error al registrar usuario.' });
  }
}

// Inicio de sesión
async function iniciarSesion(req, res) {
  const { cedula, contraseña } = req.body;

  if (!cedula || !contraseña) {
    return res.status(400).json({ error: 'Cédula y contraseña requeridas.' });
  }

  try {
    const usuario = await authModel.buscarPorCedula(cedula);
    if (!usuario) {
      return res.status(404).json({ error: 'Usuario no encontrado.' });
    }

    const match = await bcrypt.compare(contraseña, usuario.contraseña);
    if (!match) {
      return res.status(401).json({ error: 'Contraseña incorrecta.' });
    }

    const token = jwt.sign({ cedula: usuario.cedula }, process.env.JWT_SECRET, { expiresIn: '2h' });

    return res.status(200).json({ mensaje: 'Inicio de sesión exitoso.', token });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Error al iniciar sesión.' });
  }
}

// Validar token
function validarToken(req, res) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(401).json({ error: 'Token no proporcionado.' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return res.status(200).json({ mensaje: 'Token válido.', usuario: decoded });
  } catch (err) {
    return res.status(403).json({ error: 'Token inválido o expirado.' });
  }
}

// Recuperar contraseña (simulado)
function recuperarContraseña(req, res) {
  const { correo } = req.body;
  if (!correo) {
    return res.status(400).json({ error: 'Correo requerido.' });
  }

  // Aquí podrías integrar un servicio de correo real
  return res.status(200).json({ mensaje: `Se ha enviado un correo a ${correo} con instrucciones.` });
}

module.exports = {
  registrarUsuario,
  iniciarSesion,
  validarToken,
  recuperarContraseña
};
