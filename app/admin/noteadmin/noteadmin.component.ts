import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { DatePipe } from '@angular/common';

interface Note {
  id: number;
  text: string;
  timestamp: Date;
  reactions: {
    like: boolean;
    dislike: boolean;
    love: boolean;
    likeCount: number;
    dislikeCount: number;
    loveCount: number;
  };
}

@Component({
  selector: 'app-noteadmin',
  standalone: true,
  templateUrl: './noteadmin.component.html',
  styleUrls: ['./noteadmin.component.scss'],
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatDividerModule,
    DatePipe
  ]
})
export class NoteadminComponent implements OnInit {
  newNote: string = '';
  notes: Note[] = [];

  ngOnInit(): void {
    this.loadNotes();
  }

  addNote() {
    if (this.newNote.trim()) {
      const newNote: Note = {
        id: Date.now(),
        text: this.newNote,
        timestamp: new Date(),
        reactions: {
          like: false,
          dislike: false,
          love: false,
          likeCount: 0,
          dislikeCount: 0,
          loveCount: 0
        }
      };

      this.notes.unshift(newNote);
      this.newNote = '';
      this.saveNotes();
    }
  }

  deleteNote(note: Note) {
    this.notes = this.notes.filter(n => n.id !== note.id);
    this.saveNotes();
  }

  react(note: Note, type: 'like' | 'dislike' | 'love') {
    // Reset all reactions first
    const wasActive = note.reactions[type];
    note.reactions.like = false;
    note.reactions.dislike = false;
    note.reactions.love = false;

    // Toggle the selected reaction if it wasn't active
    if (!wasActive) {
      note.reactions[type] = true;
      
      // Update counters
      if (type === 'like') note.reactions.likeCount = (note.reactions.likeCount || 0) + 1;
      if (type === 'dislike') note.reactions.dislikeCount = (note.reactions.dislikeCount || 0) + 1;
      if (type === 'love') note.reactions.loveCount = (note.reactions.loveCount || 0) + 1;
    } else {
      // Decrement counter if reaction was toggled off
      if (type === 'like') note.reactions.likeCount = Math.max(0, (note.reactions.likeCount || 0) - 1);
      if (type === 'dislike') note.reactions.dislikeCount = Math.max(0, (note.reactions.dislikeCount || 0) - 1);
      if (type === 'love') note.reactions.loveCount = Math.max(0, (note.reactions.loveCount || 0) - 1);
    }

    this.saveNotes();
  }

  private saveNotes() {
    localStorage.setItem('adminNotes', JSON.stringify(this.notes));
  }

  private loadNotes() {
    const savedNotes = localStorage.getItem('adminNotes');
    if (savedNotes) {
      try {
        const parsedNotes = JSON.parse(savedNotes);
        // Convert string timestamps back to Date objects
        this.notes = parsedNotes.map((note: any) => ({
          ...note,
          timestamp: new Date(note.timestamp)
        }));
      } catch (e) {
        console.error('Failed to parse saved notes', e);
      }
    }
  }
}