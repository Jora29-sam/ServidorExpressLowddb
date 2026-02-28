// ===============================
// 1. IMPORTACIONES
// ===============================
const express = require('express');
const { Low } = require('lowdb');
const { JSONFile } = require('lowdb/node');

// ===============================
// 2. CONFIGURACIÓN DE LOWDB
// ===============================
const adapter = new JSONFile('db.json');

// 🔥 IMPORTANTE: defaultData obligatorio
const db = new Low(adapter, { tareas: [] });

// Inicialización segura
async function initDb() {
  await db.read();
  db.data ||= { tareas: [] };
  await db.write();
}

// ===============================
// 3. CONFIGURACIÓN EXPRESS
// ===============================
const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

// ===============================
// 4. CRUD COMPLETO
// ===============================

// 🔵 GET - Todas las tareas
app.get('/api/tareas', async (req, res) => {
  try {
    await db.read();
    res.status(200).json(db.data.tareas);
  } catch (error) {
    res.status(500).json({ error: "Error interno del servidor" });
  }
});

// 🔵 GET - Tarea por ID
app.get('/api/tareas/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({ error: "El ID debe ser un número válido" });
    }

    await db.read();
    const tarea = db.data.tareas.find(t => t.id === id);

    if (!tarea) {
      return res.status(404).json({ error: "Tarea no encontrada" });
    }

    res.status(200).json(tarea);

  } catch (error) {
    res.status(500).json({ error: "Error interno del servidor" });
  }
});

// 🔵 POST - Crear tarea
app.post('/api/tareas', async (req, res) => {
  try {
    await db.read();

    if (!req.body.titulo) {
      return res.status(400).json({ error: "El título es obligatorio" });
    }

    const nuevaTarea = {
      id: Date.now(),
      titulo: req.body.titulo,
      completada: req.body.completada ?? false
    };

    db.data.tareas.push(nuevaTarea);
    await db.write();

    res.status(201).json(nuevaTarea);

  } catch (error) {
    res.status(500).json({ error: "Error interno del servidor" });
  }
});

// 🔵 PUT - Actualizar tarea
app.put('/api/tareas/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({ error: "El ID debe ser un número válido" });
    }

    await db.read();
    const index = db.data.tareas.findIndex(t => t.id === id);

    if (index === -1) {
      return res.status(404).json({ error: "Tarea no encontrada" });
    }

    db.data.tareas[index] = {
      ...db.data.tareas[index],
      ...req.body,
      id: id
    };

    await db.write();

    res.status(200).json({
      mensaje: "Tarea actualizada correctamente",
      tarea: db.data.tareas[index]
    });

  } catch (error) {
    res.status(500).json({ error: "Error interno del servidor" });
  }
});

// 🔵 DELETE - Eliminar tarea
app.delete('/api/tareas/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({ error: "El ID debe ser un número válido" });
    }

    await db.read();
    const index = db.data.tareas.findIndex(t => t.id === id);

    if (index === -1) {
      return res.status(404).json({ error: "Tarea no encontrada" });
    }

    const tareaEliminada = db.data.tareas.splice(index, 1);
    await db.write();

    res.status(200).json({
      mensaje: "Tarea eliminada correctamente",
      tarea: tareaEliminada[0]
    });

  } catch (error) {
    res.status(500).json({ error: "Error interno del servidor" });
  }
});

// ===============================
// 5. 404 GLOBAL
// ===============================
app.use((req, res) => {
  res.status(404).json({ error: "Ruta no encontrada" });
});

// ===============================
// 6. INICIAR SERVIDOR
// ===============================
initDb().then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
  });
});