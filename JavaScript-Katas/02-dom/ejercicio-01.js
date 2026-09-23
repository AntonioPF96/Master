// DOM: ejercicio 1

// 1.1
let boton = document.querySelector(".showme");
console.log(boton);

// 1.2
let titulo = document.querySelector("#pillado");
console.log(titulo);

// El ejercicio pide querySelector, pero solo devuelve un elemento cada vez.
// Por eso voy buscando las posiciones una a una. nth-of-type empieza en 1.
// Esto está hecho para el HTML que viene en el ejercicio.
// 1.3
let posicion = 1;
let parrafo = document.querySelector("p:nth-of-type(" + posicion + ")");
while (parrafo !== null) {
  console.log(parrafo);
  posicion = posicion + 1;
  parrafo = document.querySelector("p:nth-of-type(" + posicion + ")");
}

// 1.4
posicion = 1;
let pokemon = document.querySelector("h4.pokemon:nth-of-type(" + posicion + ")");
while (pokemon !== null) {
  console.log(pokemon);
  posicion = posicion + 1;
  pokemon = document.querySelector("h4.pokemon:nth-of-type(" + posicion + ")");
}

// 1.5
posicion = 1;
let personaje = document.querySelector('span[data-function="testMe"]:nth-of-type(' + posicion + ')');
while (personaje !== null) {
  console.log(personaje);
  posicion = posicion + 1;
  personaje = document.querySelector('span[data-function="testMe"]:nth-of-type(' + posicion + ')');
}

// 1.6
let tercero = document.querySelector('span[data-function="testMe"]:nth-of-type(3)');
console.log(tercero);
