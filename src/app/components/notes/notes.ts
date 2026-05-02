import { Component } from '@angular/core';
import { Note } from '../../types/Note';
import { NoteItem } from '../note-item/note-item';
import { AddNote } from '../add-note/add-note';
import { SearchBar } from '../search-bar/search-bar';
import { FilterTabs } from '../filter-tabs/filter-tabs';

@Component({
  selector: 'app-notes',
  imports: [NoteItem, AddNote, SearchBar, FilterTabs],
  templateUrl: './notes.html',
  styleUrl: './notes.css',
})
export class Notes {
  notes: Note[] = [];
  filteredNotes: Note[] = [];

  ngOnInit() {
    const localItems = localStorage.getItem('Notes');
    this.notes = localItems === null ? [] : JSON.parse(localItems);
    this.filteredNotes = [...this.notes];
  }
  addNoteToList(note: Note) {
    this.notes = [...this.notes, note];
    this.filteredNotes = [...this.notes];

    localStorage.setItem('Notes', JSON.stringify(this.notes));
  }
  deleteNoteFromList(note: Note) {
    this.notes = this.notes.filter((t) => t != note);
    this.filteredNotes = [...this.notes];

    localStorage.setItem('Notes', JSON.stringify(this.notes));
  }
  toggleFav(note: Note) {
    note.fav = !note.fav;
    localStorage.setItem('Notes', JSON.stringify(this.notes));
  }

  onSearch(note: string) {
    const query = note.toLowerCase().trim();
    this.filteredNotes = this.notes.filter(
      (note) =>
        note.title.toLowerCase().includes(query) ||
        note.tag.toLowerCase().includes(query) ||
        note.desc.toLowerCase().includes(query),
    );
  }

  applyFilter(filter: string) {
    switch (filter) {
      case 'FAVS':
        this.filteredNotes = this.notes.filter((note) => note.fav);
        break;
      case 'WORK':
        this.filteredNotes = this.notes.filter((note) => note.tag === 'WORK');
        break;
      case 'PERSONAL':
        this.filteredNotes = this.notes.filter((note) => note.tag === 'PERSONAL');
        break;
      default:
        this.filteredNotes = [...this.notes];
    }
  }
}
