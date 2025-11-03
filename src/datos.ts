import e from 'express';
import { clientesmodel } from './clientes/clientes.model';
import { mascotasmodel } from './mascotas/mascotas.model';
import { turnosmodel } from './Turnos/turnos.model';

// Datos de Clientes
export const nuevosclientes: clientesmodel[] = [
    { id: '1', Nombre_y_Apellido: 'Eugenia Ferreira', Numero_Telefono: 12345678, Direccion: 'Montevideo 1549', Email: 'euge@gmail.com'},
    { id: '2', Nombre_y_Apellido: 'Mercedes Piñeiro', Numero_Telefono: 12345679, Direccion: 'Montevideo 1150', Email: 'mechi@gmail.com' },
    { id: '3', Nombre_y_Apellido: 'Florencia Ferreira', Numero_Telefono: 123456780, Direccion: 'Montevideo 1540', Email: 'flor@gmail.com' },
    { id: '4', Nombre_y_Apellido: 'Lautaro Ferreira', Numero_Telefono: 123456781, Direccion: 'Montevideo 1550', Email: 'lau@gmail.com'},
    { id: '5', Nombre_y_Apellido: 'Manuel Garcia', Numero_Telefono: 123456782, Direccion: 'Montevideo 1560', Email: 'manu@gmail.com' },
    { id: '6', Nombre_y_Apellido: 'Agustina Perez', Numero_Telefono: 123456783, Direccion: 'Montevideo 120', Email: 'agus@gmail.com' },
];

// Datos de Mascotas
export const mascotasIniciales: mascotasmodel[] = [
    { id: '1', Nombre: 'Pitufina', Raza: 'Dushand', Edad: 2, Peso: 4, Diagnostico: 'Neumonia', Vacunas: ['Antibiotico'], Tratamiento: 'medicamentos', Turno: [] },
    { id: '2', Nombre: 'Paco', Raza: 'Coli', Edad:8 , Peso: 40 , Diagnostico: 'Quebradura', Vacunas: ['Ninguna'], Tratamiento: 'Reposo', Turno: [] },
    { id: '3', Nombre: 'Berta', Raza: 'Dogo', Edad: 0, Peso:50, Diagnostico: 'Parto', Vacunas: ['Antibioticos'], Tratamiento: 'Reposo', Turno: [] },
    { id: '4', Nombre: 'Jack', Raza: 'PP', Edad: 3, Peso: 20, Diagnostico: 'Parásitos', Vacunas: ['Desparasitante'], Tratamiento: 'Medicamento', Turno: [] },
    { id: '5', Nombre: 'Sam', Raza: 'PP', Edad: 5 , Peso: 10, Diagnostico: 'Chequeo general', Vacunas: ['Rabia'], Tratamiento: 'Ninguno', Turno: [] },
    { id: '6', Nombre: 'Pancha', Raza: 'PP', Edad:10 , Peso: 5, Diagnostico: 'Vacuna pendiente', Vacunas: ['AntiGripal'], Tratamiento: 'Vacunación', Turno: [] },
];

// Datos de Turnos
export const turnosIniciales: turnosmodel[] = [
    { clientesId: '1', Fecha: new Date('2025-11-01T10:00:00'), Tratamiento: ['Neumonia'] },
    { clientesId: '2', Fecha: new Date('2025-10-10T18:00:00'), Tratamiento: ['Reposo'] },
    { clientesId: '3', Fecha: new Date('2025-10-03T09:00:00'), Tratamiento: ['Control'] },
    { clientesId: '4', Fecha: new Date('2025-10-04T14:00:00'), Tratamiento: ['Control antiparásitos'] },
    { clientesId: '5', Fecha: new Date('2025-09-05T09:30:00'), Tratamiento: ['Chequeo general'] },
    { clientesId: '6', Fecha: new Date('2025-09-06T07:00:00'), Tratamiento: ['Vacunación'] },
    
];

// Datos de Historial Medico (Vacunacion, tratamientos y diagnosticos)
export const nuevohistorial_medico = [
    { clientesId: 'a1', diagnostico: 'Gripe leve', vacuna: 'Gripe', tratamiento: 'Reposo', fecha: new Date('2025-10-20') },
    { clientesId: 'a2', diagnostico: 'Vacunado', vacuna: 'Rabia', tratamiento: 'Ninguno', fecha: new Date('2025-09-15') },
    { clientesId: 'a3', diagnostico: 'Esguince', vacuna: 'Tétanos', tratamiento: 'Reposo', fecha: new Date('2025-08-10') },
    { clientesId: 'a4', diagnostico: 'Parásitos', vacuna: 'Desparasitante', tratamiento: 'Medicamento', fecha: new Date('2025-07-05') },
    { clientesId: 'a5', diagnostico: 'Chequeo general', vacuna: 'Rabia', tratamiento: 'Ninguno', fecha: new Date('2025-06-01') },
    { clientesId: 'a6', diagnostico: 'Vacuna pendiente', vacuna: 'Gripe', tratamiento: 'Vacunación', fecha: new Date('2025-05-20') },
   
];