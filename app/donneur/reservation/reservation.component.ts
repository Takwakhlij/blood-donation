import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-reservation',
  templateUrl: './reservation.component.html'
})
export class ReservationComponent {
  reservationForm: FormGroup;
  centres = ['Hôpital Ibn Sina', 'Centre Mobile - Rabat', 'CHU Casablanca'];

  constructor(private fb: FormBuilder) {
    this.reservationForm = this.fb.group({
      centre: ['', Validators.required],
      date: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.reservationForm.valid) {
      const rdv = this.reservationForm.value;
      console.log('Rendez-vous réservé :', rdv);
      alert("Rendez-vous réservé avec succès !");
      this.reservationForm.reset();
    }
  }
}
