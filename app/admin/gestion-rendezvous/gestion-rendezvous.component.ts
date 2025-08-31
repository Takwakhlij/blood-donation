import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-gestion-rendezvous',
  templateUrl: './gestion-rendezvous.component.html',
  styleUrls: ['./gestion-rendezvous.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    MatTableModule,
    MatSelectModule
  ]
})
export class GererRendezvousComponent {
  rendezvous: any[] = [];
  rendezvousFiltres: any[] = [];
  searchTerm: string = '';

  formVisible = false;
  isEditMode = false;
  formData: any = {};

  colonnes: string[] = ['nom', 'date', 'heure', 'centre', 'statut', 'actions'];

  aCliqueConsulter: boolean = false; // 👈 utilisé pour afficher le message conditionnellement

  ngOnInit() {
    this.rendezvousFiltres = [...this.rendezvous];
  }

  ouvrirFormulaire() {
    this.formData = { statut: 'en attente' };
    this.isEditMode = false;
    this.formVisible = true;
  }

  soumettreFormulaire() {
    if (this.isEditMode) {
      const index = this.rendezvous.findIndex(r => r === this.formData._original);
      if (index !== -1) {
        this.rendezvous[index] = { ...this.formData };
      }
    } else {
      this.rendezvous.push({ ...this.formData });
    }
    this.formVisible = false;
    this.filtrerRendezvous();
  }

  modifierRendezvous(r: any) {
    this.formData = { ...r, _original: r };
    this.isEditMode = true;
    this.formVisible = true;
  }

  supprimerRendezvous(r: any) {
    this.rendezvous = this.rendezvous.filter(e => e !== r);
    this.filtrerRendezvous();
  }

  changerStatut(r: any, nouveauStatut: string) {
    r.statut = nouveauStatut;
  }

  filtrerRendezvous() {
    const term = this.searchTerm.toLowerCase();
    this.rendezvousFiltres = this.rendezvous.filter(r =>
      r.nom?.toLowerCase().includes(term) ||
      r.date?.toLowerCase().includes(term) ||
      r.heure?.toLowerCase().includes(term) ||
      r.centre?.toLowerCase().includes(term) ||
      r.statut?.toLowerCase().includes(term)
    );
  }

  consulterTousLesRendezvous() {
    this.aCliqueConsulter = true;
    this.searchTerm = '';
    this.formVisible = false;
    this.filtrerRendezvous();
  }

  consulterRendezvous(r: any) {
    console.log('Consulter rendez-vous:', r);
  }
}
