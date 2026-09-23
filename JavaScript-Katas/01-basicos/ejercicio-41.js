// Ejercicio 41



function rollDice(caras) {
  // El número de caras debe ser un entero positivo.
  if (typeof caras !== "number" || !Number.isFinite(caras) || caras < 1 || caras % 1 !== 0) {
    return "El dado debe tener un número entero de caras mayor que 0.";
  }
  let resultado = Math.floor(Math.random() * caras) + 1;
  return resultado;
}
console.log(rollDice(6));
console.log(rollDice(20));
console.log(rollDice(1));
