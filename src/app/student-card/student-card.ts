import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Student } from '../models/student.model';

@Component({
  selector: 'app-student-card',
  imports: [],
  templateUrl: './student-card.html',
  styleUrl: './student-card.css',
})
export class StudentCard {
  @Input({ required: true }) student!: Student;
  @Output() edit = new EventEmitter<Student>();
  @Output() remove = new EventEmitter<Student>();

  get initials(): string {
    const parts = this.student.name.trim().split(/\s+/).filter(Boolean);

    if (parts.length === 0) {
      return '?';
    }

    if (parts.length === 1) {
      return parts[0].slice(0, 2).toUpperCase();
    }

    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
}
