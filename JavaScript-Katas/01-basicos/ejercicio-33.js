// Ejercicio 33

const capitals = {
  Spain: 'Madrid',
  France: 'Paris',
  Italy: 'Rome',
  Germany: 'Berlin',
  Portugal: 'Lisbon',
  Poland: 'Warsaw',
  Greece: 'Athens',
  Austria: 'Vienna',
  Hungary: 'Budapest',
  Ireland: 'Dublin'
};

function getCapital(country) {
  for (let pais in capitals) {
    if (pais === country) {
      return capitals[pais];
    }
  }
  return "El país no está en la lista.";
}
console.log(getCapital("Spain"));
console.log(getCapital("Japan"));
