console.log("Iniciando procesamiento de nómina...");

try {
    const lectura = '{"empleado":"Ana Torres","salario":1250}';
    const datos: { empleado: string; salario: number } =
        JSON.parse(lectura);

    if (!Number.isFinite(datos.salario) || datos.salario <= 0) {
        throw new Error("El salario no es válido");
    }

    console.log("Datos procesados:", datos);
} catch (error) {
    if (error instanceof Error) {
        console.error("Error al procesar la nómina:", error.message);
    } else {
        console.error("Error desconocido al procesar la nómina");
    }
} finally {
    console.log("Procesamiento de nómina finalizado");
}
