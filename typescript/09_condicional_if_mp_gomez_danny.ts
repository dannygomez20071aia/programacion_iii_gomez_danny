const puntualidad: number = 95;
const rendimiento: number = 88;
const antiguedad: number = 70;

const puntajeEvaluacion: number = puntualidad + rendimiento + antiguedad;
let clasificacion: "baja" | "media" | "alta" | "critica";

if (puntajeEvaluacion < 100) {
    clasificacion = "baja";
} else if (puntajeEvaluacion < 200) {
    clasificacion = "media";
} else if (puntajeEvaluacion < 300) {
    clasificacion = "alta";
} else {
    clasificacion = "critica";
}

console.log(
    `Puntaje: ${puntajeEvaluacion}, Clasificación: ${clasificacion}`
);

const salarioActual: number = 1200;
const descuentoSeguro: number = 300;
const reservaNomina: number = 200;

const estadoNomina: string =
    salarioActual - descuentoSeguro >= reservaNomina
        ? "Nómina aprobada"
        : "Nómina requiere revisión";

console.log(`Estado de nómina: ${estadoNomina}`);

const evaluacionPendiente: number | null = null;
const evaluacionPredeterminada: number = 75;
const evaluacionFinal: number =
    evaluacionPendiente ?? evaluacionPredeterminada;

console.log(`Evaluación final: ${evaluacionFinal}`);
