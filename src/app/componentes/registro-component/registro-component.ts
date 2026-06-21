import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { Registro } from '../../models/registro';

@Component({
  selector: 'app-registro-component',
  imports: [CommonModule, FormsModule, MatCardModule, MatInputModule, MatFormFieldModule, MatButtonModule],
  templateUrl: './registro-component.html',
  styleUrl: './registro-component.css',
})
export class RegistroComponent {

  registro: Registro = new Registro();

  constructor(private authService: AuthService, private router: Router) { }

  registrar(): void {
    this.authService.registrar(this.registro).subscribe({
      next: () => {
        alert('¡Registro exitoso! Ahora puedes iniciar sesión.');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        alert('Error al registrar: ' + (err.error || 'Revisa los datos'));
      }
    });
  }

  irALogin(): void {
    this.router.navigate(['/login']);
  }
}
