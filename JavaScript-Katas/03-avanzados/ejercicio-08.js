// Avanzados: ejercicio 8

let selector = document.querySelector("#character-list");
let imagen = document.querySelector(".character-image");
let estado = document.querySelector("#estado");
let personajes = [];
selector.disabled = true;

// Pedimos todos los personajes a la URL indicada en el enunciado.
fetch("https://thronesapi.com/api/v2/Characters")
  .then(function (respuesta) {
    if (respuesta.ok === false) {
      throw new Error("No se han podido cargar los personajes.");
    }
    return respuesta.json();
  })
  .then(function (datos) {
    personajes = datos;
    for (let i = 0; i < personajes.length; i++) {
      let opcion = document.createElement("option");
      opcion.value = i;
      opcion.textContent = personajes[i].fullName;
      selector.appendChild(opcion);
    }
    if (personajes.length > 0) {
      selector.disabled = false;
      selector.value = "0";
      mostrarPersonaje();
    } else {
      estado.textContent = "No hay personajes disponibles.";
    }
  })
  .catch(function (error) {
    estado.textContent = "No se pudieron cargar los personajes. Comprueba tu conexión y recarga la página.";
    console.log(error.message);
  });

function mostrarPersonaje() {
  let posicion = Number(selector.value);
  imagen.alt = personajes[posicion].fullName;
  imagen.src = personajes[posicion].imageUrl;
  imagen.hidden = false;
  estado.textContent = personajes[posicion].fullName;
}
selector.addEventListener("change", mostrarPersonaje);
imagen.addEventListener("error", function () {
  estado.textContent = "La imagen de este personaje no está disponible. Prueba con otro.";
});
