import { Component, OnInit } from '@angular/core';
import { IonicModule, AlertController, IonButton, IonList, IonItem, IonThumbnail, IonBadge } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { CuestionarioService } from '../servicios/cuestionario.service';
import { IPregunta } from '../interfaces/interfaces';
import { GoiburukoaComponent } from '../konponenteak/goiburukoa/goiburukoa.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [IonicModule, CommonModule, GoiburukoaComponent],
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss']
})
export class HomePage implements OnInit {

  preguntas: IPregunta[] = [];

  constructor(private cuestionarioService: CuestionarioService) {}

  ngOnInit() {
    this.cuestionarioService.getPreguntas().subscribe(datos => {
      this.preguntas = datos;
      this.cuestionarioService['preguntas'] = this.preguntas;
    });
  }

  responder(p: IPregunta) {
    this.cuestionarioService.responder(p);
  }

  guardarCuestionario() {
    this.cuestionarioService.guardarCuestionario();
  }

}
