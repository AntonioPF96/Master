// Avanzados: ejercicio 2

// 2.1
const pointsList = [32, 54, 21, 64, 75, 43];
const copiaPuntos = [...pointsList];
console.log(copiaPuntos);

// 2.2
const toy = {name: 'Bus laiyiar', date: '20-30-1995', color: 'multicolor'};
const copiaJuguete = {...toy};
console.log(copiaJuguete);

// 2.3: reutilizamos pointsList para no declarar dos veces el mismo nombre.
const pointsLis2 = [54, 87, 99, 65, 32];
const puntosJuntos = [...pointsList, ...pointsLis2];
console.log(puntosJuntos);

// 2.4
const toyUpdate = {lights: 'rgb', power: ['Volar like a dragon', 'MoonWalk']};
const jugueteActualizado = {...toy, ...toyUpdate};
console.log(jugueteActualizado);

// 2.5: posición 2 significa el tercer elemento, amarillo.
const colors = ['rojo', 'azul', 'amarillo', 'verde', 'naranja'];
const copiaColores = [...colors];
copiaColores.splice(2, 1);
console.log(copiaColores);
console.log(colors);
