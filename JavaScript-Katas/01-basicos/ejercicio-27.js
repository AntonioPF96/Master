// Ejercicio 27

const cartoons = [
  { name: 'Bugs Bunny', debut: 1938 },
  { name: 'SpongeBob SquarePants', debut: 1999 },
  { name: 'Tom and Jerry', debut: 1940 },
  { name: 'Mickey Mouse', debut: 1928 },
  { name: 'Scooby-Doo', debut: 1969 },
  { name: 'The Flintstones', debut: 1960 },
  { name: 'Batman: The Animated Series', debut: 1992 },
  { name: 'The Simpsons', debut: 1989 },
  { name: 'Pokémon', debut: 1997 },
  { name: "Dexter's Laboratory", debut: 1996 }
];

let nombreMasAntiguo = cartoons[0].name;
let anoMasAntiguo = cartoons[0].debut;
for (let i = 1; i < cartoons.length; i++) {
  if (cartoons[i].debut < anoMasAntiguo) {
    nombreMasAntiguo = cartoons[i].name;
    anoMasAntiguo = cartoons[i].debut;
  }
}
console.log(nombreMasAntiguo);
