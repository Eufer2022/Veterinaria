import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TurnosService } from './Turnos/turnos.service';
import { HistorialMedicoService } from './historial_medico/historial_medico.service';
import { historial_medicoController } from './historial_medico/historial_medico.controller';
import { TurnosController } from './Turnos/turnos.controller';
import { MascotasService } from './mascotas/mascotas.service';
import { MascotasController } from './mascotas/mascotas.controller';
import { ClientesService } from './clientes/clientes.service';
import { ClientesController } from './clientes/clientes.controller';

@Module({
  imports: [],
  controllers: [AppController, historial_medicoController, TurnosController, MascotasController, ClientesController],
  providers: [AppService, TurnosService, HistorialMedicoService, MascotasService, ClientesService],
})
export class AppModule {}
