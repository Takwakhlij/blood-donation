import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {  OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { AboutComponent } from '../about/about.component';
import { FormComponent } from '../form/form.component';
import { Routes } from '@angular/router';
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit, OnDestroy {
  images = [
    { src: 'https://linformateurdebourgogne.com/wp-content/uploads/2020/10/merci-sang.jpg', alt: 'Don de sang 1' },
    { src: 'http://www.cnts.tn/media/k2/items/cache/542390225756f78888142d54f3d17e01_XL.jpg', alt: 'Don de sang 2' },
    { src: 'https://reussistonifsi.fr/wp-content/uploads/2024/04/Infographie-Les-differents-composants-du-sang-1024x576.png', alt: 'Don de sang 3' },
    { src: 'https://i.pinimg.com/736x/bf/85/22/bf8522499630e7de1cb6e89d22045944--don-du-sang-messages.jpg', alt: 'Don de sang 4' },
    { src: 'https://th.bing.com/th/id/R.18e30011d6bdbc32ce7dda26bceb9465?rik=sjguDWxT%2bavQcg&pid=ImgRaw&r=0', alt: 'Don de sang 5' },
    { src: 'https://www.cfapharmacie.com/wp-content/uploads/2023/06/schema-don-du-sang-600x510.png', alt: 'Don de sang 6' }
  ];

  currentSlide = 0;
  intervalId: any;

  ngOnInit(): void {
    
    this.startAutoSlide();
  }

  ngOnDestroy(): void {
    clearInterval(this.intervalId);
  }

  startAutoSlide() {
    this.intervalId = setInterval(() => {
      this.nextSlide();
    }, 5000);
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.images.length;
  }

  prevSlide() {
    this.currentSlide = (this.currentSlide - 1 + this.images.length) % this.images.length;
  }

  goToSlide(index: number) {
    this.currentSlide = index;
  }


  constructor(private router: Router) {}
  
  navigateToForm() {
    this.router.navigate(['/form']);
  }
  
  navigateToAbout() {
    this.router.navigate(['/about']);
  }
}
