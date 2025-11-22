import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CtaButton } from '../shared/cta-button/cta-button';
import { BackButton } from '../back-button/back-button';
import { SliderComponent } from '../slider/slider';

@Component({
  selector: 'app-dashboard-plan',
  standalone: true,
  imports: [CommonModule, BackButton, CtaButton, SliderComponent],
  templateUrl: './dashboard-plan.component.html',
  styleUrls: ['./dashboard-plan.component.css']
})
export class DashboardPlanComponent {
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