// src/controllers/payment.controller.js
const pagoModel = require('../models/payment.model');

// Generar factura
async function generar(req, res) {
  const data = req.body;
  const campos = ['reserva_id', 'cedula', 'categoria', 'fecha_emision', 'monto'];
  const faltantes = campos.filter(c => !data[c]);

  if (faltantes.length > 0) {
    return res.status(400).json({ error: `Faltan campos: ${faltantes.join(', ')}` });
  }

  try {
    await pagoModel.generarFactura(data);
    res.status(201).json({ mensaje: 'Factura generada con éxito.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al generar factura.' });
  }
}

// Registrar pago
async function pagar(req, res) {
  const data = req.body;
  const campos = ['factura_id', 'cedula', 'fecha_pago', 'monto', 'metodo'];
  const faltantes = campos.filter(c => !data[c]);

  if (faltantes.length > 0) {
    return res.status(400).json({ error: `Faltan campos: ${faltantes.join(', ')}` });
  }

  try {
    await pagoModel.registrarPago(data);
    res.status(201).json({ mensaje: 'Pago registrado y factura actualizada.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al registrar pago.' });
  }
}

// Historial de pagos
async function historial(req, res) {
  const { cedula } = req.params;
  try {
    const pagos = await pagoModel.historialPagos(cedula);
    res.json(pagos);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al consultar historial de pagos.' });
  }
}

module.exports = { generar, pagar, historial };
