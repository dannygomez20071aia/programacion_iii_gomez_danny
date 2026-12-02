const lecturasRadar: number []=[450,1,7888,0,1200,1500,2000,-50,650];

let objetivosValidos: number = 0;
let objetivosEnAlcance: number = 0;
let lecturasInvalidas: number = 0;

for (const distancia of lecturasRadar) {
    if (distancia < 0) {
        lecturasInvalidas++;
        console.log(`Lectura invalida: ${distancia}`);
    } else if (distancia <= 1000) {
        objetivosEnAlcance++;
        console.log(`Objetivo en alcance: ${distancia}`);
    } else {
        objetivosValidos++;
        console.log(`Objetivo valido: ${distancia}`);
    }
}

console.log(`total de objetivos validos: ${objetivosValidos}`);
console.log(`total de objetivos en alcance: ${objetivosEnAlcance}`);
console.log(`total de lecturas invalidas: ${lecturasInvalidas}`);