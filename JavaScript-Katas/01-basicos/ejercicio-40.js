// Ejercicio 40

const mainCharacters = [
  "Luke",
  "Leia",
  "Han Solo",
  "Chewbacca",
  "Rey",
  "Anakin",
  "Obi-Wan",
];

function findArrayIndex(array, text) {
  for (let i = 0; i < array.length; i++) {
    if (array[i] === text) {
      return i;
    }
  }
  return -1;
}
function removeItem(array, text) {
  let posicion = findArrayIndex(array, text);
  // Compruebo el -1 porque, si lo paso a splice, borraría el último por error.
  if (posicion !== -1) {
    array.splice(posicion, 1);
  }
  return array;
}
console.log(findArrayIndex(mainCharacters, "Luke"));
console.log(findArrayIndex(mainCharacters, "Rey"));
console.log(findArrayIndex(mainCharacters, "Yoda"));
console.log(removeItem(mainCharacters, "Han Solo"));
console.log(removeItem(mainCharacters, "Luke"));
console.log(removeItem(mainCharacters, "Yoda"));
