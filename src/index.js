const app = require('./app');
const { connect } = require('./database');

async function main() {
  // Database connection
  await connect();
  
  // Express application
  const PORT = 4001; // Cambia a puerto 4001
  await app.listen(PORT);
  console.log(' Servidor conectado en el puerto', PORT);
  console.log('API disponible en: http://localhost:' + PORT + '/api');
}

main();