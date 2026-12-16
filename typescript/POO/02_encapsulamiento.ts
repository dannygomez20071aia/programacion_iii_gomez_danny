class MaquinaGuera {
    private energia: number;
    private capacidadMaxima: number;
    constructor(energia: number, capacidadMaxima: number) {
        if(!Number.isFinite(capacidadMaxima) ||
        capacidadMaxima <= 0 ||
        !Number.isFinite(energia) ||
        energia > capacidadMaxima){
    throw new Error("COnfiguracion energetica invalida");
    }
    this.capacidadMaxima= capacidadMaxima;
    this.energia= energia;
    }
    obtenerEnergia(): number{
        return this.energia;
    }
    recargarEnergia(cantidad: number): void{
        if(cantidad > this.energia){
            throw new Error("Capacidad maxima superada");
        }
        this.energia += cantidad;
    }
}

const mazinger = new MaquinaGuera(10000,15000);
try{
    mazinger.recargarEnergia(3000);
    mazinger.recargarEnergia(4000);
    console.log(mazinger.obtenerEnergia());
}catch (error){
    if (error instanceof Error){
        console.log(error.message);
    }
}