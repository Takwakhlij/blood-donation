import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  cin ='';
  username = '';
  password = '';
  onSubmit() {
    if (this.username && this.password.length >= 6  && this.cin.length ==8)  {
      console.log('CIN:', this.cin);
      console.log('Nom:', this.username);
      console.log('Mot de passe:', this.password);
    }
  }
}


