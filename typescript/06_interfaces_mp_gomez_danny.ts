interface PerfilEmpleado {
    nombre: string;
    edad: number;
    correo: string;
    activo: boolean;
}

const perfil: PerfilEmpleado = {
    nombre: "Juan Pérez",
    edad: 30,
    correo: "juan@empresa.com",
    activo: true
};

console.log(
    `Perfil: ${perfil.nombre}, ${perfil.edad} años, ${perfil.correo}, Activo: ${perfil.activo}`
);

interface BeneficioLaboral {
    id: number;
    nombre: string;
    monto: number;
    disponible: boolean;
}

const seguroMedico: BeneficioLaboral = {
    id: 1,
    nombre: "Seguro médico",
    monto: 100,
    disponible: true
};

const fondoVacacional: BeneficioLaboral = {
    id: 2,
    nombre: "Fondo vacacional",
    monto: 80,
    disponible: false
};

const beneficios: BeneficioLaboral[] = [seguroMedico, fondoVacacional];

console.log("Lista de beneficios:");
for (const beneficio of beneficios) {
    console.log(
        `- ${beneficio.nombre}, Monto: $${beneficio.monto}, Disponible: ${beneficio.disponible}`
    );
}
