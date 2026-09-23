// Avanzados: ejercicio 1

// 1.1: gender se queda como array, sin desestructurar sus elementos.
const game = {title: 'The Last of Us 2', gender: ['action', 'zombie', 'survival'], year: 2020};
const {title, gender, year} = game;
console.log(title);
console.log(gender);
console.log(year);

// 1.2
const fruits = ['Banana', 'Strawberry', 'Orange'];
const [fruit1, fruit2, fruit3] = fruits;
console.log(fruit1);
console.log(fruit2);
console.log(fruit3);

// 1.3: conservamos la función que viene dada.
const animalFunction = () => {
  return {name: 'Bengal Tiger', race: 'Tiger'};
};
// Renombramos name a animalName para dejar name libre para el coche.
const {name: animalName, race} = animalFunction();
console.log(animalName);
console.log(race);

// 1.4
const car = {name: 'Mazda 6', itv: [2015, 2011, 2020]};
const {name, itv} = car;
const [ano1, ano2, ano3] = itv;
console.log(name);
console.log(itv);
console.log(ano1);
console.log(ano2);
console.log(ano3);
