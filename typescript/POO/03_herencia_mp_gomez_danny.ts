class Trabajador {
    constructor(
        public nombre: string,
        protected horasTrabajadas: number
    ) {}

    obtenerHoras(): number {
        return this.horasTrabajadas;
    }

    registrarHoras(cantidad: number): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error("La cantidad de horas no es válida");
        }
        this.horasTrabajadas += cantidad;
    }
}

class EmpleadoAdministrativo extends Trabajador {
    constructor(nombre: string, horas: number) {
        super(nombre, horas);
    }

    realizarCapacitacion(): number {
        const consumo = 2;
        if (this.horasTrabajadas < consumo) {
            throw new Error("No hay horas suficientes para la capacitación");
        }
        this.horasTrabajadas -= consumo;
        return 50;
    }
}

class EmpleadoOperativo extends Trabajador {
    constructor(nombre: string, horas: number) {
        super(nombre, horas);
    }

    realizarTurnoExtra(): number {
        this.horasTrabajadas += 4;
        return 80;
    }
}

const administrativo = new EmpleadoAdministrativo("Lucía Gómez", 40);
const operativo = new EmpleadoOperativo("Diego Ruiz", 35);

console.log("Bonificación administrativa:", administrativo.realizarCapacitacion());
console.log("Bonificación operativa:", operativo.realizarTurnoExtra());
console.log("Horas administrativas:", administrativo.obtenerHoras());
console.log("Horas operativas:", operativo.obtenerHoras());
