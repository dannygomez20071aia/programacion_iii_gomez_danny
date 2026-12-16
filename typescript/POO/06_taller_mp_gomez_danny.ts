const empleados = [
    {
        cedula: "1001",
        nombre: "Ana Torres",
        tipo: "administrativo",
        horas: 160,
        deducciones: 50
    },
    {
        cedula: "1002",
        nombre: "Carlos Pérez",
        tipo: "operativo",
        horas: 180,
        deducciones: 120
    },
    {
        cedula: "1003",
        nombre: "María López",
        tipo: "administrativo",
        horas: 140,
        deducciones: 40
    },
    {
        cedula: "1004",
        nombre: "Diego Ruiz",
        tipo: "operativo",
        horas: 200,
        deducciones: 160
    },
    {
        cedula: "1005",
        nombre: "Lucía Gómez",
        tipo: "temporal",
        horas: 80,
        deducciones: 20
    }
];

class NominaEmpleado {
    constructor(
        public cedula: string,
        public nombre: string,
        public tipo: string,
        public horas: number,
        public deducciones: number
    ) {}

    calcularPagoBase(): number {
        let tarifa: number;

        switch (this.tipo) {
            case "administrativo":
                tarifa = 12;
                break;
            case "operativo":
                tarifa = 15;
                break;
            case "temporal":
                tarifa = 9;
                break;
            default:
                throw new Error("Tipo de empleado no válido");
        }

        return this.horas * tarifa;
    }

    calcularSubtotal(): number {
        return this.calcularPagoBase();
    }

    calcularBonificacion(): number {
        if (this.horas >= 180) {
            return this.calcularSubtotal() * 0.15;
        }
        if (this.horas >= 160) {
            return this.calcularSubtotal() * 0.10;
        }
        return 0;
    }

    calcularAporteSeguro(): number {
        const base = this.calcularSubtotal() + this.calcularBonificacion();
        return Number((base * 0.09).toFixed(2));
    }

    calcularNeto(): number {
        return Number((
            this.calcularSubtotal()
            + this.calcularBonificacion()
            - this.calcularAporteSeguro()
            - this.deducciones
        ).toFixed(2));
    }
}

const nominas: NominaEmpleado[] = empleados.map(
    empleado => new NominaEmpleado(
        empleado.cedula,
        empleado.nombre,
        empleado.tipo,
        empleado.horas,
        empleado.deducciones
    )
);

const recibos = nominas.map(nomina => ({
    cedula: nomina.cedula,
    nombre: nomina.nombre,
    pagoBase: nomina.calcularPagoBase(),
    bonificacion: nomina.calcularBonificacion(),
    aporteSeguro: nomina.calcularAporteSeguro(),
    deducciones: nomina.deducciones,
    salarioNeto: nomina.calcularNeto()
}));

console.table(recibos);

for (const recibo of recibos) {
    console.log(`Cédula: ${recibo.cedula}`);
    console.log(`Empleado: ${recibo.nombre}`);
    console.log(`Pago base: $${recibo.pagoBase}`);
    console.log(`Bonificación: $${recibo.bonificacion}`);
    console.log(`Aporte seguro: $${recibo.aporteSeguro}`);
    console.log(`Deducciones: $${recibo.deducciones}`);
    console.log(`Salario neto: $${recibo.salarioNeto}`);
}

const totalNomina = recibos.reduce(
    (acumulador, recibo) => acumulador + recibo.salarioNeto,
    0
);

console.log("Total pagado en nómina: $", Number(totalNomina.toFixed(2)));
