// Ejercicio 11

const mixedElements = [
  6,
  1,
  "Marvel",
  1,
  "hamburguesa",
  "10",
  "Prometeo",
  8,
  "Hola mundo",
];

function averageWord(list) {
  if (list.length === 0) {
    return 0;
  }
  let suma = 0;
  for (let i = 0; i < list.length; i++) {
    if (typeof list[i] === "number") {
      suma = suma + list[i];
    } else {
      suma = suma + list[i].length;
    }
  }
  // Para sacar la media, divido la suma entre el número de elementos.
  return suma / list.length;
}
console.log(averageWord(mixedElements));
