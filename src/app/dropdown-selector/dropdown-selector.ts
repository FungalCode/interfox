import { Component, Input, Output, EventEmitter, OnInit, ElementRef, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dropdown-selector',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dropdown-selector.html',
  styleUrls: ['./dropdown-selector.css']
})
export class DropdownSelector implements OnInit {
  @Input() label: string = '';
  @Input() suffix: string = '';
  @Input() start: number = 1;
  @Input() step: number = 1;
  @Input() max: number = 10;
  
  @Output() valueSelected = new EventEmitter<number>();

  isOpen: boolean = false;
  selectedValue: number | null = null;
  options: number[] = [];

  constructor(private eRef: ElementRef) {}

  ngOnInit() {
    for (let i = this.start; i <= this.max; i += this.step) {
      this.options.push(i);
    }
  }

  /**
   * Listen for clicks anywhere on the document.
   * If the click is NOT inside this component, close the dropdown.
   */
  @HostListener('document:click', ['$event'])
  clickout(event: Event) {
    if (!this.eRef.nativeElement.contains(event.target)) {
      this.isOpen = false;
    }
  }

  toggle(event: Event) {
    // CRITICAL: Stop the click from bubbling up to the document
    // prevents 'clickout' from firing immediately.
    event.stopPropagation();
    this.isOpen = !this.isOpen;
  }

  select(val: number) {
    this.selectedValue = val;
    this.valueSelected.emit(val);
    this.isOpen = false;
  }
}