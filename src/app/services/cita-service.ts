import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {environment} from '../../environments/environment';
import {Cita, SlotDisponible} from '../models/cita';

@Injectable({
  providedIn: 'root',
})
export class CitaService {
  private url: string = environment.apiUrl;
  private httpClient: HttpClient = inject(HttpClient);

  list(): Observable<any> {
    return this.httpClient.get<Cita[]>(this.url + '/citas');
  }

  buscarPorId(id: number): Observable<any> {
    return this.httpClient.get<Cita>(this.url + '/citas/' + id);
  }

  reservar(cita: Cita) {
    console.log('Enviando:', cita);
    return this.httpClient.post(this.url + '/citas/reservar', cita);
  }

  editar(id: number, cita: Cita) {
    return this.httpClient.put(this.url + '/citas/' + id, cita);
  }

  cancelar(id: number) {
    return this.httpClient.put(this.url + '/citas/' + id + '/cancelar', {});
  }

  delete(id: number) {
    return this.httpClient.delete(this.url + '/citas/' + id);
  }

  verDisponibilidad(idMedico: number, fecha: string): Observable<any> {
    return this.httpClient.get<SlotDisponible[]>(
      this.url + '/citas/disponibilidad?idMedico=' + idMedico + '&fecha=' + fecha
    );
  }
}
