import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Fox } from '../shared/fox/fox';
import { DropdownSelector } from '../dropdown-selector/dropdown-selector';
import { BackButton } from '../back-button/back-button';
import { LocationSearch } from '../location-search/location-search';
import { CtaButton } from '../shared/cta-button/cta-button';

@Component({
  selector: 'app-estimate',
  standalone: true,
  imports: [
    CommonModule, Fox, BackButton, CtaButton,
    DropdownSelector, LocationSearch
  ],
  templateUrl: './estimate.html',
  styleUrls: ['./estimate.css']
})
export class Estimate {
  location: string = '';
  meters: number | null = null;
  rooms: number | null = null;
  showResult: boolean = false;
  label = this.showResult ? "Create your plan" : "Estimate";

  constructor(private router: Router) {}

  get isFormValid(): boolean {
    return !!this.location && !!this.meters && !!this.rooms;
  }

  handleLocation(loc: string) { this.location = loc; }
  handleMeters(val: number) { this.meters = val; }
  handleRooms(val: number) { this.rooms = val; }

  onEstimate() {
    if(this.showResult) {
      this.router.navigate(['/year-slider'])
    }
    this.showResult = true;
  }
}