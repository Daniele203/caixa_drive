import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
// import { catchError } from 'rxjs/operators';
import { Estoque } from '../models/estoque.interface';
import { Usuario } from '../models/usuario.interface';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private http = inject(HttpClient);
  getEstoque(): Observable<Estoque[]> {
    return this.http.get<Estoque[]>('estoque.json');
  }
  getUsuarios(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>('usuarios.json');
  }
}
