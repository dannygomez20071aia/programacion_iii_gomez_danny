type Coordenada = [number, number];
const punto: Coordenada = [10, 20];
console.log ("Punto:", punto);  

const otraCoordenada: Coordenada = [30, 40];
console.log ("Otra coordenada:", otraCoordenada);

//Accediendo a elementos de la tupla
console.log("X:", punto[0]);
console.log("Y:", punto[1]);

//Modificando elementos de la tupla
punto[0] = 15;
punto[1] = 25;
console.log("Punto modificado:", punto);

//Lonitud de la tupla
console.log("Longitud de la tupla:", punto.length);

type RGB = [number, number, number];
const color: RGB = [255, 0, 0];
console.log("Color RGB:", color);

//Accediendo a elementos de la tupla
console.log("Rojo:", color[0]);
console.log("Verde:", color[1]);
console.log("Azul:", color[2]);

const a: [string, number] = ["Edad", 30];
console.log("Tupla a:", a);

//Accediendo a elementos de la tupla
console.log("Elemento 0:", a[0]);
console.log("Elemento 1:", a[1]);

//Modificando elementos de la tupla
a[0] = "Altura";
a[1] = 180;
console.log("Tupla a modificada:", a);

const numeroA: number =  10;
const numeroB: number = 20;
const divisioneResultado: [number, number] = numeroB===0 ? [0, "Error: División por cero"] : [numeroA/numeroB,0];
const [resultado, estado] = divisioneResultado;
if (estado === 0) {
    console.log("Resultado de la división:", resultado);
}
console.log("Resultado de la división:", divisioneResultado[0]);
