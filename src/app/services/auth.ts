import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private urlRegistro = 'http://localhost:8080/api/registro';
  private url = 'http://localhost:8080/api/authenticate';

  login(credenciales: any): Observable<any> {
    return this.http.post<any>(this.url, credenciales).pipe(
      tap(response => {
        console.log('Respuesta recibida:', response); // Para confirmar
        // CAMBIA 'token' POR 'jwt'
        if (response && response.jwt) {
          sessionStorage.setItem('token', response.jwt);
        } else {
          console.error('No se encontró el campo "jwt" en la respuesta');
        }
      })
    );
  }
  registrar(datos: any): Observable<any> {
    return this.http.post(this.urlRegistro, datos, { responseType: 'text' });
  }
  // Método auxiliar para el Guard
  isLoggedIn(): boolean {
    return !!sessionStorage.getItem('token');
  }

  logout(): void {
    sessionStorage.removeItem('token');
  }
}
