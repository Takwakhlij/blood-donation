import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-gerer-formulaire',
  templateUrl: './gerer-formulaire.component.html',
  styleUrls: ['./gerer-formulaire.component.scss'],
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    MatTableModule
  ]
})
export class GererFormulaireComponent {

  // Sample data with the new fields
  formulaires = [
    {
      cin: '12345678',
      name: 'Ahmed Ben Salah',
      firstname: 'Ahmed',
      email: 'ahmed@example.com',
      phone: '0123456789',
      gender: 'Homme',
      bloodtype: 'O+',
      dob: '1990-01-01',
      address: '123 Rue de Tunis',
      message: 'Message de test',
      rendezvous: '2025-05-03 10:00',
      statut: 'en attente'
    },
    {
      cin: '87654321',
      name: 'Sami Trabelsi',
      firstname: 'Sami',
      email: 'sami@example.com',
      phone: '0987654321',
      gender: 'Homme',
      bloodtype: 'A-',
      dob: '1985-03-15',
      address: '456 Avenue de Sousse',
      message: 'Autre message',
      rendezvous: '2025-05-02 14:30',
      statut: 'approuvé'
    },
    {
      cin: '11223344',
      name: 'Noura Kefi',
      firstname: 'Noura',
      email: 'noura@example.com',
      phone: '0678901234',
      gender: 'Femme',
      bloodtype: 'B+',
      dob: '1995-07-22',
      address: '789 Boulevard de la Marsa',
      message: 'Nouveau message',
      rendezvous: '2025-05-01 08:45',
      statut: 'rejeté'
    }
  ];

  colonnes: string[] = [
    'cin', 'name', 'firstname', 'email', 'phone', 'gender', 'bloodtype', 'dob', 'address', 'message', 'rendezvous', 'statut'
  ];

  changerStatut(formulaire: any, nouveauStatut: string) {
    formulaire.statut = nouveauStatut;
  }
}
