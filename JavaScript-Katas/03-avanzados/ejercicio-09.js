// Avanzados: ejercicio 9

let imagen = document.querySelector(".random-image");
let estado = document.querySelector("#estado");

// Así sale un número entre 1 y 151. Sumo 1 para que no salga el 0.
let numero = Math.floor(Math.random() * 151) + 1;

// Guardo el anterior en esta pestaña para no repetirlo al recargar.
let anterior = Number(sessionStorage.getItem("pokemonAnterior"));
if (numero === anterior) {
  numero = numero + 1;
  if (numero > 151) {
    numero = 1;
  }
}

fetch("https://pokeapi.co/api/v2/pokemon/" + numero)
  .then(function (respuesta) {
    if (respuesta.ok === false) {
      throw new Error("No se ha podido cargar el Pokémon.");
    }
    return respuesta.json();
  })
  .then(function (pokemon) {
    // Si falta el dibujo oficial, uso la otra imagen.
    let urlImagen = pokemon.sprites.other["official-artwork"].front_default;
    if (urlImagen === null) {
      urlImagen = pokemon.sprites.front_default;
    }
    imagen.src = urlImagen;
    imagen.alt = pokemon.name;
    imagen.hidden = false;
    estado.textContent = "Número " + pokemon.id + ": " + pokemon.name;
    sessionStorage.setItem("pokemonAnterior", numero);
  })
  .catch(function (error) {
    estado.textContent = "No se pudo cargar el Pokémon. Comprueba tu conexión y recarga la página.";
    console.log(error.message);
  });

imagen.addEventListener("error", function () {
  estado.textContent = "La imagen no está disponible. Recarga la página para probar otro Pokémon.";
});
