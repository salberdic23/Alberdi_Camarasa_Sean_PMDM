import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AlertController } from '@ionic/angular';
import { IPregunta } from './../interfaces/interfaces';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class CuestionarioService {

  public preguntas: IPregunta[] = [];

  constructor(private http: HttpClient, private alertCtrl: AlertController) {}

  // Carga preguntas del JSON y añade campos extra
  getPreguntas(): Observable<IPregunta[]> {
    return this.http.get<IPregunta[]>('assets/datos/datos.json').pipe(
      map(datos => datos.map(p => ({
        ...p,
        estado: 0,
        respuestasIncorrectas: [],
        intentos: 0,
        acierto: false,
        respuestaUsuario: '',
        fallos: 0
      })))
    );
  }

  // Abrir modal para responder, solo guarda la respuestaUsuario
  async responder(pregunta: IPregunta) {
    const alert = await this.alertCtrl.create({
      header: '¿De qué marca es este logotipo?',
      inputs: [
        {
          name: 'respuesta',
          type: 'text',
          placeholder: 'Escribe tu respuesta',
          value: pregunta.respuestaUsuario || ''
        }
      ],
      buttons: [
        {
          text: 'ENVIAR',
          handler: (data) => {
            pregunta.respuestaUsuario = data.respuesta?.trim() || '';
            return true; // cierra el modal automáticamente
          }
        }
      ]
    });
    await alert.present();
  }

  // Guardar todas las respuestas, actualizar badges, contar fallos
  guardarCuestionario() {
    for (const pregunta of this.preguntas) {

      // Si ya acertó antes, no hacemos nada
      if (pregunta.acierto) continue;

      // Solo procesamos si hay respuesta escrita
      if (!pregunta.respuestaUsuario) continue;

      pregunta.intentos++;

      if (pregunta.respuestaUsuario.toLowerCase() === pregunta.respuesta.toLowerCase()) {
        pregunta.estado = 1;
        pregunta.acierto = true; // respuesta correcta
      } else {
        pregunta.estado--;
        pregunta.acierto = false;
        pregunta.fallos++; // aumentar contador de fallos
        pregunta.respuestasIncorrectas.push(pregunta.respuestaUsuario);
      }

      // Borrar la respuestaUsuario para que no se muestre en el input
      pregunta.respuestaUsuario = '';
    }

    // NO mostrar alert de resultados
  }
}
