export class Cita {
  idCita: number;
  idPaciente: number;
  idMedico: number;
  nombrePaciente: string;
  nombreMedico: string;
  fecha: string;
  horaInicio: string;
  horaFin: string;
  estado: string;
  motivo: string;
}

export class SlotDisponible {
  horaInicio: string;
  horaFin: string;
}
