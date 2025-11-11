import { Injectable } from '@nestjs/common';
import { turnosIniciales } from '../datos';
import { turnosmodel } from './turnos.model';
import { AnyCaaRecord } from 'node:dns';

@Injectable()
export class TurnosService {
private turnos = [...turnosIniciales];

listar() {
    return this.turnos;
    }
modificar(id: string, modificarDatos: any) {
    const turno = this.turnos.find(turno => turno.clientesId == id);
    if (turno) {
        Object.assign(turno, modificarDatos);
    }
    return turno;
    }
registrarTurno(turno: turnosmodel) {
    let newTurno :any = {
        "clienteId": turno.clientesId,
        "Fecha": turno.Fecha,
        "Tratamiento": turno.Tratamiento,
        }
    this.turnos.push(newTurno);
    return newTurno;
    }
eliminar(id: string) {
    const index = this.turnos.findIndex(turno => turno.clientesId === id);
    if (index !== -1) {
        this.turnos.splice(index, 1);
    }
    return { mensaje: 'Turno eliminado' };
    }
}