import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-location-search',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './location-search.html', 
  styleUrls: ['./location-search.css']
})
export class LocationSearch {
  @Output() locationSelected = new EventEmitter<string>();
  
  searchTerm: string = '';
  isFocused: boolean = false;
  
  allCountries = ['Germany, Munich', 'Germany, Berlin', 'France, Paris', 'Spain, Madrid', 'USA, New York', 'UK, London'];
  filteredCountries = this.allCountries;

  // --- OPEN / CLOSE LOGIC ---

  open() {
    this.isFocused = true;
    this.filter();
  }

  close() {
    this.isFocused = false;
  }

  // --- FILTER / SELECT LOGIC ---

  filter() {
    this.filteredCountries = this.allCountries.filter(c => 
      c.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  select(country: string) {
    this.searchTerm = country;
    this.locationSelected.emit(country);
    this.close();
  }
}