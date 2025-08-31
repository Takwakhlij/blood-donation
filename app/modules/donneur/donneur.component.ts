import { Component } from '@angular/core';
import { RouterModule } from '@angular/router'; // Ajoutez cette ligne

@Component({
  selector: 'app-donneur',
  standalone: true,
  imports: [RouterModule], // Ajoutez RouterModule ici
  templateUrl: './donneur.component.html',
  styleUrls: ['./donneur.component.scss'] // Correction: styleUrls au lieu de styleUrl
})
export class DonneurComponent {
  donneurs = [
    { nom: 'Alice Dupont', email: 'alice@example.com' },
    { nom: 'Jean Martin', email: 'jean@example.com' },
    { nom: 'Fatima Lamine', email: 'fatima@example.com' }
  ];

  modifierDonneur(donneur: any): void {
    alert(`Édition du donneur : ${donneur.nom}`);
    // Tu peux ouvrir un formulaire de modification ici
  }

  supprimerDonneur(donneur: any): void {
    if (confirm(`Voulez-vous supprimer ${donneur.nom} ?`)) {
      this.donneurs = this.donneurs.filter(d => d !== donneur);
    }
  }
}