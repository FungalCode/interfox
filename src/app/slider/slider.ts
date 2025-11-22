import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-slider',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './slider.html',
  styleUrls: ['./slider.css']
})
export class SliderComponent implements OnChanges {
  @Input() min: number = 1;
  @Input() max: number = 30;
  @Input() value: number = 8; // Default from screenshot
  
  @Output() valueChange = new EventEmitter<number>();

  percentage: number = 0;

  ngOnChanges(changes: SimpleChanges) {
    this.calculatePercentage();
  }

  onInput() {
    this.calculatePercentage();
    this.valueChange.emit(this.value);
  }

  calculatePercentage() {
    // Calculate position for the visual elements (0% to 100%)
    this.percentage = ((this.value - this.min) / (this.max - this.min)) * 100;
  }
}