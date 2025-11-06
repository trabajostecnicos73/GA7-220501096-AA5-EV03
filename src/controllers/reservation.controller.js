// importa el modulo de disponibilidad 
const disponibilidadModel = require('../models/disponibilidad.model');
const reservaModel = require('../models/reservation.model');

// Crear reserva
async function crear(req, res) {
  const data = req.body;
  const campos = ['cedula', 'categoria', 'fecha_reserva', 'hora_inicio', 'hora_fin'];
  const faltantes = campos.filter(c => !data[c]);

  if (faltantes.length > 0) {
    return res.status(400).json({ error: `Faltan campos: ${faltantes.join(', ')}` });
  }

  const categoria = data.categoria.toUpperCase();
  const categoriasValidas = ['AUTOMOVIL', 'MOTOCICLETA', 'ESPECIAL'];
  if (!categoriasValidas.includes(categoria)) {
    return res.status(400).json({ error: 'Categoría inválida.' });
  }

  try {
    // Verificar disponibilidad antes de reservar
    const disponibles = await disponibilidadModel.verificarDisponibilidad(categoria);
    if (disponibles <= 0) {
      return res.status(409).json({ error: 'No hay espacios disponibles para esta categoría.' });
    }

    // Crear reserva
    await reservaModel.crearReserva(data);

    // Restar espacio
    await disponibilidadModel.ocuparEspacio(categoria);

    res.status(201).json({ mensaje: 'Reserva creada y espacio ocupado.' });
  } catch (err) {
    console.error('Error al crear reserva:', err.message);
    res.status(500).json({ error: 'Error al crear la reserva.' });
  }
}

// Consultar reservas activas
async function consultarActivas(req, res) {
  const { cedula } = req.params;
  try {
    const reservas = await reservaModel.obtenerActivasPorUsuario(cedula);
    res.json(reservas);
  } catch (err) {
    console.error('Error al consultar reservas activas:', err.message);
    res.status(500).json({ error: 'Error al consultar reservas activas.' });
  }
}

// Cancelar reserva
async function cancelar(req, res) {
  const { id } = req.params;

  try {
    // Obtener la reserva para saber la categoría
    const reserva = await reservaModel.obtenerHistorialPorId(id);

    if (!reserva || reserva.estado?.trim().toUpperCase() !== 'ACTIVA') {
      return res.status(404).json({ error: 'Reserva no encontrada o ya cancelada.' });
    }

    // Cancelar reserva
    await reservaModel.cancelarReserva(id);

    // Liberar espacio
    await disponibilidadModel.liberarEspacio(reserva.categoria.toUpperCase());

    res.json({ mensaje: 'Reserva cancelada y espacio liberado.' });
  } catch (err) {
    console.error('Error al cancelar reserva:', err.message);
    res.status(500).json({ error: 'Error al cancelar la reserva.' });
  }
}


// Historial de reservas
async function historial(req, res) {
  const { cedula } = req.params;
  try {
    const historial = await reservaModel.obtenerHistorial(cedula);
    res.json(historial);
  } catch (err) {
    console.error('Error al consultar historial:', err.message);
    res.status(500).json({ error: 'Error al consultar historial.' });
  }
}

module.exports = { crear, consultarActivas, cancelar, historial };
