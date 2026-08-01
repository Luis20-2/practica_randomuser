import { Component, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent implements OnInit {
  persona = signal<any | null>(null);
  cargando = signal(true);
  errorMensaje = signal('');

  ngOnInit() {
    this.cargarUsuario();
  }

  cargarUsuario() {
    this.cargando.set(true);
    this.errorMensaje.set('');
    this.persona.set(null);

    fetch('https://randomuser.me/api/')
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        return response.json();
      })
      .then((data: any) => {
        const resultados = Array.isArray(data?.results) ? data.results : [];
        const persona = resultados[0] ?? null;
        this.persona.set(persona);
        this.errorMensaje.set(persona ? '' : 'No se pudo cargar el usuario.');
      })
      .catch(() => {
        this.errorMensaje.set('No se pudo conectar con la API.');
      })
      .finally(() => {
        this.cargando.set(false);
      });
  }
}
