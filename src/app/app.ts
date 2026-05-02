import { Component } from '@angular/core';
import { Notes } from './components/notes/notes';

@Component({
  selector: 'app-root',
  imports: [Notes],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
