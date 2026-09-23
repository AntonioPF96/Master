require("dotenv").config({ quiet: true });
const mongoose = require("mongoose");
const app = require("./app");

async function iniciar() {
  try {
    let direccion = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/movies_cines";
    let puerto = process.env.PORT || 3000;
    await mongoose.connect(direccion, { serverSelectionTimeoutMS: 5000 });
    console.log("MongoDB conectado");
    const servidor = app.listen(puerto, "127.0.0.1", function () {
      console.log("Servidor iniciado en http://127.0.0.1:" + puerto);
    });
    servidor.on("error", async function () {
      console.error("No se pudo abrir el puerto del servidor");
      await mongoose.disconnect();
      process.exitCode = 1;
    });
  } catch (error) {
    console.error("No se pudo conectar con MongoDB. Revisa la conexión.");
    process.exitCode = 1;
  }
}

iniciar();
