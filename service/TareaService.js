import { Router } from "express";

const tareasRouter = Router();

const tareas = [
    {
        id: 1,
        titulo: "Tarea 1",
        completada: false
    }
];

// Variable para controlar el ID autoincremental y evitar duplicados si se eliminan tareas
let ultimoId = 1;

// 1. Consultar todas las tareas (GET /tareas)
tareasRouter.get("/", (req, res) => {
    res.status(200).json(tareas);
});

// 2. Consultar una tarea por ID (GET /tareas/:id)
tareasRouter.get("/:id", (req, res) => {
    const id = parseInt(req.params.id);

    // Validar que el ID sea un número válido
    if (isNaN(id)) {
        return res.status(400).json({ mensaje: "El ID debe ser un número válido" });
    }

    const tarea = tareas.find(t => t.id === id);

    if (!tarea) {
        return res.status(404).json({ mensaje: "La tarea no existe" });
    }

    res.status(200).json(tarea);
});

// 3. Registrar una nueva tarea (POST /tareas)
tareasRouter.post("/", (req, res) => {
    const { titulo } = req.body;

    // Validaciones del título
    if (!titulo || typeof titulo !== "string" || titulo.trim() === "") {
        return res.status(400).json({ 
            mensaje: "El título es obligatorio y debe ser un texto válido" 
        });
    }

    // Generar nuevo ID único
    ultimoId++;

    const nuevaTarea = {
        id: ultimoId,
        titulo: titulo.trim(),
        completada: false // Valor por default solicitado
    };

    tareas.push(nuevaTarea);

    res.status(201).json(nuevaTarea);
});

// 4. Actualizar una tarea (PATCH /tareas/:id)
tareasRouter.patch("/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const { titulo, completada } = req.body;

    if (isNaN(id)) {
        return res.status(400).json({ mensaje: "El ID debe ser un número válido" });
    }

    if (titulo === undefined || completada === undefined || typeof titulo !== "string" || titulo.trim() === "") {
        return res.status(400).json({ mensaje: "El título (texto) y el estado de completada son obligatorios" });
    }

    if (typeof completada !== "boolean") {
        return res.status(400).json({ mensaje: "El estado de completada debe ser un valor booleano (true/false)" });
    }

    const tarea = tareas.find(t => t.id === id);
    if (!tarea) {
        return res.status(404).json({ mensaje: "La tarea no existe" });
    }

    tarea.titulo = titulo.trim();
    tarea.completada = completada;

    res.status(200).json(tarea);
});

// 5. Eliminar una tarea (DELETE /tareas/:id)
tareasRouter.delete("/:id", (req, res) => {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
        return res.status(400).json({ mensaje: "El ID debe ser un número válido" });
    }

    // Buscar el índice de la tarea en el arreglo
    const indice = tareas.findIndex(t => t.id === id);

    if (indice === -1) {
        return res.status(404).json({ mensaje: "La tarea no existe" });
    }

    // Eliminar la tarea del arreglo
    const tareaEliminada = tareas.splice(indice, 1);

    res.status(200).json({
        mensaje: "Tarea eliminada correctamente",
        tarea: tareaEliminada[0]
    });
});

export default tareasRouter;