type perfil={
    nombre:string;
    edad:number;
    correo:string;
    activo:boolean;
}

const perfil:perfil={
    nombre:"Juan",
    edad:30,
    correo:"danny@gmail.com",
    activo:true
};
console.log(`Perfil 1: ${perfil.nombre}, ${perfil.edad} años , ${perfil.correo}, ${perfil.activo}`);

interface producto{
    nombre:string;
    precio:number;
    disponible:boolean;
}

const producto1:producto={
    id:1,
    nombre:"monitor",
    precio:10.99,
    disponible:true
};
console.log(`Producto 1: ${producto1.nombre}, Precio: ${producto1.precio}, Disponible: ${producto1.disponible}`);

const producto2:producto={
    id:2,
    nombre:"teclado",
    precio:39.99,
    disponible:false
};
console.log(`Producto 2: ${producto2.nombre}, Precio: ${producto2.precio}, Disponible: ${producto2.disponible}`);

const productos: array<producto> = [producto1, producto2];
console.log("Lista de productos:");
productos.forEach((producto) => {
    console.log(`-${producto.nombre}, Precio: ${producto.precio}, Disponible: ${producto.disponible}`);
});