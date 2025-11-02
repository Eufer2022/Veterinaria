import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ClientesService } from './y/clientes/clientes.service';
import { TurnosService } from './turnos/turnos.service';
import { HistorialService } from './medico/historial/historial.service';
import { ClientesMascotasService } from './clientes_mascotas/clientes_mascotas.service';
import { HistorialMedicoService } from './historial_medico/historial_medico.service';
import { ClientesMascotasController } from './clientes_mascotas/clientes_mascotas.controller';
import { HistorialMedicoController } from './historial_medico/historial_medico.controller';
import { TurnosController } from './turnos/turnos.controller';

@Module({
  imports: [],
  controllers: [AppController, ClientesMascotasController, HistorialMedicoController, TurnosController],
  providers: [AppService, ClientesService, TurnosService, HistorialService, ClientesMascotasService, HistorialMedicoService],
})
export class AppModule {}
