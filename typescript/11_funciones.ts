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

let energiaMazinger: number= 7000; 
let energiaInstituto: number= 5000;
let capacidadMaxima: number= 10000;
const reservaInstituto: number= 1000;

function recargaMazinger (cantidadSolicitada: number): void{
    if(!Number.isInteger(cantidadSolicitada) || cantidadSolicitada <= 0){
        console.log("Cantidad solicitada inválida. Debe ser un número entero positivo.");
        return;
    }else{
        const espacioDisponible: number = capacidadMaxima - energiaMazinger;
        if(cantidadSolicitada > espacioDisponible){
            console.log(`no se puede recargar. solo hay espacio para ${espacioDisponible} unidades de energía.`);
        }else if(energiaInstituto - cantidadSolicitada < reservaInstituto){
            console.log(`no se puede recargar. el instituto debe mantener una reserva de ${reservaInstituto} unidades de energía.`);
        }else{
            energiaMazinger += cantidadSolicitada;
            energiaInstituto -= cantidadSolicitada;
            console.log(`Recarga exitosa. Energía de Mazinger: ${energiaMazinger}, Energía del Instituto: ${energiaInstituto}`);
        }
        console.log(`energia de mazinger: ${energiaMazinger}kWh`);
        console.log(`energia del instituto: ${energiaInstituto}kWh`);
    }
}

recargaMazinger(2000); // Ejemplo de recarga
recargaMazinger(4000); // Intento de recarga que excede la capacidad

console.table({ energiaMazinger, energiaInstituto });

function calcularPotencia(potenciaBase: number, eficiencia: number, aplificador?: number): number {
    let potenciaFinal: number = potenciaBase * eficiencia;
    if (aplificador) {
        potenciaFinal *= aplificador;
    }
    return potenciaFinal;
}

const potenciaBase: number = 200;
const eficiencial: number = 0.85;
const portenciaConAmplificador: number = calcularPotencia(potenciaBase, eficiencial, 1.2);
console.log(`Potencia con amplificador: ${portenciaConAmplificador} watts`);
const potenciaSinAmplificador: number = calcularPotencia(potenciaBase, eficiencial,);   
console.log(`Potencia sin amplificador: ${potenciaSinAmplificador} watts`);

function calcularVuelo(
    energia: 
)