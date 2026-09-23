// Ejercicio 12

const duplicates = [
  'sushi',
  'pizza',
  'burger',
  'potatoe',
  'pasta',
  'ice-cream',
  'pizza',
  'chicken',
  'onion rings',
  'pasta',
  'soda'
];

function removeDuplicates(list) {
  let sinRepetidos = [];
  for (let i = 0; i < list.length; i++) {
    let repetido = false;
    for (let j = 0; j < sinRepetidos.length; j++) {
      if (list[i] === sinRepetidos[j]) {
        repetido = true;
      }
    }
    if (repetido === false) {
      sinRepetidos.push(list[i]);
    }
  }
  return sinRepetidos;
}
console.log(removeDuplicates(duplicates));
