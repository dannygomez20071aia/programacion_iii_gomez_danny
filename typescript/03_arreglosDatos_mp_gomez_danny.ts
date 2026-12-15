const salarios: number[] = [800, 950, 1200];
console.log(`Salarios: ${salarios}`);

const empleados: string[] = ["Ana", "Carlos", "María"];
console.log(`Empleados: ${empleados}`);

const asistencias: boolean[] = [true, true, false];
console.log(`Asistencias: ${asistencias}`);

console.log(`Primer salario: ${salarios[0]}`);
console.log(`Segundo empleado: ${empleados[1]}`);
console.log(`Tercer registro de asistencia: ${asistencias[2]}`);

salarios[0] = 850;
empleados[1] = "Pedro";
asistencias[2] = true;

salarios.push(1800);
empleados.push("Lucía");
salarios.pop();

console.log(`Salarios modificados: ${salarios}`);
console.log(`Empleados modificados: ${empleados}`);
console.log(`Longitud de empleados: ${empleados.length}`);

type PerfilEmpleado = {
    nombre: string;
    cargo: string;
    salario: number;
    activo: boolean;
};

const plantilla: PerfilEmpleado[] = [
    { nombre: "Ana", cargo: "Analista", salario: 1200, activo: true },
    { nombre: "Carlos", cargo: "Reclutador", salario: 950, activo: false },
    { nombre: "María", cargo: "Contadora", salario: 1500, activo: true }
];

console.log("Plantilla:", plantilla);
console.log(`Primer empleado: ${plantilla[0]?.nombre}`);

const empleadosActivos = plantilla.filter(empleado => empleado.activo);
console.log("Empleados activos:", empleadosActivos);

const nombresEmpleados: string[] = plantilla.map(empleado => empleado.nombre);
console.log("Nombres de empleados:", nombresEmpleados);
