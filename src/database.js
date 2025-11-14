const mongoose = require('mongoose');

async function connect() {
  try {
    // Para desarrollo, usa base de datos en memoria
    console.log(' Usando base de datos en memoria para desarrollo');
  } catch (error) {
    console.log(' Usando base de datos en memoria para desarrollo');
  }
}

module.exports = { connect };