const energiaRecibida = "8500";
const recargaEnergia: number = 1500;

// Conversion de string a number usando parseInt
const energiaTotal = parseInt(energiaRecibida) + recargaEnergia;
console.log(`energia total: ${energiaTotal}`); 

// Conversion de string a number usando Number
const energiaTotalNumero = Number(energiaRecibida) + recargaEnergia;
console.log(`energia total: ${energiaTotalNumero}`); 

//Otra forma de conversion usando el operador usuario +
const energiaTotal2 = +energiaRecibida + recargaEnergia;
console.log(`energia total (usando operador +): ${energiaTotal2}`);

// Consersion de numero a string
const energiaTotalString = energiaTotal.toString();
console.log(`energia total como string: ${energiaTotalString}`);

const energiaTotalString2 = "255.7";
const energiaTotalFloat = parseFloat(energiaTotalString2) + recargaEnergia;
console.log(`energia total (usando parseFloat): ${energiaTotalFloat}`);

