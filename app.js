import express from "express";
import cors from "cors";
//importar el router y es necesario que revisemos que la extension del archivo este porque a veces el autocompletado no la pone y eso genera un error, y es necesario que se ponga la extension .js
import tareasRouter from "./service/TareaService.js"; //para mportar es necesaria la ruta que viene del archivo que esta en la carpeta service, y el nombre del archivo que es TareaService.js, y como es un export default se puede poner cualquier nombre, en este caso se puso tareasRouter

const app = express();

//configuracion de corse 
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Hola mundo desde mi proyecto express");
});

app.use("/tareas", tareasRouter); //para usar el router que se importo, y se le pone la ruta que va a tener, en este caso /tareas, y el router que se importo, en este caso tareasRouter



export default app;

