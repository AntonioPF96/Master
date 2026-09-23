const mongoose = require("mongoose");

const cinemaSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  city: { type: String, required: true, trim: true },
  address: { type: String, required: true, trim: true },
  // Guardamos los identificadores de las películas que proyecta el cine.
  movies: [{ type: mongoose.Schema.Types.ObjectId, ref: "Movie" }]
}, { versionKey: false });

module.exports = mongoose.model("Cinema", cinemaSchema);
