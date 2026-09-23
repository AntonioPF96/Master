// DOM: ejercicio 3

// 1.1
const countries = ['Japón', 'Nicaragua', 'Suiza', 'Australia', 'Venezuela'];
let listaPaises = document.createElement("ul");
for (let i = 0; i < countries.length; i++) {
  let elemento = document.createElement("li");
  elemento.textContent = countries[i];
  listaPaises.appendChild(elemento);
}
document.body.appendChild(listaPaises);

// 1.2
let elementoBorrar = document.querySelector(".fn-remove-me");
elementoBorrar.remove();

// 1.3
const cars = ['Mazda 6', 'Ford fiesta', 'Audi A4', 'Toyota corola'];
let contenedorCoches = document.querySelector('[data-function="printHere"]');
let listaCoches = document.createElement("ul");
for (let i = 0; i < cars.length; i++) {
  let elemento = document.createElement("li");
  elemento.textContent = cars[i];
  listaCoches.appendChild(elemento);
}
contenedorCoches.appendChild(listaCoches);

// 1.4: cambiamos el nombre del segundo array para no repetir const countries.
const countriesImages = [
  {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=1'},
  {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=2'},
  {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=3'},
  {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=4'},
  {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=5'}
];
let galeria = document.createElement("section");
document.body.appendChild(galeria);

// 1.6: esta función borra el div del botón que hemos pulsado.
function borrarTarjeta(evento) {
  let botonPulsado = evento.currentTarget;
  botonPulsado.parentNode.remove();
}

for (let i = 0; i < countriesImages.length; i++) {
  let tarjeta = document.createElement("div");
  let titulo = document.createElement("h4");
  titulo.textContent = countriesImages[i].title;
  let imagen = document.createElement("img");
  imagen.src = countriesImages[i].imgUrl;
  imagen.alt = countriesImages[i].title;
  tarjeta.appendChild(titulo);
  tarjeta.appendChild(imagen);
  let boton = document.createElement("button");
  boton.textContent = "Eliminar este elemento";
  boton.addEventListener("click", borrarTarjeta);
  tarjeta.appendChild(boton);
  galeria.appendChild(tarjeta);
}

// 1.5: consultamos el último cada vez, porque la lista puede cambiar.
let botonUltimo = document.createElement("button");
botonUltimo.textContent = "Eliminar el último elemento";
botonUltimo.addEventListener("click", function () {
  if (galeria.lastElementChild !== null) {
    galeria.lastElementChild.remove();
  }
});
document.body.appendChild(botonUltimo);
