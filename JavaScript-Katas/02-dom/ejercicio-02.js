// DOM: ejercicio 2

// Guardo los div que ya estaban para poder poner el párrafo entre los dos primeros.
let divsOriginales = document.querySelectorAll("body > div");

// 2.1
let divVacio = document.createElement("div");
document.body.appendChild(divVacio);

// 2.2
let divConParrafo = document.createElement("div");
let parrafo = document.createElement("p");
divConParrafo.appendChild(parrafo);
document.body.appendChild(divConParrafo);

// 2.3
let divConSeis = document.createElement("div");
for (let i = 0; i < 6; i++) {
  let nuevoParrafo = document.createElement("p");
  divConSeis.appendChild(nuevoParrafo);
}
document.body.appendChild(divConSeis);

// 2.4
let dinamico = document.createElement("p");
dinamico.textContent = "Soy dinámico!";
document.body.appendChild(dinamico);

// 2.5
let titulo = document.querySelector("h2.fn-insert-here");
titulo.textContent = "Wubba Lubba dub dub";

// 2.6
const apps = ['Facebook', 'Netflix', 'Instagram', 'Snapchat', 'Twitter'];
let lista = document.createElement("ul");
for (let i = 0; i < apps.length; i++) {
  let elemento = document.createElement("li");
  elemento.textContent = apps[i];
  lista.appendChild(elemento);
}
document.body.appendChild(lista);

// 2.7
let elementosBorrar = document.querySelectorAll(".fn-remove-me");
for (let i = 0; i < elementosBorrar.length; i++) {
  elementosBorrar[i].remove();
}

// 2.8: lo colocamos antes del segundo div original.
let enMedio = document.createElement("p");
enMedio.textContent = "Voy en medio!";
document.body.insertBefore(enMedio, divsOriginales[1]);

// 2.9
let divsInsertar = document.querySelectorAll("div.fn-insert-here");
for (let i = 0; i < divsInsertar.length; i++) {
  let dentro = document.createElement("p");
  dentro.textContent = "Voy dentro!";
  divsInsertar[i].appendChild(dentro);
}
