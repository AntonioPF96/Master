const express = require("express");
const mongoose = require("mongoose");
const app = express();

app.use(express.json());

app.get("/", function (req, res) {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ mensaje: "MongoDB no está conectado" });
  }
  res.json({ mensaje: "Servidor iniciado", baseDeDatos: "MongoDB conectado" });
});

app.use("/movies", require("./routes/movie.routes"));
app.use("/cinemas", require("./routes/cinema.routes"));

app.use(function (req, res) {
  res.status(404).json({ mensaje: "La ruta no existe" });
});

// Aquí llegan los errores de las rutas y los errores al leer la petición.
// Dejo los cuatro parámetros porque Express los necesita para reconocer esta función.
app.use(function (error, req, res, next) {
  if (error.type === "entity.parse.failed") {
    return res.status(400).json({ mensaje: "El JSON está mal escrito" });
  }
  if (error.type === "entity.too.large") {
    return res.status(413).json({ mensaje: "El JSON es demasiado grande" });
  }
  if (error instanceof URIError) {
    return res.status(400).json({ mensaje: "La dirección de la petición está mal escrita" });
  }
  if (error.type === "charset.unsupported") {
    return res.status(415).json({ mensaje: "El juego de caracteres no está admitido" });
  }
  if (error.type === "encoding.unsupported") {
    return res.status(415).json({ mensaje: "La codificación del cuerpo no está admitida" });
  }
  if (error.name === "ValidationError" || error.name === "CastError") {
    return res.status(400).json({ mensaje: "Los datos no son válidos" });
  }
  console.error("Error en la petición:", error.name);
  res.status(500).json({ mensaje: "Error del servidor" });
});

module.exports = app;
