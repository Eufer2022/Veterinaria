import { Injectable } from '@nestjs/common';
import { historial_medicomodel } from './historial_medicomodel';
import { nuevohistorial_medico } from 'src/datos';

@Injectable()
export class HistorialMedicoService {
    private historial_medico_base = [...nuevohistorial_medico];

    registrarhistorial_medico (historial_medico : historial_medicomodel) {
        let newhistorial_medico = {
            "clientesId": historial_medico.clientesId,
            "diagnostico": historial_medico.diagnostico,
            "vacuna": historial_medico.vacuna,
            "tratamiento": historial_medico.tratamiento,
            "fecha": historial_medico.fecha 
        }
        this.historial_medico_base.push(newhistorial_medico);
    }

listarhistorial_medico(){
        return this.historial_medico_base;
    }
    
}

