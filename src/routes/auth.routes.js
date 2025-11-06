// src/routes/auth.routes.js
const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const { verificarToken } = require('../middlewares/auth.middleware');

router.post('/auth/register', authController.registrarUsuario);
router.post('/auth/login', authController.iniciarSesion);
router.get('/auth/verify', verificarToken, authController.validarToken);
router.post('/auth/recover', authController.recuperarContraseña);

module.exports = router;
