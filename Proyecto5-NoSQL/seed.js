require("dotenv").config({ quiet: true });
const mongoose = require("mongoose");
const Movie = require("./models/movie.model");
const Cinema = require("./models/cinema.model");

const peliculas = [
  { title: "Toy Story", director: "John Lasseter", year: 1995, genre: "Animación" },
  { title: "Jumanji", director: "Joe Johnston", year: 1995, genre: "Aventura" },
  { title: "Gladiator", director: "Ridley Scott", year: 2000, genre: "Acción" },
  { title: "Origen", director: "Christopher Nolan", year: 2010, genre: "Ciencia ficción" },
  { title: "Interstellar", director: "Christopher Nolan", year: 2014, genre: "Ciencia ficción" }
];

async function cargarPeliculas() {
  try {
    let direccion = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/movies_cines";
    await mongoose.connect(direccion, { serverSelectionTimeoutMS: 5000 });

    // Antes de borrar, compruebo que ningún cine tenga películas asignadas.
    const cines = await Cinema.find();
    for (let i = 0; i < cines.length; i++) {
      if (cines[i].movies.length > 0) {
        throw new Error("Quita las películas de los cines antes de ejecutar el seed.");
      }
    }

    // Esto borra todas las películas que hubiera y carga las de la lista.
    await Movie.deleteMany({});
    await Movie.insertMany(peliculas);
    console.log("Se han cargado " + peliculas.length + " películas iniciales.");
  } catch (error) {
    console.error("No se pudieron cargar las películas: " + error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

cargarPeliculas();
