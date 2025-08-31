import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';  // Importer MatSelectModule
import { MatOptionModule } from '@angular/material/core';  // Importer MatOptionModule

@Component({
  selector: 'app-gerer-stock',
  templateUrl: './gererstock.component.html',
  styleUrls: ['./gererstock.component.scss'],
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatTableModule,
    MatCardModule,
    MatSelectModule,  // Assurez-vous d'importer MatSelectModule
    MatOptionModule   // Assurez-vous d'importer MatOptionModule
  ]
})
export class GererStockComponent {

  stocks = [
    { id: 1, name: 'Sac de Sang', quantity: 100, price: 50, blood_type: 'O+', last_updated: new Date() },
    { id: 2, name: 'Gants', quantity: 500, price: 5, blood_type: 'A+', last_updated: new Date() },
    { id: 3, name: 'Seringues', quantity: 300, price: 2, blood_type: 'B+', last_updated: new Date() }
  ];

  colonnes: string[] = ['id', 'name', 'quantity', 'blood_type', 'last_updated', 'actions'];

  selectedStock = { id: 0, name: '', quantity: 0, price: 0, blood_type: '', last_updated: new Date() };

  // Méthode pour éditer un stock
  editStock(stock: any) {
    this.selectedStock = { ...stock };
  }

  // Méthode pour soumettre le formulaire de mise à jour
  onSubmit() {
    const index = this.stocks.findIndex(s => s.id === this.selectedStock.id);
    if (index !== -1) {
      // Mise à jour du stock
      this.selectedStock.last_updated = new Date();  // Mise à jour de la date de modification
      this.stocks[index] = { ...this.selectedStock };
      alert('Stock mis à jour');
    } else {
      alert('Stock non trouvé');
    }
  }
}
