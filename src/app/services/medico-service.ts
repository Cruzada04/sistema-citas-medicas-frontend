import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Medico } from '../models/medico';

@Injectable({ providedIn: 'root' })
export class MedicoService {
  private http = inject(HttpClient);
  private url = 'http://localhost:8080/api/medicos';

  list(): Observable<Medico[]> {
    return this.http.get<Medico[]>(this.url);
  }
}
