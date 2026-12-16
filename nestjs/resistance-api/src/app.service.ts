import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello Danny Gomez!';
  }
  getHealth(): any {
    return {
      service: 'resistance-api',
      autor: 'Danny Gomez',
      version: '0.0.1',
    };
  }
  getRegistroAlumnos(): any {
    return{
      nombre: 'Danny ',
      apellido: 'Gomez',
      edad: 19,
      carrera: 'Desarrollo de Software',
    }
  }
  getUsuario(id: string): any {
    return {
      id: id,
      nombre: 'Danny',
      apellido: 'Gomez',
      edad: 19,
      carrera: 'Desarrollo de Software',
    };
  }
  getOrdenes(estado: string, pagado: string): any {
    return {
      estado: estado,
      pagado: pagado,
    };
  }
  crearPerfil(datos:any): any {
    return {
      mensaje:"Registro Incluido",
      nombre: datos.nombre,
      apellido: datos.apellido,
      edad: datos.edad,
    }
  }
  modificarPerfil(datos:any, id:string): any {
    return {
      mensaje:"Registro Modificado",
      nombre: datos.nombre,
      apellido: datos.apellido,
      edad: datos.edad,
      id: id,
    };
  }
  modificarEdadPerfil(datos:any, id:string): any {
    return {
      mensaje:"Registro Modificado",
      nombre: datos.nombre,
      apellido: datos.apellido,
      edad: datos.edad,
      id: id,
    };
  }





  getAreaTriangulo(base:number, altura:number):any {
    let num1 = base;
    let num2 = altura;
    if (num1 <= 0 || num2 <= 0) {
      return {
        error: 'Los valores de base y altura deben ser mayores a cero.',
      };
    }
    const area = (base * altura) / 2;
    return {
      base: base,
      altura: altura,
      area: area,
    };
  }
}
