import { Injectable } from '@nestjs/common';
import { nuevosclientes } from 'src/datos';
import { clientesmodel } from './clientes.model';

@Injectable()
export class ClientesService {
private nuevosclientes = [...nuevosclientes];
  listar() {
    return this.nuevosclientes;
  }

  obtenerPorId(id: string) {
    return this.nuevosclientes.find(clientes => clientes.id === id);
  }

  eliminar(id: string) {
    const index = this.nuevosclientes.findIndex(clientes => clientes.id === id);
    if (index !== -1) {
      this.nuevosclientes.splice(index, 1);
    }
    return { mensaje: 'cliente eliminado' };
  }

  modificar(id: string, modificarDatos: any) {
    const clientes = this.nuevosclientes.find(clientes => clientes.id === id);
    if (clientes) {
      Object.assign(clientes, modificarDatos);
    }
    return clientes;
  }

  registrarclientes(clientes: clientesmodel) {
    let newcliente = {
      "id": clientes.id,
      "Nombre_y_Apellido": clientes.Nombre_y_Apellido,
      "Numero_Telefono": clientes.Numero_Telefono,
      "Direccion": clientes.Direccion,
      "Email": clientes.Email
    }
    this.nuevosclientes.push(newcliente);
    return newcliente;
  }
   
}