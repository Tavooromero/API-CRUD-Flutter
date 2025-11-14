const express = require('express');
const router = express.Router();

// Base de datos en memoria para desarrollo
let actividades = [];
let nextId = 1;

// GET - Obtener todas las actividades
router.get('/', (req, res) => {
  try {
    res.json({
      success: true,
      data: actividades,
      total: actividades.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener actividades',
      error: error.message
    });
  }
});

// GET - Obtener una actividad por ID
router.get('/:id', (req, res) => {
  try {
    const actividad = actividades.find(function(a) { 
      return a.id.toString() === req.params.id; 
    });
    
    if (!actividad) {
      return res.status(404).json({
        success: false,
        message: 'Actividad no encontrada'
      });
    }
    
    res.json({
      success: true,
      data: actividad
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener la actividad',
      error: error.message
    });
  }
});

// POST - Crear nueva actividad
router.post('/', (req, res) => {
  try {
    var titulo = req.body.titulo;
    var descripcion = req.body.descripcion;
    var fecha = req.body.fecha;
    var hora = req.body.hora;
    var lugar = req.body.lugar;
    var estado = req.body.estado || 'pendiente';
    var prioridad = req.body.prioridad || 'media';
    
    var nuevaActividad = {
      id: nextId.toString(),
      titulo: titulo,
      descripcion: descripcion,
      fecha: fecha,
      hora: hora,
      lugar: lugar,
      estado: estado,
      prioridad: prioridad,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    nextId++;
    actividades.push(nuevaActividad);
    
    res.status(201).json({
      success: true,
      message: 'Actividad creada exitosamente',
      data: nuevaActividad
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error al crear actividad',
      error: error.message
    });
  }
});

// PUT - Actualizar actividad
router.put('/:id', (req, res) => {
  try {
    var id = req.params.id;
    var index = -1;
    
    for (var i = 0; i < actividades.length; i++) {
      if (actividades[i].id.toString() === id) {
        index = i;
        break;
      }
    }
    
    if (index === -1) {
      return res.status(404).json({
        success: false,
        message: 'Actividad no encontrada'
      });
    }

    // Actualizar actividad
    actividades[index] = Object.assign({}, actividades[index], req.body, {
      id: id,
      updatedAt: new Date()
    });

    res.json({
      success: true,
      message: 'Actividad actualizada exitosamente',
      data: actividades[index]
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error al actualizar actividad',
      error: error.message
    });
  }
});

// DELETE - Eliminar actividad
router.delete('/:id', (req, res) => {
  try {
    var id = req.params.id;
    var index = -1;
    
    for (var i = 0; i < actividades.length; i++) {
      if (actividades[i].id.toString() === id) {
        index = i;
        break;
      }
    }
    
    if (index === -1) {
      return res.status(404).json({
        success: false,
        message: 'Actividad no encontrada'
      });
    }

    var actividadEliminada = actividades.splice(index, 1)[0];

    res.json({
      success: true,
      message: 'Actividad eliminada exitosamente',
      data: actividadEliminada
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al eliminar actividad',
      error: error.message
    });
  }
});

// Crear actividades de ejemplo
router.get('/create/example', (req, res) => {
  var actividadesEjemplo = [
    {
      id: nextId.toString(),
      titulo: 'Reunión de equipo',
      descripcion: 'Reunión semanal para revisar progreso del proyecto',
      fecha: '2024-01-15',
      hora: '10:00',
      lugar: 'Oficina principal',
      estado: 'pendiente',
      prioridad: 'alta',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: (nextId + 1).toString(),
      titulo: 'Presentación al cliente',
      descripcion: 'Mostrar avances del desarrollo al cliente',
      fecha: '2024-01-16',
      hora: '14:00',
      lugar: 'Sala de juntas A',
      estado: 'en-progreso',
      prioridad: 'media',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: (nextId + 2).toString(),
      titulo: 'Revisión de código',
      descripcion: 'Revisar pull requests del equipo',
      fecha: '2024-01-17',
      hora: '16:00',
      lugar: 'Remoto',
      estado: 'completada',
      prioridad: 'baja',
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ];

  nextId = nextId + 3;
  actividades = actividades.concat(actividadesEjemplo);
  
  res.json({
    success: true,
    message: '3 actividades de ejemplo creadas',
    data: actividadesEjemplo
  });
});

module.exports = router;