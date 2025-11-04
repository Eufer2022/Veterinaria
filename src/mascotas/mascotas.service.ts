import { Injectable } from '@nestjs/common';
import { mascotasIniciales } from '../datos';
import { mascotasmodel } from './mascotas.model';

@Injectable()
export class MascotasService {
  private mascotas = [...mascotasIniciales];

  listar() {
    return this.mascotas;
  }

  obtenerPorId(id: string) {
    return this.mascotas.find(mascota => mascota.id == id);
  }
  eliminar(id: string) {
    const index = this.mascotas.findIndex(mascota => mascota.id === id);
    if (index !== -1) {
      this.mascotas.splice(index, 1);
    }
    return { mensaje: 'Mascota eliminada' };
  }
  modificar(id: string, modificarDatos: any) {
    const mascota = this.mascotas.find(mascota => mascota.id == id);
    if (mascota) {
      Object.assign(mascota, modificarDatos);
    }
    return mascota;
  }
  registrarMascota(mascota: mascotasmodel) {
    let newMascota = {
      "id": mascota.id,
    "Nombre": mascota.Nombre,
    "Raza": mascota.Raza,
    "Edad": mascota.Edad,
    "Peso": mascota.Peso,       
    "Diagnostico": mascota.Diagnostico,
    "Vacunas": mascota.Vacunas,
    "Tratamiento": mascota.Tratamiento,
    "Turno": mascota.Turno,
    }
    this.mascotas.push(newMascota);
    return newMascota;
  }
}
  
