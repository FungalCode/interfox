import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-cta-button',
  standalone: true, // Assuming standalone based on previous context
  imports: [CommonModule],
  templateUrl: './cta-button.html',
  styleUrl: './cta-button.css',
})
export class CtaButton {
  @Input() label: string = 'Next';
  @Input() active: boolean = true;
  
  // FIX: Output must be an EventEmitter
  @Output() onClick = new EventEmitter<void>();

  click() {
    // Only emit the event if the button is active
    if (this.active) {
      this.onClick.emit();
    }
  }
}