const express = require("express");
const mongoose = require("mongoose");
const Cinema = require("../models/cinema.model");
const validaciones = require("../validaciones");
const router = express.Router();

// Ver todos los cines.
router.get("/", async function (req, res, next) {
  try {
    // Con populate salen los datos de las películas, en vez de solo sus ids.
    const datos = await Cinema.find().populate("movies");
    res.status(200).json(datos);
  } catch (error) {
    next(error);
  }
});

// Buscar un cine por su id.
router.get("/:id", async function (req, res, next) {
  try {
    if (!mongoose.isObjectIdOrHexString(req.params.id)) {
      return res.status(400).json({ mensaje: "Identificador incorrecto" });
    }
    const dato = await Cinema.findById(req.params.id).populate("movies");
    if (dato === null) {
      return res.status(404).json({ mensaje: "No se encuentra el registro" });
    }
    res.status(200).json(dato);
  } catch (error) {
    next(error);
  }
});

// Guardar un cine nuevo.
router.post("/", async function (req, res, next) {
  try {
    let mensaje = await validaciones.validarCine(req.body);
    if (mensaje !== "") {
      return res.status(400).json({ mensaje: mensaje });
    }
    const dato = new Cinema();
    dato.name = req.body.name;
    dato.city = req.body.city;
    dato.address = req.body.address;
    dato.movies = req.body.movies;
    await dato.save();
    res.status(201).json(dato);
  } catch (error) {
    next(error);
  }
});

// Cambiar un cine. En PUT mando todos sus campos.
router.put("/:id", async function (req, res, next) {
  try {
    if (!mongoose.isObjectIdOrHexString(req.params.id)) {
      return res.status(400).json({ mensaje: "Identificador incorrecto" });
    }
    const dato = await Cinema.findById(req.params.id);
    if (dato === null) {
      return res.status(404).json({ mensaje: "No se encuentra el registro" });
    }
    let mensaje = await validaciones.validarCine(req.body);
    if (mensaje !== "") {
      return res.status(400).json({ mensaje: mensaje });
    }
    dato.name = req.body.name;
    dato.city = req.body.city;
    dato.address = req.body.address;
    dato.movies = req.body.movies;
    await dato.save();
    res.status(200).json(dato);
  } catch (error) {
    next(error);
  }
});

// Borrar un cine.
router.delete("/:id", async function (req, res, next) {
  try {
    if (!mongoose.isObjectIdOrHexString(req.params.id)) {
      return res.status(400).json({ mensaje: "Identificador incorrecto" });
    }
    const dato = await Cinema.findById(req.params.id);
    if (dato === null) {
      return res.status(404).json({ mensaje: "No se encuentra el registro" });
    }
    await Cinema.findByIdAndDelete(req.params.id);
    res.status(200).json({ mensaje: "Registro eliminado" });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
