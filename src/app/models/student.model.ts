export interface Student {
  uid: number;
  studentId: string;
  name: string;
  email: string;
  course: string;
  contact: string;
}

export type StudentForm = Omit<Student, 'uid'>;
