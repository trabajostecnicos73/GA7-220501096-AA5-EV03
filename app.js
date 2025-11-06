const express = require('express');
const cors = require('cors');
require('dotenv').config();


const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Rutas
const authRoutes = require('./src/routes/auth.routes');
const vehicleRoutes = require('./src/routes/vehicle.routes');
const parkingRoutes = require('./src/routes/parking.routes');
const reservaRoutes = require('./src/routes/reservation.routes');
const pagoRoutes = require('./src/routes/payment.routes');
const geoRoutes = require('./src/routes/geo.routes');

app.use('/api', authRoutes);
app.use('/api', vehicleRoutes);
app.use('/api', parkingRoutes);
app.use('/api', reservaRoutes);
app.use('/api', pagoRoutes);
app.use('/api', geoRoutes);

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`✅ API corriendo en http://localhost:${PORT}`);
});
