// Ejercicio 4



const aldeanos = ["Fibrilio", "Narciso", "Vacarena", "Tendo", "Nendo"];
// 4.1: las posiciones empiezan en 0.
console.log(aldeanos[3]);
// 4.2
aldeanos.push("Cervasio");
// 4.3
aldeanos[0] = "Bambina";
// 4.4
aldeanos.reverse();
// 4.5: después de darle la vuelta, Narciso está en la posición 4.
aldeanos.splice(4, 1, "Canela");
// 4.6
console.log(aldeanos[aldeanos.length - 1]);
console.log(aldeanos);
