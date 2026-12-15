console.log("Enumeraciones en Recursos Humanos:");

enum EstadoEmpleado {
    Activo = "ACTIVO",
    Inactivo = "INACTIVO",
    Suspendido = "SUSPENDIDO"
}

const estadoActual: EstadoEmpleado = EstadoEmpleado.Activo;
console.log(`Estado del empleado: ${estadoActual}`);

enum NivelJerarquico {
    Operativo = 1,
    Coordinador,
    Gerente,
    Director
}

const nivel: NivelJerarquico = NivelJerarquico.Coordinador;
console.log(`Nivel jerárquico: ${nivel}`);

type Identificacion = number | string;
const cedulaNumero: Identificacion = 1001234567;
const cedulaTexto: Identificacion = "P-123456";

console.log(`Cédula numérica: ${cedulaNumero}`);
console.log(`Cédula textual: ${cedulaTexto}`);

type ResultadoProceso = "exito" | "error";
const resultadoContratacion: ResultadoProceso = "exito";
console.log(`Resultado de contratación: ${resultadoContratacion}`);

type Departamento = "Finanzas" | "Ventas" | "Recursos Humanos";
const departamentoAsignado: Departamento = "Recursos Humanos";
console.log(`Departamento asignado: ${departamentoAsignado}`);
