const express = require("express");
const app = express();

app.use(express.json());

let tareas = [];

app.post("/tareas", (req, res) => {
  const { nombre, completada } = req.body;

  if (!nombre) {
    return res.status(400).json({ error: "El nombre es requerido" });
  }

  if (tareas.find((t) => t.nombre.toLowerCase() === nombre.toLowerCase())) {
    return res.status(400).json({ error: "La tarea ya existe" });
  }

  const tarea = { nombre, completada: !!completada };
  tareas.push(tarea);
  res.status(201).json({ mensaje: "Tarea agregada", tarea });
});

app.get("/tareas", (req, res) => {
  const { completada } = req.query;

  if (completada !== undefined) {
    const valor = completada === "true";
    return res.json(tareas.filter((t) => t.completada === valor));
  }

  res.json(tareas);
});

app.get("/tareas/:nombre", (req, res) => {
  const nombre = req.params.nombre.toLowerCase();
  const tarea = tareas.find((t) => t.nombre.toLowerCase() === nombre);

  if (!tarea) {
    return res.status(404).json({ error: "Tarea no encontrada" });
  }

  res.json(tarea);
});

app.put("/tareas/:nombre", (req, res) => {
  const nombre = req.params.nombre.toLowerCase();
  const { nuevoNombre, completada } = req.body;

  const tarea = tareas.find((t) => t.nombre.toLowerCase() === nombre);

  if (!tarea) {
    return res.status(404).json({ error: "Tarea no encontrada" });
  }

  if (nuevoNombre) {
    if (
      tareas.find((t) => t.nombre.toLowerCase() === nuevoNombre.toLowerCase())
    ) {
      return res
        .status(400)
        .json({ error: "Ya existe otra tarea con ese nombre" });
    }
    tarea.nombre = nuevoNombre;
  }

  if (completada !== undefined) {
    tarea.completada = !!completada;
  }

  res.json({ mensaje: "Tarea actualizada", tarea });
});

app.delete("/tareas/:nombre", (req, res) => {
  const nombre = req.params.nombre.toLowerCase();
  const index = tareas.findIndex((t) => t.nombre.toLowerCase() === nombre);

  if (index === -1) {
    return res.status(404).json({ error: "Tarea no encontrada" });
  }

  tareas.splice(index, 1);
  res.json({ mensaje: "Tarea eliminada" });
});

app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});
