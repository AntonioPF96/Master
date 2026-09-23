// Ejercicio 13

const names = [
  'Peter',
  'Steve',
  'Tony',
  'Natasha',
  'Clint',
  'Logan',
  'Xabier',
  'Bruce',
  'Peggy',
  'Jessica',
  'Marc'
];

// Añadimos el segundo parámetro que pide el texto del ejercicio.
function nameFinder(nameList, nombreBuscado) {
  for (let i = 0; i < nameList.length; i++) {
    if (nameList[i] === nombreBuscado) {
      // El array permite devolver el true y la posición juntos.
      return [true, i];
    }
  }
  return false;
}
console.log(nameFinder(names, "Tony"));
console.log(nameFinder(names, "Ana"));
