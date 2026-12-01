import { Router } from "express"; 

//a ese router l vamos a agregar todas las rutas de la app
const tareasRouter = Router(); // Router router = new Router(); 
//  //en java se hace asi, pero en js se hace asi
const tareas = [
    {id: 1,
    titulo: "Tarea 1",    
    completada: false},
]; //arreglo vacio para guardar las tareas, y se va a usar en el servicio de tareas
//RECIBE LOS PARAMETROS DE LA RUTA DE SERVICIO QUE VAMOOS A OCUPAR, EN ESTE CSO LA BASE Y EL CALLBACK UNA UCNION FLECHA QUE RECIBE EL REQUEST Y EL RESPONSE, Y EN ESE CALLBACK VAMOS A ENVIAR UN MENSAJE DE RESPUESTA
tareasRouter.get("/", (req, res) => {
    res.status(200).json(tareas); //RES ES DE RESPONSE, Y CON EL METODO SEND LE ESTAMOS ENVIANDO UN MENSAJE DE RESPUESTA AL CLIENTE QUE HIZO LA PETICION
})

tareasRouter.patch("/:id", (req, res) => {
    const id = req.params.id;
    const {titulo, completada} = req.body;

    console.log("informacion de los params : ", id);
    console.log("informacion del body : ", {titulo, completada});


// validciones 
if (id === undefined) {
    return res.status(400).send("El id es obligatorio");
}
if (titulo === undefined || completada === undefined || titulo === "" || completada === "" || titulo === null || completada === null) {
    return res.status(400).send("El titulo y el estado de completada son obligatorios");
}
if (typeof completada !== "boolean") {
    return res.status(400).send("El estado de completada debe ser un valor booleano");
}

//buscar la tarea y validar su existencia
const tarea = tareas.find(tarea => tarea.id === parseInt(id));
if (!tarea) {
    return res.status(404).send("La tarea no existe");
}
//actualizar la tarea
tarea.titulo = titulo;
tarea.completada = completada;

    res.status(200).json(tarea); //enviar la tarea actualizada como respuesta


})

export default tareasRouter; //es para exportar la constante del router y poder usarlo en otro archivo, en este caso en app.js






