import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CtaButton } from '../../shared/cta-button/cta-button';
import { SelectionCard } from '../../selection-card/selection-card';

@Component({
  selector: 'app-hometype',
  imports: [CommonModule, CtaButton, SelectionCard],
  templateUrl: './hometype.html',
  styleUrl: './hometype.css',
})
export class Hometype {
  selectedType: string = ''; // 'house' | 'flat' | ''

  constructor(private router: Router) {}

  selectType(type: string) {
    this.selectedType = type;
  }

  handleNext() {
    console.log('Selection:', this.selectedType);
    this.router.navigate(['/estimate']); 
  }
}
