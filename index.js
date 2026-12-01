import app from "./app.js";
import "dotenv/config";
//extraer el valor de port del env.
const PORT =process.env.PORT


app.listen(3000, () => {
    console.log("Servidor escuchando en el puerto 3000"+PORT);
})
//generar un proyecto con node
//npm init -y


//install express dotenv cors


//dotenv