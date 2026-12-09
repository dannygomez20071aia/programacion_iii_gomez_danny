const servicios = [
    {
        placa: "PBA-1234",
        marca: "Toyota",
        tipo: "mantenimiento",
        horas: 3,
        repuestos: 80
    },
    {
        placa: "PBC-5678",
        marca: "Chevrolet",
        tipo: "reparacion",
        horas: 5,
        repuestos: 250
    },
    {
        placa: "PBD-9012",
        marca: "Kia",
        tipo: "mantenimiento",
        horas: 2,
        repuestos: 45
    },
    {
        placa: "PBE-3456",
        marca: "Hyundai",
        tipo: "reparacion",
        horas: 8,
        repuestos: 400
    },
    {
        placa: "PBF-7890",
        marca: "Mazda",
        tipo: "diagnostico",
        horas: 2,
        repuestos: 0
    }
];

class ServicioMecanico {
    public placa: string;
    public marca: string;
    public tipo: string;
    public horas: number;
    public repuestos: number;

    constructor(
        placa: string,
        marca: string,
        tipo: string,
        horas: number,
        repuestos: number
    ) {
        this.placa = placa;
        this.marca = marca;
        this.tipo = tipo;
        this.horas = horas;
        this.repuestos = repuestos;
    }
    calcularManoObra(): number {
        let tarifa: number = 0;
        switch (this.tipo) {
            case "mantenimiento":
                tarifa = 20;
                break;
            case "reparacion":
                tarifa = 35;
                break;
            case "diagnostico":
                tarifa = 15;
                break;
            default:
                throw new Error("Tipo de servicio no válido");
        }
        return this.horas * tarifa;
    }
    calcularSubtotal(): number {
        return this.calcularManoObra() + this.repuestos;
    }

    calcularDescuento(): number {
        const Subtotal = this.calcularSubtotal();
        if(Subtotal >= 500){
            return Subtotal * 0.15;
        }else if(Subtotal >= 200){
            return Subtotal * 0.1;
        }else {
            return 0;
        }
    }

    clacularIVA(): number {
        const baseImobile = this.calcularSubtotal() - this.calcularDescuento();
        return baseImobile * 0.15;
    }
    calcularTotal(): number {
        return this.calcularSubtotal() - this.calcularDescuento() + this.clacularIVA();
    }
}
const ordenes: ServicioMecanico[] = servicios.map(
    servicio => new ServicioMecanico(
        servicio.placa,
        servicio.marca,
        servicio.tipo,
        servicio.horas,
        servicio.repuestos
    )
);

const facturas = ordenes.map(orden =>({
    placa: orden.placa,
    marca: orden.marca,
    repuestos: orden.repuestos,
    manoObra: orden.calcularManoObra(),
    subtotal: orden.calcularSubtotal(),
    descuento: orden.calcularDescuento(),
    iva: orden.clacularIVA(),
    total: orden.calcularTotal()
}));

console.table(facturas);

let contador:number = 1;
for (let factura of facturas) {
    console.log(`Placa: ${factura.placa}`);
    console.log(`Marca: ${factura.marca}`);
    console.log(`Repuestos: $${factura.repuestos}`);
    console.log(`Mano de obra: $${factura.manoObra}`);
    console.log(`Subtotal: $${factura.subtotal}`);
    console.log(`Descuento: $${factura.descuento}`);
    console.log(`IVA: $${factura.iva}`);
    console.log(`Total a pagar: $${factura.total}`);
    contador++;
}
const totalFacturas = facturas.reduce((acumulador, factura) => acumulador + factura.total, 0);
console.log("total de todas las facturas: $", totalFacturas);
