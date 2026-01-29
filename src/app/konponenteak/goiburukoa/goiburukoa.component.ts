import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-goiburukoa',
  standalone: true,
  imports: [IonicModule],
  templateUrl: './goiburukoa.component.html',
  styleUrls: ['./goiburukoa.component.scss']
})
export class GoiburukoaComponent {
  titulo: string = 'Gioburukoa';
}
