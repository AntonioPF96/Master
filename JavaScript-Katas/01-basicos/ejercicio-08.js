// Ejercicio 8

const avengers = [
  "Hulk",
  "Thor",
  "Iron Man",
  "Captain A.",
  "Spiderman",
  "Captain M.",
];

function findLongestWord(stringList) {
  if (stringList.length === 0) {
    return "";
  }
  let palabraLarga = stringList[0];
  for (let i = 1; i < stringList.length; i++) {
    // Uso > para quedarme con la primera si las dos miden lo mismo.
    if (stringList[i].length > palabraLarga.length) {
      palabraLarga = stringList[i];
    }
  }
  return palabraLarga;
}
console.log(findLongestWord(avengers));
