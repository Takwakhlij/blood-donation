import { Component } from '@angular/core';

@Component({
  selector: 'app-environments',
  templateUrl: './environments.component.html',
  styleUrls: ['./environments.component.scss']
})
export class EnvironmentsComponent {
  // Define the environment object as a class property
  environment = {
    production: false,
    apiUrl: 'http://localhost:3000'  // your backend URL
  };
}
