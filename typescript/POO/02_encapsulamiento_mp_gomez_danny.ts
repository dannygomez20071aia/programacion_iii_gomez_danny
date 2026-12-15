class ExpedienteEmpleado {
    private nombre: string;
    private salario: number;

    constructor(nombre: string, salario: number) {
        if (!Number.isFinite(salario) || salario <= 0) {
            throw new Error("Configuración salarial inválida");
        }
        this.nombre = nombre;
        this.salario = salario;
    }

    obtenerNombre(): string {
        return this.nombre;
    }

    obtenerSalario(): number {
        return this.salario;
    }

    actualizarSalario(aumento: number): void {
        if (!Number.isFinite(aumento) || aumento <= 0) {
            throw new Error("El aumento debe ser mayor que cero");
        }
        if (aumento > this.salario * 0.5) {
            throw new Error("El aumento supera el límite permitido");
        }
        this.salario += aumento;
    }
}

const empleado = new ExpedienteEmpleado("María López", 1000);

try {
    empleado.actualizarSalario(100);
    empleado.actualizarSalario(50);
    console.log(`${empleado.obtenerNombre()} tiene un salario de $${empleado.obtenerSalario()}`);
} catch (error) {
    if (error instanceof Error) {
        console.log(error.message);
    }
}
