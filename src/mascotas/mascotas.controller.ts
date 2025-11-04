import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { MascotasService } from './mascotas.service';           
import { mascotasmodel } from './mascotas.model';

@Controller('mascotas')
export class MascotasController {
private mascotasService = new MascotasService();

  @Get()
  listar() {
    return this.mascotasService.listar();
  }

  @Get(':id')
  obtenerPorId(@Param('id') id: string) {
    return this.mascotasService.obtenerPorId(id);
  }

  @Post('registrar')
  registrarMascotas(@Body() mascotas: mascotasmodel) {
    return this.mascotasService.registrarMascota(mascotas);
  }

  @Delete(':id')
  eliminar(@Param('id') id: string) {
    return this.mascotasService.eliminar(id);
  }

  @Put(':id')
  modificar(@Param('id') id: string, @Body() modificarDatos: any) {
    return this.mascotasService.modificar(id, modificarDatos);
  }

}    

