const express = require('express');
const app = express();

// Middleware para parsear JSON
app.use(express.json());

// Puerto configurable (buena práctica)
const PORT = process.env.PORT || 3000;

// Simulación de base de datos en memoria
const tareas = [
  { id: 1, titulo: "Hacer tarea de Node", completada: false },
  { id: 2, titulo: "Estudiar HTTP", completada: true },
  { id: 3, titulo: "Practicar Express", completada: false }
];

/*
  GET /
  Endpoint raíz - mensaje de bienvenida
*/
app.get('/', (req, res) => {
  res.status(200).send("Bienvenido a la API de Tareas");
});

/*
  GET /api/tareas
  Devuelve todas las tareas
*/
app.get('/api/tareas', (req, res) => {
  res.status(200).json(tareas);
});

/*
  GET /api/tareas/:id
  Devuelve una tarea específica por ID
  - 200 si existe
  - 404 si no existe
*/
app.get('/api/tareas/:id', (req, res) => {
  const id = Number(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({
      error: "El ID debe ser un número válido"
    });
  }

  const tarea = tareas.find(t => t.id === id);

  if (!tarea) {
    return res.status(404).json({
      error: "Tarea no encontrada"
    });
  }

  res.status(200).json(tarea);
});

// Middleware para manejar rutas no definidas (404 global)
app.use((req, res) => {
  res.status(404).json({
    error: "Ruta no encontrada"
  });
});

// Inicialización del servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
