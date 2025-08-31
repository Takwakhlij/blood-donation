
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router'; // Ajoutez cet import
import { CommonModule } from '@angular/common'; // Pour ngIf, ngFor etc.


@Component({
  selector: 'app-about',
  imports:[RouterModule, CommonModule], 
  standalone: true,
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {

}
