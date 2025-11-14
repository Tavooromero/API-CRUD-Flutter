const express = require('express');
const app = express();
const morgan = require('morgan');
const cors = require('cors');

app.use(morgan('dev'));
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/actividades', require('./routes/actividades'));

// Ruta de prueba
app.get('/api', (req, res) => {
  res.json({
    message: 'API de Gestión de Actividades funcionando',
    version: '1.0.0'
  });
});

module.exports = app;