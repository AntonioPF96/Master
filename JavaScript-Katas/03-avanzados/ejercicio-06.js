// Avanzados: ejercicio 6

const exams = [
    {name: 'Yuyu Cabeza Crack', score: 5},
    {name: 'Maria Aranda Jimenez', score: 1},
    {name: 'Cristóbal Martínez Lorenzo', score: 6},
    {name: 'Mercedez Regrera Brito', score: 7},
    {name: 'Pamela Anderson', score: 3},
    {name: 'Enrique Perez Lijó', score: 6},
    {name: 'Pedro Benitez Pacheco', score: 8},
    {name: 'Ayumi Hamasaki', score: 4},
    {name: 'Robert Kiyosaki', score: 2},
    {name: 'Keanu Reeves', score: 10}
];

// 6.1: el 0 del final es el valor inicial del acumulador.
const sumaNotas = exams.reduce(function (suma, examen) {
  return suma + examen.score;
}, 0);
console.log(sumaNotas);

// 6.2
const sumaAprobados = exams.reduce(function (suma, examen) {
  if (examen.score >= 5) {
    return suma + examen.score;
  } else {
    return suma;
  }
}, 0);
console.log(sumaAprobados);

// 6.3
const sumaParaMedia = exams.reduce(function (suma, examen) {
  return suma + examen.score;
}, 0);
const media = sumaParaMedia / exams.length;
console.log(media);
