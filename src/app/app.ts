import { Component, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Student, StudentForm } from './models/student.model';
import { StudentCard } from './student-card/student-card';

const INITIAL_STUDENTS: Student[] = [
  {
    uid: 1,
    studentId: 'STU-1001',
    name: 'Bilal Ahmed',
    email: 'bilal.ahmed@example.com',
    course: 'BS Computer Science',
    contact: '+92 300 1234567',
  },
  {
    uid: 2,
    studentId: 'STU-1002',
    name: 'Ayesha Tariq',
    email: 'ayesha.tariq@example.com',
    course: 'BS Data Science',
    contact: '+92 321 4567890',
  },
  {
    uid: 3,
    studentId: 'STU-1003',
    name: 'Usman Raza',
    email: 'usman.raza@example.com',
    course: 'BS Software Engineering',
    contact: '+92 333 9876543',
  },
  {
    uid: 4,
    studentId: 'STU-1004',
    name: 'Hira Siddiqui',
    email: 'hira.siddiqui@example.com',
    course: 'BS Information Technology',
    contact: '+92 312 5550192',
  },
];

@Component({
  selector: 'app-root',
  imports: [FormsModule, StudentCard],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  students: Student[] = INITIAL_STUDENTS.map((student) => ({ ...student }));
  form: StudentForm = this.emptyForm();
  editingUid: number | null = null;
  submitted = false;
  duplicateId = false;
  searchTerm = '';
  readonly toastMessage = signal('');

  private nextUid = INITIAL_STUDENTS.length + 1;
  private toastTimer?: ReturnType<typeof setTimeout>;

  get isEditing(): boolean {
    return this.editingUid !== null;
  }

  get filteredStudents(): Student[] {
    const query = this.searchTerm.trim().toLowerCase();

    if (!query) {
      return this.students;
    }

    return this.students.filter((student) =>
      [student.name, student.studentId, student.email, student.course, student.contact].some(
        (value) => value.toLowerCase().includes(query),
      ),
    );
  }

  get courseCount(): number {
    return new Set(this.students.map((student) => student.course.trim().toLowerCase())).size;
  }

  get directorySummary(): string {
    const total = this.students.length;

    if (total === 0) {
      return 'No student records yet.';
    }

    const noun = total === 1 ? 'student' : 'students';

    if (this.searchTerm.trim()) {
      return `Showing ${this.filteredStudents.length} of ${total} ${noun}.`;
    }

    return `${total} ${noun} in the directory.`;
  }

  saveStudent(studentForm: NgForm): void {
    this.submitted = true;
    this.duplicateId = false;

    if (studentForm.invalid) {
      studentForm.control.markAllAsTouched();
      return;
    }

    const details: StudentForm = {
      studentId: this.form.studentId.trim().toUpperCase(),
      name: this.form.name.trim().replace(/\s+/g, ' '),
      email: this.form.email.trim().toLowerCase(),
      course: this.form.course.trim().replace(/\s+/g, ' '),
      contact: this.form.contact.trim().replace(/\s+/g, ' '),
    };

    const isDuplicate = this.students.some(
      (student) =>
        student.studentId.toLowerCase() === details.studentId.toLowerCase() &&
        student.uid !== this.editingUid,
    );

    if (isDuplicate) {
      this.duplicateId = true;
      return;
    }

    if (this.editingUid !== null) {
      const uid = this.editingUid;
      this.students = this.students.map((student) =>
        student.uid === uid ? { uid, ...details } : student,
      );
      this.showToast(`${details.name}'s details were updated.`);
    } else {
      this.students = [{ uid: this.nextUid++, ...details }, ...this.students];
      this.showToast(`${details.name} was added to the directory.`);
    }

    this.searchTerm = '';
    this.resetForm(studentForm);
  }

  editStudent(student: Student, studentForm: NgForm): void {
    this.editingUid = student.uid;
    this.submitted = false;
    this.duplicateId = false;
    this.form = {
      studentId: student.studentId,
      name: student.name,
      email: student.email,
      course: student.course,
      contact: student.contact,
    };
    studentForm.resetForm(this.form);
    this.scrollToForm(true);
  }

  removeStudent(student: Student, studentForm: NgForm): void {
    this.students = this.students.filter((item) => item.uid !== student.uid);

    if (this.editingUid === student.uid) {
      this.resetForm(studentForm);
    }

    this.showToast(`${student.name} was removed from the directory.`);
  }

  cancelEdit(studentForm: NgForm): void {
    this.resetForm(studentForm);
  }

  clearSearch(): void {
    this.searchTerm = '';
  }

  focusForm(): void {
    this.scrollToForm(true);
  }

  private resetForm(studentForm?: NgForm): void {
    this.editingUid = null;
    this.submitted = false;
    this.duplicateId = false;
    this.form = this.emptyForm();
    studentForm?.resetForm(this.form);
  }

  private emptyForm(): StudentForm {
    return { studentId: '', name: '', email: '', course: '', contact: '' };
  }

  private scrollToForm(focusName: boolean): void {
    setTimeout(() => {
      document
        .getElementById('student-form')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });

      if (focusName) {
        document.getElementById('student-name')?.focus({ preventScroll: true });
      }
    });
  }

  private showToast(message: string): void {
    this.toastMessage.set(message);
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toastMessage.set(''), 3200);
  }
}