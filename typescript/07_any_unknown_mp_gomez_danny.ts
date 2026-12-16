let asistencia: any = "8";
asistencia = 8;
asistencia = true;
asistencia = null;
console.log(`Valor de asistencia con any: ${asistencia}`);

let horasRegistradas: any = "160";
horasRegistradas = 160;

const horasExtra: number = 20;
const horasTotales = horasRegistradas + horasExtra;
console.log(`Horas totales: ${horasTotales}`);

const sueldoRegistrado: unknown = "850";
if (typeof sueldoRegistrado === "string") {
    const sueldoTotal = parseInt(sueldoRegistrado) + horasExtra;
    console.log(`Sueldo calculado: $${sueldoTotal}`);
} else {
    console.log("El sueldo registrado no es texto");
}

function procesoFallido(mensaje: string): never {
    throw new Error(mensaje);
}

const empleadosConfirmados: number = 35;
const limite: number = 40;

if (empleadosConfirmados > limite) {
    procesoFallido("Se supera el límite permitido de empleados");
}
