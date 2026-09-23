// DOM: ejercicio 5

const albums = [
  "De Mysteriis Dom Sathanas",
  "Reign of Blood",
  "Ride the Lightning",
  "Painkiller",
  "Iron Fist",
];
let contenedor = document.querySelector("#discos");
let lista = document.createElement("ul");
for (let i = 0; i < albums.length; i++) {
  let elemento = document.createElement("li");
  elemento.textContent = albums[i];
  lista.appendChild(elemento);
}
contenedor.appendChild(lista);
