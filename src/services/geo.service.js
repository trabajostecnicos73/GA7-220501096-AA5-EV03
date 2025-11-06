const axios = require('axios');
const ORS_API_KEY = process.env.ORS_API_KEY;

async function calcularRuta(origen, destino) {
  try {
    const response = await axios.post(
      'https://api.openrouteservice.org/v2/directions/driving-car',
      {
        coordinates: [
          [origen.longitud, origen.latitud],
          [destino.longitud, destino.latitud]
        ]
      },
      {
        headers: {
          Authorization: ORS_API_KEY,
          'Content-Type': 'application/json'
        }
      }
    );

    console.log(JSON.stringify(response.data, null, 2));
    const ruta = response.data.routes[0];
    const resumen = ruta.summary;

    return {
      distancia_km: (resumen.distance / 1000).toFixed(2),
      tiempo_estimado_min: Math.round(resumen.duration / 60),
      origen,
      destino
    };
  } catch (error) {
    console.error('Error ORS:', error.response?.data || error.message);
    throw new Error('No se pudo calcular la ruta.');
  }
}

module.exports = { calcularRuta };
