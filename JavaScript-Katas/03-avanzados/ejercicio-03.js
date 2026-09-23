// Avanzados: ejercicio 3

const users = [
	{id: 1, name: 'Abel'},
	{id:2, name: 'Julia'},
	{id:3, name: 'Pedro'},
	{id:4, name: 'Amanda'}
];

// 3.1: saco el nombre de cada usuario con map.
const nombres = users.map(function (usuario) {
  return usuario.name;
});
console.log(nombres);

// 3.2
const nombresCambiados = users.map(function (usuario) {
  if (usuario.name[0] === "A") {
    return "Anacleto";
  } else {
    return usuario.name;
  }
});
console.log(nombresCambiados);

// 3.3
const cities = [
	{isVisited:true, name: 'Tokyo'},
	{isVisited:false, name: 'Madagascar'},
	{isVisited:true, name: 'Amsterdam'},
	{isVisited:false, name: 'Seul'}
];
const ciudades = cities.map(function (ciudad) {
  if (ciudad.isVisited === true) {
    return ciudad.name + " (Visitado)";
  } else {
    return ciudad.name;
  }
});
console.log(ciudades);
