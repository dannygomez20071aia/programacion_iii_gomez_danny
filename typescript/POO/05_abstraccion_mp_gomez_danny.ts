abstract class BeneficioEmpleado {
    constructor(
        public nombre: string,
        protected costoMensual: number,
        protected porcentajeCobertura: number
    ) {}

    abstract calcularBeneficio(meses: number): number;
    abstract calcularAporteEmpleado(meses: number): number;

    mostrarInformacion(): void {
        console.log(`Beneficio: ${this.nombre}`);
        console.log(`Costo mensual: $${this.costoMensual}`);
        console.log(`Cobertura: ${this.porcentajeCobertura}%`);
    }
}

class SeguroMedico extends BeneficioEmpleado {
    override calcularBeneficio(meses: number): number {
        if (!Number.isFinite(meses) || meses <= 0) {
            throw new Error("La cantidad de meses no es válida");
        }
        return meses * this.costoMensual * this.porcentajeCobertura / 100;
    }

    override calcularAporteEmpleado(meses: number): number {
        return this.calcularBeneficio(meses) * 0.20;
    }
}

class FondoVacacional extends BeneficioEmpleado {
    override calcularBeneficio(meses: number): number {
        if (!Number.isFinite(meses) || meses <= 0) {
            throw new Error("La cantidad de meses no es válida");
        }
        return meses * this.costoMensual;
    }

    override calcularAporteEmpleado(meses: number): number {
        return this.calcularBeneficio(meses) * 0.10;
    }
}

const seguro = new SeguroMedico("Seguro médico empresarial", 200, 90);
const vacaciones = new FondoVacacional("Fondo vacacional", 100, 100);

console.log("Beneficio de seguro:", seguro.calcularBeneficio(12));
console.log("Aporte empleado seguro:", seguro.calcularAporteEmpleado(12));
seguro.mostrarInformacion();

console.log("Beneficio vacacional:", vacaciones.calcularBeneficio(12));
console.log("Aporte empleado vacaciones:", vacaciones.calcularAporteEmpleado(12));
vacaciones.mostrarInformacion();
