console.log("Enumeraciones en TypeScript:");
enum Color {
    Rojo = "azul",
    Verde = "el color de tus ojos ",
    Azul = "el de tu pelo"
}

const colorFavorito: Color = Color.Verde;
console.log(`Mi color favorito es: ${colorFavorito}`);

enum Estado {
    Activo = 1,
    Inactivo,
    Pendiente
}

const estadoActual: Estado = Estado.Activo;
console.log(`El estado actual es: ${estadoActual}`);

console.log("Uniones en TypeScript:");
type ID = number | string;

const id1: ID = 123;
console.log(`ID 1: ${id1}`);

const id2: ID = "abc123";
console.log(`ID 2: ${id2}`);

type ResultadoOperacion = "exito" | "error";
const resultado1: ResultadoOperacion = "exito";
console.log(`Resultado 1: ${resultado1}`);

console.log("Uniones de literal types  en TypeScript:");
type Direccion = "Norte" | "Sur" | "Este" | "Oeste";

const direccion1: Direccion = "Norte";
console.log(`Direccion 1: ${direccion1}`);

const direccion2: Direccion = "Este";
console.log(`Direccion 2: ${direccion2}`);  

type Dado = 1 | 2 | 3 | 4 | 5 | 6;
const dado: Dado = 4;
console.log(`El valor del dado es: ${dado}`);
