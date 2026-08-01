import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class RandomuserService {
  constructor(private http: HttpClient) {}

  obtenerUsuarioAleatorio() {
    return this.http.get('https://randomuser.me/api/');
  }
}
