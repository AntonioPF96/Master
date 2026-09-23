// Ejercicio 23

const movies = [
  { name: "Titan A.E.", durationInMinutes: 130 },
  { name: "Nightmare before Christmas", durationInMinutes: 225 },
  { name: "Inception", durationInMinutes: 165 },
  { name: "The Lord of the Rings", durationInMinutes: 967 },
  { name: "Star Wars: A New Hope", durationInMinutes: 214 },
  { name: "Terminator", durationInMinutes: 140 },
  { name: "Spirited Away", durationInMinutes: 80 },
  { name: "The Matrix", durationInMinutes: 136 },
  { name: "Amélie", durationInMinutes: 110 },
  { name: "Eternal Sunshine of the Spotless Mind", durationInMinutes: 108 },
];

let pequenas = [];
let medianas = [];
let grandes = [];
for (let i = 0; i < movies.length; i++) {
  if (movies[i].durationInMinutes < 100) {
    pequenas.push(movies[i]);
  }
  if (movies[i].durationInMinutes > 100 && movies[i].durationInMinutes < 200) {
    medianas.push(movies[i]);
  }
  if (movies[i].durationInMinutes > 200) {
    grandes.push(movies[i]);
  }
}
// Con los límites que pide el ejercicio, 100 y 200 se quedan fuera.
console.log(pequenas);
console.log(medianas);
console.log(grandes);
