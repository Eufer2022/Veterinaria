import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { ClientesService } from './clientes.service';
import { clientesmodel } from './clientes.model';

@Controller('clientes')
export class ClientesController {
constructor() {}
  private ClientesService = new ClientesService();

  @Get()
  listar() {
    return this.ClientesService.listar();
  }

  @Get(':id')
  obtenerPorId(@Param('id') id: string) {
    return this.ClientesService.obtenerPorId(id);
  }

  @Post('registrar')
  registrarClientes(@Body() clientes: clientesmodel) {
    return this.ClientesService.registrarclientes(clientes);
  }

  @Delete(':id')
  eliminar(@Param('id') id: string) {
    return this.ClientesService.eliminar(id);
  }

  @Put(':id')
  modificar(@Param('id') id: string, @Body() modificarDatos: any) {
    return this.ClientesService.modificar(id, modificarDatos);
  }

}