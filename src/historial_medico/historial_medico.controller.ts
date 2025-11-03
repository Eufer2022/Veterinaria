import { Body, Controller, Get, Post } from '@nestjs/common';
import { historial_medicomodel } from './historial_medicomodel';
import { HistorialMedicoService } from './historial_medico.service';

@Controller('historial_medico')
export class historial_medicoController {
   constructor(private readonly HistorialMedicoService: HistorialMedicoService) {}

   @Post()
   registrarhistorial_medico(@Body() historial_medico: historial_medicomodel) {
       return this.HistorialMedicoService.registrarhistorial_medico(historial_medico);
   }
   @Get()
   listarhistorial_medico() {
       return this.HistorialMedicoService.listarhistorial_medico();
   }
}


