import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators,  } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router'; // Ajout important

@Component({
  selector: 'app-form',
  standalone: true,
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.scss'],
  imports: [
    CommonModule,        
    ReactiveFormsModule ,
    RouterModule  
  ]
})
export class FormComponent implements OnInit {
  registerForm!: FormGroup;

  constructor(private fb: FormBuilder) {}
  

  ngOnInit(): void {
    this.registerForm = this.fb.group({
      civilite: ['', Validators.required],
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      telephone: ['', [Validators.required, Validators.pattern(/^[0-9]{8}$/)]],
      naissance: ['', Validators.required],
      cin: ['', [Validators.required, Validators.pattern(/^[0-9A-Za-z]{8,10}$/)]],
      adresse: ['', Validators.required],
      ville: ['', Validators.required],
      codePostal: ['', [Validators.required, Validators.pattern(/^[0-9]{4,5}$/)]],
      donType: ['', Validators.required],
      grpAnte: ['', Validators.required],
      nbDons: ['', Validators.required],
      dateDernierDon: ['', Validators.required],
      raisonDon: [''],
      atcdChir: ['', Validators.required],
      hosp: ['', Validators.required],
      hospDetail: [''],
      medic: ['', Validators.required],
      medicDetail: [''],
      infection: ['', Validators.required],
      infectionDetail: [''],
      autresMaladies: ['', Validators.required],
      autresDetail: [''],
      vaccinationType: [''],
      vaccinationDate: [''],
      voyage: ['', Validators.required],
      paysVoyage: [''],
      dateVoyage: [''],
      tatouage: ['', Validators.required],
      dateTatouage: [''],
      partenaires: ['', Validators.required],
      toxicomanie: ['', Validators.required],
      accouchement: ['', Validators.required],
      menstruelle: ['', Validators.required],
      allaitement: ['', Validators.required],
      avortement: ['', Validators.required],
      nbGrossesse: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }
    console.log(this.registerForm.value);
  }
  
}
