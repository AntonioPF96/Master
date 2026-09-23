// Ejercicio 42

const fantasticFour = [
  "La antorcha humana",
  "Mr. Fantástico",
  "La mujer invisible",
  "La cosa",
];

function swap(array, indice1, indice2) {
  // Guardo el primero en temporal para no perderlo al cambiarlo por el segundo.
  let temporal = array[indice1];
  array[indice1] = array[indice2];
  array[indice2] = temporal;
  return array;
}
console.log(swap(fantasticFour, 0, 3));
