import { Component, OnInit } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { CommonModule, NgIf, NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { DonneurService } from './gestion-donneurs.service';

@Component({
  selector: 'app-gestion-donneurs',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    NgIf,
    NgFor,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatTableModule,
    MatButtonModule
  ],
  templateUrl: './gestion-donneurs.component.html',
  styleUrls: ['./gestion-donneurs.component.scss']
})
export class GestionDonneursComponent implements OnInit {
  searchTerm = '';
  formVisible = false;
  isEditMode = false;
  indexEnCours = -1;
  selectedId: number | null = null;

  formData: any = {
    nom: '',
    email: '',
    password: '',
    bloodType: '',
    birthDate: '',
    gender: '',
    address: ''
  };

  donneurs: any[] = [];
  donneursFiltres: any[] = [];

  colonnes: string[] = [
    'nom',
    'email',
    'password',
    'bloodType',
    'birthDate',
    'gender',
    'address',
    'actions'
  ];

  constructor(private router: Router, private donneurService: DonneurService) {}

  ngOnInit(): void {
    this.chargerDonneurs();
  }

  chargerDonneurs(): void {
    this.donneurService.getDonneurs().subscribe(data => {
      this.donneurs = data;
      this.donneursFiltres = [...this.donneurs];
    });
  }

  filtrerDonneurs(): void {
    const terme = this.searchTerm.toLowerCase();
    this.donneursFiltres = this.donneurs.filter(d =>
      d.nom.toLowerCase().includes(terme) ||
      d.email.toLowerCase().includes(terme)
    );
  }

  ouvrirFormulaire(): void {
    this.resetFormulaire();
    this.formVisible = true;
    this.isEditMode = false;
  }

  soumettreFormulaire(): void {
    if (this.isEditMode && this.selectedId != null) {
      this.donneurService.updateDonneur(String(this.selectedId), this.formData).subscribe(() => {
        this.chargerDonneurs();
        this.resetFormulaire();
        this.formVisible = false;
      });
    } else {
      this.donneurService.addDonneur(this.formData).subscribe(() => {
        this.chargerDonneurs();
        this.resetFormulaire();
        this.formVisible = false;
      });
    }
  }

  modifierDonneur(donneur: any): void {
    this.formData = { ...donneur };
    this.selectedId = donneur.id;
    this.isEditMode = true;
    this.formVisible = true;
  }

  supprimerDonneur(donneur: any): void {
    if (confirm(`Supprimer ${donneur.nom} ?`)) {
      this.donneurService.deleteDonneur(donneur.id).subscribe(() => {
        this.chargerDonneurs();
      });
    }
  }

  resetFormulaire(): void {
    this.formData = {
      nom: '',
      email: '',
      password: '',
      bloodType: '',
      birthDate: '',
      gender: '',
      address: ''
    };
    this.selectedId = null;
    this.indexEnCours = -1;
    this.isEditMode = false;
  }
}
