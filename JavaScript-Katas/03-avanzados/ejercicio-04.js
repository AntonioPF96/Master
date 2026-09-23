// Avanzados: ejercicio 4

const ages = [22, 14, 24, 55, 65, 21, 12, 13, 90];

// 4.1: me quedo con las edades mayores de 18.
const mayores = ages.filter(function (edad) {
  return edad > 18;
});
console.log(mayores);

// 4.2
const pares = ages.filter(function (edad) {
  return edad % 2 === 0;
});
console.log(pares);

const streamers = [
	{name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
	{name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'},
	{name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
	{name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
];

// 4.3
const jugadoresLol = streamers.filter(function (streamer) {
  return streamer.gameMorePlayed === "League of Legends";
});
console.log(jugadoresLol);

// 4.4
const nombresConU = streamers.filter(function (streamer) {
  return streamer.name.includes("u");
});
console.log(nombresConU);

// 4.5: primero filtramos y después cambiamos el juego a mayúsculas.
const jugadoresLegends = streamers.filter(function (streamer) {
  return streamer.gameMorePlayed.includes("Legends");
});
for (let i = 0; i < jugadoresLegends.length; i++) {
  if (jugadoresLegends[i].age > 35) {
    jugadoresLegends[i].gameMorePlayed = jugadoresLegends[i].gameMorePlayed.toUpperCase();
  }
}
console.log(jugadoresLegends);
