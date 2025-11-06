// src/models/payment.model.js
const db = require('../config/db');

// Generar factura
async function generarFactura(data) {
  const { reserva_id, cedula, categoria, fecha_emision, monto } = data;
  await db.execute(
    'INSERT INTO facturas (reserva_id, cedula, categoria, fecha_emision, monto) VALUES (?, ?, ?, ?, ?)',
    [reserva_id, cedula, categoria, fecha_emision, monto]
  );
}

// Registrar pago
async function registrarPago(data) {
  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();

    await conn.execute(
      'UPDATE facturas SET estado = "PAGADA" WHERE id = ?',
      [data.factura_id]
    );

    await conn.execute(
      'INSERT INTO pagos (factura_id, cedula, fecha_pago, monto, metodo) VALUES (?, ?, ?, ?, ?)',
      [data.factura_id, data.cedula, data.fecha_pago, data.monto, data.metodo]
    );

    await conn.commit();
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}


// Historial de pagos por usuario
async function historialPagos(cedula) {
  const [rows] = await db.execute(
    `SELECT p.id, p.fecha_pago, p.monto, p.metodo, f.estado, f.categoria
     FROM pagos p
     JOIN facturas f ON p.factura_id = f.id
     WHERE p.cedula = ?
     ORDER BY p.fecha_pago DESC`,
    [cedula]
  );
  return rows;
}

module.exports = { generarFactura, registrarPago, historialPagos };
