import {Component, OnInit} from '@angular/core';
import {Cita, SlotDisponible} from '../../models/cita';
import {CitaService} from '../../services/cita-service';
import {FormsModule} from '@angular/forms';
import {CommonModule, NgIf} from '@angular/common';
import {MatTableModule} from '@angular/material/table';
import {MatButtonModule} from '@angular/material/button';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatCardModule} from '@angular/material/card';
import {MatIconModule} from '@angular/material/icon';
import {MatToolbarModule} from '@angular/material/toolbar';
import {AuthService} from '../../services/auth';
import {Router} from '@angular/router';
import {Medico} from '../../models/medico';
import {MedicoService} from '../../services/medico-service';
import {MatOption, MatSelect} from '@angular/material/select';

@Component({
  selector: 'app-citas-component',
  imports: [
    CommonModule, FormsModule, MatButtonModule, MatInputModule,
    MatFormFieldModule, MatCardModule, MatIconModule, MatToolbarModule, MatTableModule, MatSelect, MatOption

  ],
  templateUrl: './citas-component.html',
  styleUrl: './citas-component.css',
})
export class CitasComponent implements OnInit{
  citas: Cita[] = [];
  cita: Cita = new Cita();
  editando: boolean = false;
  columnas: string[] = ['idCita', 'idPaciente', 'idMedico', 'fecha', 'horaInicio', 'horaFin', 'estado', 'motivo', 'acciones'];
  slots: SlotDisponible[] = [];
  slotSeleccionado: string = '';
  medicos: Medico[] = [];

  constructor(private citaService: CitaService, private authService: AuthService, private router: Router,  private medicoService: MedicoService

  ) { }

  ngOnInit(): void {
    this.listar();
    this.cargarMedicos();
  }
  cargarMedicos(): void {
    this.medicoService.list().subscribe(data => this.medicos = data);
  }
  listar(): void {
    this.citaService.list().subscribe(data => {
      this.citas = data;
    });
  }

  // Carga los horarios libres cuando hay médico y fecha
  buscarDisponibilidad(): void {
    if (this.cita.idMedico && this.cita.fecha) {
      this.citaService.verDisponibilidad(this.cita.idMedico, this.cita.fecha).subscribe(data => {
        this.slots = data;
        this.slotSeleccionado = '';
      });
    }
  }

  // Al hacer clic en un horario
  seleccionarSlot(slot: SlotDisponible): void {
    this.slotSeleccionado = slot.horaInicio;
    this.cita.horaInicio = slot.horaInicio;
  }

  guardar(): void {
    const accion = this.editando
      ? this.citaService.editar(this.cita.idCita, this.cita)
      : this.citaService.reservar(this.limpiarParaEnviar());

    accion.subscribe({
      next: () => { this.listar(); this.limpiar(); },
      error: (err) => alert('Error: ' + (err.error?.message || 'Revisa la consola'))
    });
  }

  private limpiarParaEnviar(): Cita {
    const copia = { ...this.cita };
    delete copia.idPaciente;
    delete copia.idCita;
    return copia;
  }
  editar(c: Cita): void {
    this.cita = { ...c };
    this.editando = true;
  }

  cancelar(id: number): void {
    this.citaService.cancelar(id).subscribe(() => {
      this.listar();
    });
  }

  eliminar(id: number): void {
    if (confirm('¿Seguro que deseas eliminar esta cita?')) {
      this.citaService.delete(id).subscribe(() => {
        this.listar();
      });
    }
  }

  limpiar(): void {
    this.cita = new Cita();
    this.editando = false;
    this.slots = [];
    this.slotSeleccionado = '';
  }

  cerrarSesion() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
