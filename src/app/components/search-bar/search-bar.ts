import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  imports: [FormsModule],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css',
})
export class SearchBar {
  searchText: string = '';

  display() {
    console.log(this.searchText);
  }
  @Output() searchNote: EventEmitter<string> = new EventEmitter();
  onClick(text: string) {
    this.searchNote.emit(text);
  }
}
