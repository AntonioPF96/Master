// Aquí están juntas las rutas de las películas.
const express = require("express");
const mongoose = require("mongoose");
const Movie = require("../models/movie.model");
const validaciones = require("../validaciones");
const router = express.Router();
const Cinema = require("../models/cinema.model");

// Ver todas las películas.
router.get("/", async function (req, res, next) {
  try {
    const datos = await Movie.find();
    res.status(200).json(datos);
  } catch (error) {
    next(error);
  }
});

// Buscar por el título completo, escrito igual que al guardar la película.
router.get("/title/:title", async function (req, res, next) {
  try {
    const datos = await Movie.find({ title: req.params.title.trim() });
    res.status(200).json(datos);
  } catch (error) {
    next(error);
  }
});

// Buscar las películas de un género.
router.get("/genre/:genre", async function (req, res, next) {
  try {
    const datos = await Movie.find({ genre: req.params.genre.trim() });
    res.status(200).json(datos);
  } catch (error) {
    next(error);
  }
});

// El año llega como texto en la dirección, así que lo paso a número.
router.get("/year/:year", async function (req, res, next) {
  try {
    const year = Number(req.params.year);
    if (!Number.isInteger(year) || year < 1888 || year > 2100) {
      return res.status(400).json({ mensaje: "El año debe ser un número entero entre 1888 y 2100" });
    }
    const datos = await Movie.find({ year: year });
    res.status(200).json(datos);
  } catch (error) {
    next(error);
  }
});

// Buscar una película por su id.
router.get("/:id", async function (req, res, next) {
  try {
    if (!mongoose.isObjectIdOrHexString(req.params.id)) {
      return res.status(400).json({ mensaje: "Identificador incorrecto" });
    }
    const dato = await Movie.findById(req.params.id);
    if (dato === null) {
      return res.status(404).json({ mensaje: "No se encuentra el registro" });
    }
    res.status(200).json(dato);
  } catch (error) {
    next(error);
  }
});

// Guardar una película nueva.
router.post("/", async function (req, res, next) {
  try {
    let mensaje = validaciones.validarPelicula(req.body);
    if (mensaje !== "") {
      return res.status(400).json({ mensaje: mensaje });
    }
    // Copio los datos de la petición y luego guardo la película.
    const dato = new Movie();
    dato.title = req.body.title;
    dato.director = req.body.director;
    dato.year = req.body.year;
    dato.genre = req.body.genre;
    await dato.save();
    res.status(201).json(dato);
  } catch (error) {
    next(error);
  }
});

// Cambiar una película. En PUT mando todos los campos, aunque alguno sea igual.
router.put("/:id", async function (req, res, next) {
  try {
    if (!mongoose.isObjectIdOrHexString(req.params.id)) {
      return res.status(400).json({ mensaje: "Identificador incorrecto" });
    }
    const dato = await Movie.findById(req.params.id);
    if (dato === null) {
      return res.status(404).json({ mensaje: "No se encuentra el registro" });
    }
    let mensaje = validaciones.validarPelicula(req.body);
    if (mensaje !== "") {
      return res.status(400).json({ mensaje: mensaje });
    }
    dato.title = req.body.title;
    dato.director = req.body.director;
    dato.year = req.body.year;
    dato.genre = req.body.genre;
    await dato.save();
    res.status(200).json(dato);
  } catch (error) {
    next(error);
  }
});

// Borrar una película.
router.delete("/:id", async function (req, res, next) {
  try {
    if (!mongoose.isObjectIdOrHexString(req.params.id)) {
      return res.status(400).json({ mensaje: "Identificador incorrecto" });
    }
    const dato = await Movie.findById(req.params.id);
    if (dato === null) {
      return res.status(404).json({ mensaje: "No se encuentra el registro" });
    }
    // Si un cine tiene esta película, hay que quitarla de ese cine antes de borrarla.
    const cine = await Cinema.findOne({ movies: dato._id });
    if (cine !== null) {
      return res.status(409).json({ mensaje: "La película está asignada a un cine" });
    }
    await Movie.findByIdAndDelete(req.params.id);
    res.status(200).json({ mensaje: "Registro eliminado" });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
