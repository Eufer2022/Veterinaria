import { Controller, Delete, Get, Post, Put } from '@nestjs/common';

@Controller('turnos')
export class TurnosController {
    constructor() {}
    @Get()
    listar() {
        return 'Listado de turnos';
    }
    @Post()
    registrarTurno() {
        return 'Registrar un turno';
    }
    @Delete(':id')
    eliminar() {
        return 'Eliminar un turno';
    }
    @Put(':id')
    modificar() {
        return 'Modificar un turno';
    }
}
