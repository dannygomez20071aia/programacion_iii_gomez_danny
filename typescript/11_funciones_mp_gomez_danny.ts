function calcularSalarioBase(horas: number, tarifa: number): number {
    return horas * tarifa;
}

const horasMensuales: number = 160;
const tarifaHora: number = 12;
const salarioBase: number =
    calcularSalarioBase(horasMensuales, tarifaHora);

console.log(`Salario base: $${salarioBase}`);

function calcularSalarioNeto(
    salario: number,
    bonificacion: number,
    deducciones: number
): number {
    return salario + bonificacion - deducciones;
}

const salarioNeto: number =
    calcularSalarioNeto(salarioBase, 150, 100);
console.log(`Salario neto: $${salarioNeto}`);

function puedeOtorgarVacaciones(
    mesesLaborados: number,
    saldoVacaciones: number
): boolean {
    return mesesLaborados >= 6 && saldoVacaciones > 0;
}

const vacacionesAprobadas: boolean =
    puedeOtorgarVacaciones(12, 5);
console.log(`¿Vacaciones aprobadas? ${vacacionesAprobadas ? "Sí" : "No"}`);

function calcularRecibo(
    salario: number,
    horasExtras: number,
    tarifaExtra: number
): {
    pagoHorasExtras: number;
    total: number;
    saldoPositivo: boolean;
} {
    const pagoHorasExtras: number = horasExtras * tarifaExtra;
    const total: number = salario + pagoHorasExtras;
    return {
        pagoHorasExtras,
        total,
        saldoPositivo: total >= salario
    };
}

const recibo = calcularRecibo(1200, 10, 15);
console.log(`Pago por horas extras: $${recibo.pagoHorasExtras}`);
console.log(`Total del recibo: $${recibo.total}`);
console.log(`¿Saldo positivo? ${recibo.saldoPositivo ? "Sí" : "No"}`);
