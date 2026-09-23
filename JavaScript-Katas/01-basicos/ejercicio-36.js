// Ejercicio 36

const actors = [
  { name: 'Leonardo DiCaprio', born: 1974 },
  { name: 'Tom Hanks', born: 1956 },
  { name: 'Meryl Streep', born: 1949 },
  { name: 'Brad Pitt', born: 1963 },
  { name: 'Johnny Depp', born: 1963 },
  { name: 'Scarlett Johansson', born: 1984 },
  { name: 'Jennifer Lawrence', born: 1990 },
  { name: 'Denzel Washington', born: 1954 },
  { name: 'Morgan Freeman', born: 1937 },
  { name: 'Cate Blanchett', born: 1969 }
];

function calculateActorsAges(actors) {
  let anoActual = new Date().getFullYear();
  let resultado = [];
  for (let i = 0; i < actors.length; i++) {
    let edad = anoActual - actors[i].born;
    resultado.push({name: actors[i].name, age: edad});
  }
  // Es la edad que cumplen este año: no conocemos el día de nacimiento.
  return resultado;
}
console.log(calculateActorsAges(actors));
