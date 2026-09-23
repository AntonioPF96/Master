const mongoose = require("mongoose");
const Movie = require("./models/movie.model");

function validarPelicula(datos) {
  if (!datos || typeof datos !== "object" || Array.isArray(datos)) {
    return "Envía un objeto JSON";
  }
  // Miro cada campo por separado para poder decir cuál está mal.
  if (typeof datos.title !== "string" || datos.title.trim() === "") {
    return "Falta un texto válido en title";
  }
  if (typeof datos.director !== "string" || datos.director.trim() === "") {
    return "Falta un texto válido en director";
  }
  if (typeof datos.genre !== "string" || datos.genre.trim() === "") {
    return "Falta un texto válido en genre";
  }
  if (!Number.isInteger(datos.year) || datos.year < 1888 || datos.year > 2100) {
    return "year debe ser un entero entre 1888 y 2100";
  }
  // El texto vacío significa que no he encontrado errores.
  return "";
}

async function validarCine(datos) {
  if (!datos || typeof datos !== "object" || Array.isArray(datos)) {
    return "Envía un objeto JSON";
  }
  if (typeof datos.name !== "string" || datos.name.trim() === "") {
    return "Falta un texto válido en name";
  }
  if (typeof datos.city !== "string" || datos.city.trim() === "") {
    return "Falta un texto válido en city";
  }
  if (typeof datos.address !== "string" || datos.address.trim() === "") {
    return "Falta un texto válido en address";
  }
  if (!Array.isArray(datos.movies)) {
    return "movies debe ser una lista de identificadores";
  }
  let revisadas = [];
  for (let i = 0; i < datos.movies.length; i++) {
    let id = datos.movies[i];
    if (!mongoose.isObjectIdOrHexString(id)) {
      return "Hay un identificador de película incorrecto";
    }
    if (revisadas.includes(id.toLowerCase())) {
      return "Una película está repetida";
    }
    let pelicula = await Movie.findById(id);
    if (pelicula === null) {
      return "Una de las películas no existe";
    }
    revisadas.push(id.toLowerCase());
  }
  return "";
}

module.exports = { validarPelicula, validarCine };
