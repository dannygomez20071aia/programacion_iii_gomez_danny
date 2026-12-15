type DatosEmpleado = [string, number];
const empleado: DatosEmpleado = ["Ana Torres", 30];
console.log("Empleado:", empleado);
console.log("Nombre:", empleado[0]);
console.log("Edad:", empleado[1]);

empleado[0] = "Ana López";
empleado[1] = 31;
console.log("Empleado modificado:", empleado);
console.log("Longitud:", empleado.length);

type RegistroNomina = [number, number];
const nomina: RegistroNomina = [180, 12];
console.log("Horas y tarifa:", nomina);

const tarifaHora: number = nomina[1];
const salarioBruto: number = nomina[0] * tarifaHora;
const resultado: [number, string] =
    salarioBruto >= 0 ? [salarioBruto, "Cálculo exitoso"] : [0, "Error"];

const [valor, estado] = resultado;
console.log("Salario bruto:", valor);
console.log("Estado:", estado);
