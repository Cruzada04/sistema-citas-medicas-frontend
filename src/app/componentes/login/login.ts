import {Component, inject} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {MatCardModule} from '@angular/material/card';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatButtonModule} from '@angular/material/button';
import {Router} from '@angular/router';
import {AuthService} from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private authService = inject(AuthService);
  private router = inject(Router);

  credenciales = {
    email: '',
    password: ''
  };

  errorMensaje: string = '';

  onLogin(): void {
    this.errorMensaje = '';
    this.authService.login(this.credenciales).subscribe({
      next: (res) => {
        console.log('Login exitoso:', res);
        this.router.navigate(['/citas']);
      },
      error: (err) => {
        console.error('Error capturado:', err);
        this.errorMensaje = 'Credenciales inválidas. Intenta nuevamente.';
      }
    });
  }
  irARegistro(): void {
    this.router.navigate(['/registro']);
  }


}
