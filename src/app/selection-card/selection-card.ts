import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-selection-card',
  imports: [CommonModule],
  templateUrl: './selection-card.html',
  styleUrl: './selection-card.css',
})
export class SelectionCard {
  @Input() label: string = '';
  @Input() isSelected: boolean = false;
  @Output() cardClick = new EventEmitter<void>();

  onClick() {
    this.cardClick.emit();
  }
}
