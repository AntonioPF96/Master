// Avanzados: ejercicio 7

const videogames = [
    {name: 'Final Fantasy VII', genders: ['RPG'], score: 9.5},
    {name: 'Assasins Creed Valhalla', genders: ['Aventura', 'RPG'], score: 4.5},
    {name: 'The Last of Us 2', genders: ['Acción', 'Aventura'], score: 9.8},
    {name: 'Super Mario Bros', genders: ['Plataforma'], score: 8.5},
    {name: 'Genshin Impact', genders: ['RPG', 'Aventura'], score: 7.5},
    {name: 'Legend of Zelda: Breath of the wild', genders: ['RPG'], score: 10},
];

const juegosRpg = videogames.filter(function (juego) {
  return juego.genders.includes("RPG");
});
const sumaNotas = juegosRpg.reduce(function (suma, juego) {
  return suma + juego.score;
}, 0);
let media = 0;
if (juegosRpg.length > 0) {
  media = sumaNotas / juegosRpg.length;
}
console.log(juegosRpg);
console.log(media);
