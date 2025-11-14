const { Schema, model } = require('mongoose');

const ActividadSchema = new Schema({
  titulo: String,
  descripcion: String,
  fecha: String,
  hora: String,
  lugar: String,
  estado: {
    type: String,
    default: 'pendiente'
  },
  prioridad: {
    type: String,
    default: 'media'
  }
}, {
  timestamps: true
});

module.exports = model('Actividad', ActividadSchema);