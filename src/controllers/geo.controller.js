const geoService = require('../services/geo.service');
const db = require('../config/db');

// Obtener coordenadas del parqueadero
async function obtenerUbicacion(req, res) {
  try {
    const [rows] = await db.execute('SELECT latitud, longitud FROM parqueadero WHERE id = 1');
    if (!rows[0]) return res.status(404).json({ error: 'Parqueadero no encontrado.' });

    const ubicacion = {
      latitud: parseFloat(rows[0].latitud),
      longitud: parseFloat(rows[0].longitud)
    };

    res.json(ubicacion);
  } catch (err) {
    console.error('Error al obtener ubicación:', err);
    res.status(500).json({ error: 'Error al obtener ubicación.' });
  }
}

// Calcular ruta desde origen (POST con body JSON)
async function calcularRuta(req, res) {
  const { origen } = req.body;

  // Validación robusta
  if (
    !origen ||
    typeof origen.lat !== 'number' ||
    typeof origen.lng !== 'number' ||
    origen.lat < -90 || origen.lat > 90 ||
    origen.lng < -180 || origen.lng > 180
  ) {
    return res.status(400).json({ error: 'Coordenadas de origen requeridas o inválidas.' });
  }

  try {
    const [rows] = await db.execute('SELECT latitud, longitud FROM parqueadero WHERE id = 1');
    const destinoRaw = rows[0];

    if (!destinoRaw) {
      return res.status(404).json({ error: 'Ubicación del parqueadero no encontrada.' });
    }

    const destino = {
      latitud: parseFloat(destinoRaw.latitud),
      longitud: parseFloat(destinoRaw.longitud)
    };

    const origenCoords = {
      latitud: origen.lat,
      longitud: origen.lng
    };

    // Validación: origen y destino no deben ser iguales
    if (
      origenCoords.latitud === destino.latitud &&
      origenCoords.longitud === destino.longitud
    ) {
      return res.status(400).json({ error: 'Origen y destino no pueden ser iguales.' });
    }

    console.log('Origen:', origenCoords);
    console.log('Destino:', destino);

    const resultado = await geoService.calcularRuta(origenCoords, destino);
    res.json(resultado);
  } catch (err) {
    console.error('Error al calcular ruta:', err);
    res.status(500).json({ error: 'Error al calcular ruta.' });
  }
}

module.exports = { obtenerUbicacion, calcularRuta };
