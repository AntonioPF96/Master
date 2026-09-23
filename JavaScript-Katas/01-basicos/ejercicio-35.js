// Ejercicio 35

const mutants = [
  { name: 'Wolverine', power: 'regeneration' },
  { name: 'Magneto', power: 'magnetism' },
  { name: 'Professor X', power: 'telepathy' },
  { name: 'Jean Grey', power: 'telekinesis' },
  { name: 'Rogue', power: 'power absorption' },
  { name: 'Storm', power: 'weather manipulation' },
  { name: 'Mystique', power: 'shape-shifting' },
  { name: 'Beast', power: 'superhuman strength' },
  { name: 'Colossus', power: 'steel skin' },
  { name: 'Nightcrawler', power: 'teleportation' }
];

function findMutantByPower(mutants, power) {
  let nombres = "";
  for (let i = 0; i < mutants.length; i++) {
    if (mutants[i].power === power) {
      if (nombres !== "") {
        nombres = nombres + ", ";
      }
      nombres = nombres + mutants[i].name;
    }
  }
  if (nombres === "") {
    return "No se han encontrado mutantes con ese poder.";
  }
  return "Mutantes encontrados: " + nombres;
}
console.log(findMutantByPower(mutants, "telepathy"));
console.log(findMutantByPower(mutants, "invisibility"));
// Ejemplo adicional con dos mutantes que comparten poder.
console.log(findMutantByPower([
  {name: "Charles", power: "telepathy"},
  {name: "Emma", power: "telepathy"}
], "telepathy"));
