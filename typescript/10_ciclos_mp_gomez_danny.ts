const horasEmpleado: number[] = [8, -2, 7.5, 0, 9, 10, 6];

let empleadosPresentes: number = 0;
let empleadosConTurnoNormal: number = 0;
let registrosInvalidos: number = 0;

for (const horas of horasEmpleado) {
    if (horas < 0) {
        registrosInvalidos++;
        console.log(`Registro inválido: ${horas}`);
    } else if (horas >= 8) {
        empleadosPresentes++;
        console.log(`Empleado con jornada completa: ${horas}`);
    } else {
        empleadosConTurnoNormal++;
        console.log(`Empleado con turno parcial: ${horas}`);
    }
}

console.log(`Total empleados presentes: ${empleadosPresentes}`);
console.log(`Total empleados con turno normal: ${empleadosConTurnoNormal}`);
console.log(`Total registros inválidos: ${registrosInvalidos}`);
