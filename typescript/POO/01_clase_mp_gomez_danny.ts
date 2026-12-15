class Empleado {
    constructor(
        public nombre: string,
        public cargo: string,
        public salario: number
    ) {}

    registrarAsistencia(horas: number): void {
        if (!Number.isFinite(horas) || horas < 0) {
            throw new Error("Las horas trabajadas no son válidas");
        }
        console.log(`${this.nombre} trabajó ${horas} horas como ${this.cargo}`);
    }
}

const empleado1 = new Empleado("Ana Torres", "Analista de talento", 1200);
const empleado2 = new Empleado("Carlos Pérez", "Especialista de nómina", 1350);

console.log("Empleado:", empleado1.nombre);
console.log("Cargo:", empleado1.cargo);
empleado1.registrarAsistencia(8);
empleado2.registrarAsistencia(7.5);
