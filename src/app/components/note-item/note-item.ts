import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Note } from '../../types/Note';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-note-item',
  imports: [CommonModule],
  templateUrl: './note-item.html',
  styleUrl: './note-item.css',
})
export class NoteItem {
  @Input() note!: Note;
  @Output() deleteNote: EventEmitter<Note> = new EventEmitter();
  @Output() toggleNoteFav: EventEmitter<Note> = new EventEmitter();
  
  onToggle(note : Note) {
    this.toggleNoteFav.emit(note)
  }
  onDelete(note : Note) {
    console.log(note)
    this.deleteNote.emit(note)
  }
}
