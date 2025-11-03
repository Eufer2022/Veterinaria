import { Injectable } from '@nestjs/common';
import { historial_medicomodel } from './historial_medicomodel';
import { nuevohistorial_medico } from 'src/datos';

@Injectable()
export class HistorialMedicoService {
    registrarhistorial_medico(historial_medico :historial_medicomodel){
        let newhistorial_medico = {
            "clientesId": historial_medico.clienteId,
            "Diagnostico": historial_medico.Diagnostico,
            "Vacuna": historial_medico.Vacuna,
            "tratamiento": historial_medico.Tratamiento,
            "fecha": historial_medico.Fecha
        };
        return newhistorial_medico;
    }
    listarhistorial_medico(){
        return nuevohistorial_medico;
    }
    
}

