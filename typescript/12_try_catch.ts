console.log(`iniciando sistema fotonico...`);
try{
    const lectura = '{"Energia":}';
    const datos = JSON.parse(lectura);
    console.log('lectura de datos:', datos);
}catch(error){
    console.error('Error al procesar la lectura de datos:', error);
}finally{
    console.log(`sistema fotonico finalizado`);
}
console.log(`sistema fotonico finalizado`);
