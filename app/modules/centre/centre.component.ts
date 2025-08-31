import { Component } from '@angular/core';
import { RouterModule } from '@angular/router'; // Ajoutez cette importation

@Component({
  selector: 'app-centre',
  standalone: true, // Important pour les composants standalone
  imports: [RouterModule], // Ajoutez RouterModule ici
  templateUrl: './centre.component.html',
  styleUrl: './centre.component.scss'
})
export class CentreComponent {
  // Votre code existant
}
