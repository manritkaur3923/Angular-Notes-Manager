import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-filter-tabs',
  imports: [],
  templateUrl: './filter-tabs.html',
  styleUrl: './filter-tabs.css',
})
export class FilterTabs {
  @Output() filterChange = new EventEmitter();

  setFilter(cat : string){
    this.filterChange.emit(cat)
  }
}
