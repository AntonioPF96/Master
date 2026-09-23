// Ejercicio 14

const words = [
  'code',
  'repeat',
  'eat',
  'sleep',
  'code',
  'enjoy',
  'sleep',
  'code',
  'enjoy',
  'sleep',
  'code'
];

function repeatCounter(list) {
  let resultado = [];
  for (let i = 0; i < list.length; i++) {
    let encontrada = false;
    for (let j = 0; j < resultado.length; j++) {
      if (resultado[j].palabra === list[i]) {
        resultado[j].veces = resultado[j].veces + 1;
        encontrada = true;
      }
    }
    if (encontrada === false) {
      resultado.push({palabra: list[i], veces: 1});
    }
  }
  return resultado;
}
console.log(repeatCounter(words));
