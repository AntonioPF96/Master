// DOM: ejercicio 4

// 1.1
let boton = document.querySelector("#btnToClick");
boton.addEventListener("click", function (evento) {
  console.log(evento);
});

// 1.2
let inputFocus = document.querySelector(".focus");
inputFocus.addEventListener("focus", function () {
  console.log(inputFocus.value);
});

// 1.3
let inputValue = document.querySelector(".value");
inputValue.addEventListener("input", function () {
  console.log(inputValue.value);
});
