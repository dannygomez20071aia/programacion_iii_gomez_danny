class Trabajador {
    constructor(
        public nombre: string,
        protected horasTrabajadas: number
    ) {}

    registrarHoras(cantidad: number): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error("La cantidad de horas no es válida");
        }
        this.horasTrabajadas += cantidad;
    }

    calcularPago(): number {
        return this.horasTrabajadas * 10;
    }
}

class EmpleadoAdministrativo extends Trabajador {
    override calcularPago(): number {
        const bonificacion = 100;
        return this.horasTrabajadas * 12 + bonificacion;
    }
}

class EmpleadoOperativo extends Trabajador {
    override calcularPago(): number {
        const bonificacion = 150;
        return this.horasTrabajadas * 14 + bonificacion;
    }
}

const administrativo = new EmpleadoAdministrativo("Lucía Gómez", 160);
const operativo = new EmpleadoOperativo("Diego Ruiz", 160);

console.log(`${administrativo.nombre}: $${administrativo.calcularPago()}`);
console.log(`${operativo.nombre}: $${operativo.calcularPago()}`);
