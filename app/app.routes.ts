import { Routes } from '@angular/router';
import { HomeComponent } from './modules/home/home.component';
import { FormComponent } from './modules/form/form.component';
import { LoginComponent } from './modules/auth/login/login.component';
import { FaqComponent } from './shared/faq/faq.component';
import { AboutComponent } from './modules/about/about.component';
import { DonneurComponent } from './modules/donneur/donneur.component';
import { CentreComponent } from './modules/centre/centre.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { GestionDonneursComponent } from './admin/gestion-donneurs/gestion-donneurs.component';
import { GererRendezvousComponent } from './admin/gestion-rendezvous/gestion-rendezvous.component';
import { GererFormulaireComponent } from './admin/gerer-formulaire/gerer-formulaire.component'; // Import direct
import { GererStockComponent } from './admin/gererstock/gererstock.component';
import { NoteadminComponent } from './admin/noteadmin/noteadmin.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'form', component: FormComponent },
  { path: 'faq', component: FaqComponent },
  { path: 'login', component: LoginComponent },
  { path: 'about', component: AboutComponent },
  { path: 'donneur', component: DonneurComponent },
  { path: 'centre', component: CentreComponent },
  { path: 'admin', component: DashboardComponent },

  // Gestion des donneurs
  { path: 'admin/gestion-donneurs', component: GestionDonneursComponent },

  // Gestion des rendez-vous
  { path: 'admin/gestion-rendezvous', component: GererRendezvousComponent },

  // Gestion des formulaires
  { path: 'admin/gerer-formulaire', component: GererFormulaireComponent },

  // Gestion du stock (nouvelle route ajoutée)
  { path: 'admin/gererstock', component: GererStockComponent },
  { path: 'admin/noteadmin', component:  NoteadminComponent }
];
