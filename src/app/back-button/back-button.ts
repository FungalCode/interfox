import { Component } from '@angular/core';
import { Location } from '@angular/common'; // Angular's location service

@Component({
  selector: 'app-back-button',
  standalone: true,
  template: `
    <button class="back-btn" (click)="goBack()">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="19" y1="12" x2="5" y2="12"></line>
        <polyline points="12 19 5 12 12 5"></polyline>
      </svg>
    </button>
  `,
  styles: [`
    .back-btn {
      background-color: var(--Foreground);
      border: none;
      border-radius: 12px;
      width: 48px;
      height: 48px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      box-shadow: 0px 4px 0px var(--DarkenedForeground);
      transition: transform 0.1s;
    }
    .back-btn:active {
      transform: translateY(4px);
      box-shadow: none;
    }
  `]
})
export class BackButton {
  constructor(private location: Location) {}
  goBack() { this.location.back(); }
}