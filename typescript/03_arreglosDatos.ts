const numeros:number[]=[1,2,3,4,5];
console.log(`Arreglo de numeros: ${numeros}`);

const nombres:Array<string>=["Juan","Maria","Pedro"];
console.log(`Arreglo de nombres: ${nombres}`);

const booleanos:boolean[]=[true,false,true];
console.log(`Arreglo de booleanos: ${booleanos}`);

// Accediendo a elementos del arreglo
console.log(`Primer numero: ${numeros[0]}`);
console.log(`Segundo nombre: ${nombres[1]}`);
console.log(`Tercer booleano: ${booleanos[2]}`);

// Modificando elementos del arreglo
numeros[0]=10;
console.log(`Arreglo de numeros modificado: ${numeros}`);

nombres[1]="Ana";
console.log(`Arreglo de nombres modificado: ${nombres}`);

booleanos[2]=false;
console.log(`Arreglo de booleanos modificado: ${booleanos}`);

//Incluyendo elementos en el arreglo
numeros.push(6);
console.log(`Arreglo de numeros con elemento agregado: ${numeros}`);

nombres.push("Luis");
console.log(`Arreglo de nombres con elemento agregado: ${nombres}`);

//eliminando elementos del arreglo
numeros.pop();
console.log(`Arreglo de numeros con elemento eliminado: ${numeros}`);

// Longitud del arreglo

console.log("Longitud del arreglo de numeros: "+ numeros.length);
console.log("Longitud del arreglo de nombres: "+ nombres.length);
console.log("Longitud del arreglo de booleanos: "+ booleanos.length);

type producto={
    nombre:string;
    precio:number;
    disponible:boolean;
}
const catalogo:producto[]=[
    {nombre:"Producto 1", precio:10.99, disponible:true},
    {nombre:"Producto 2", precio:39.99, disponible:false},
    {nombre:"Producto 3", precio:59.99, disponible:true}
];
console.log("Catalogo de productos:", catalogo);

//Accediendo a propiedades de los objetos en el arreglo
console.log(`Nombre del primer producto: ${catalogo[0].nombre}`);
console.log(`Precio del segundo producto: ${catalogo[1].precio}`);
console.log( `Disponibilidad del tercer producto: ${catalogo[2].disponible}`);

//Filtrando productos disponibles
const productosDisponibles= catalogo.filter(producto=>producto.disponible);
console.log("Productos disponibles:", productosDisponibles);

//Mapeando los nombres de los productos
const nombresProductos: string[] = catalogo.map(producto=>producto.nombre);
console.log("Nombres de los productos:", nombresProductos);