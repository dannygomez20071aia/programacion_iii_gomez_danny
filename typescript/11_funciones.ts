function calcularConsumo(potencia: number, tiempo: number): number {
    return potencia * tiempo;
}

const potenciaMotor: number = 150; // en watts
const tiempoVuelo: number = 2; // en horas

const consumoTotal: number = calcularConsumo(potenciaMotor, tiempoVuelo);
console.log(`El consumo total del motor es: ${consumoTotal} kWh`);

function calcularPotenciaEfectiva(potenciaNominal: number, eficiencia: number, perdidas: number): number {
    return potenciaNominal * eficiencia - perdidas;
}

const potenciaNominal: number = 200; // en watts
const eficiencia: number = 0.85; // 85%
const perdidas: number = 10; // en watts

const potenciaEfectiva: number = calcularPotenciaEfectiva(potenciaNominal, eficiencia, perdidas);
console.log(`La potencia efectiva es: ${potenciaEfectiva} watts`);

function puedeAtacar(energia: number, consumo: number, reserva: number, temperatura: number, incrementoTecnico: number): boolean {
    const energiaDisponible: number = energia - consumo;
    return energiaDisponible >= reserva && temperatura <= 100 + incrementoTecnico;
}
const autorizado: boolean = puedeAtacar(7000, 3000, 1000, 90, 5);
console.log(`¿Puede atacar? ${autorizado ? "Sí" : "No"}`);


function calcularBalance(produccion: number, consumo: number, horas: number):
{
    balancePorHora : number;
    balanceTotal: number;
    superavit : boolean;
    observacion: string;
}{
    const balancePorHora: number = produccion - consumo;
    const balanceTotal: number = balancePorHora * horas;
    const superavit: boolean = balanceTotal > consumo;
    return {balancePorHora, balanceTotal, superavit,
        observacion: superavit ? "produccion excede el consumo" : "consumo excede la produccion"
    };
}

const balance = calcularBalance(1000, 800, 24);
console.log(`Balance por hora: ${balance.balancePorHora}`);
console.log(`Balance total: ${balance.balanceTotal}`);
console.log(`¿Hay superávit? ${balance.superavit ? "Sí" : "No"}`);