import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CtaButton } from '../shared/cta-button/cta-button';
import { BackButton } from '../back-button/back-button';
import { SliderComponent } from '../slider/slider';

@Component({
  selector: 'app-year-slider',
  standalone: true,
  imports: [CommonModule, BackButton, CtaButton, SliderComponent],
  templateUrl: './year-slider.html',
  styleUrls: ['./year-slider.css']
})
export class YearSlider {
  years: number = 8;
  
  // Mock calculation variables
  totalFunds: number = 172800;
  monthlySavings: number = 1740;

  updateCalculation(newYears: number) {
    this.years = newYears;
    // Simple mock logic to show numbers changing
    this.totalFunds = 150000 + (newYears * 2500);
    this.monthlySavings = Math.round(this.totalFunds / (newYears * 12));
  }

  goToDashboard() {
    console.log("Navigating to dashboard...");
  }
}