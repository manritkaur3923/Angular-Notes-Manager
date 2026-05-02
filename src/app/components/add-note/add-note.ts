import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Note } from '../../types/Note';

@Component({
  selector: 'app-add-note',
  imports: [FormsModule],
  templateUrl: './add-note.html',
  styleUrl: './add-note.css',
})
export class AddNote {
  title: string = '';
  desc: string = '';
  tag: 'WORK' | 'PERSONAL' = 'PERSONAL';

  @Output() addNote: EventEmitter<Note> = new EventEmitter();
  onSubmit() {
    const note: Note = {
      title: this.title,
      desc: this.desc,
      tag: this.tag,
      fav: false,
    };
    this.addNote.emit(note);
    console.log(note);
  }
}
