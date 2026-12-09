const potenciaOfensiva: number = 80;
const resistenciaBlindaje: number = 60;
const proximidad: number = 70;

const nivelAmenaza: number = potenciaOfensiva + resistenciaBlindaje + proximidad ;

let clasificaion: "baja" | "media" | "alta"| "critica";

if (nivelAmenaza < 100) {
    clasificaion = "baja";
} else if (nivelAmenaza >= 100 && nivelAmenaza < 200) {
    clasificaion = "media";
} else if (nivelAmenaza >= 200 && nivelAmenaza < 300) {
    clasificaion = "alta";
} else {
    clasificaion = "critica";
}

console.log(`El nivel de amenaza es: ${nivelAmenaza}, clasiacion: ${clasificaion}`);

const energia: number = 7000;
const consumoVuelo: number = 3000;
const reservaEnergia: number = 1000;

const estadoVuelo: string = energia - consumoVuelo >= reservaEnergia 
    ? "Vuelo seguro" 
    : "Alerta de Energia";
console.log(`Estado del vuelo: ${estadoVuelo}`);


const produccionSensor: number | null = null;

const produccionEmergencia: number = 1500;

const produccionEstimada: number = produccionSensor ?? produccionEmergencia;
console.log(`Produccion estimada: ${produccionEstimada}`);