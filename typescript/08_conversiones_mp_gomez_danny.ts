const salarioTexto: string = "1250";
const bonificacion: number = 150;

const salarioParseInt = parseInt(salarioTexto) + bonificacion;
console.log(`Salario con parseInt: $${salarioParseInt}`);

const salarioNumber = Number(salarioTexto) + bonificacion;
console.log(`Salario con Number: $${salarioNumber}`);

const salarioOperador = +salarioTexto + bonificacion;
console.log(`Salario con operador +: $${salarioOperador}`);

const salarioComoTexto: string = salarioParseInt.toString();
console.log(`Salario como texto: ${salarioComoTexto}`);

const horasTexto: string = "160.5";
const horasAdicionales: number = parseFloat(horasTexto) + 20;
console.log(`Horas totales: ${horasAdicionales}`);
