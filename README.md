# Student Management System

A simple, responsive Student Management System built with **Angular 22**, **TypeScript**, **HTML templates**, and **CSS**. It is designed for practicing Angular components, data binding, event handling, forms, and basic CRUD operations.

## Features

- Display students as responsive cards with **name, student ID, email, course name, and contact number**
- Add a new student with a validated form and **Add student** button
- Update a student from the card's **Update** button, then save with **Update student**
- Cancel an update and return the form to add mode
- Remove a student with the card's **Remove** button
- Prevent duplicate student IDs
- Search students by name, ID, email, course, or contact number
- Live summary cards for total students and courses
- Toast confirmation messages and helpful empty states
- Responsive layout for desktop, tablet, and mobile screens

The app starts with four sample students. Data is stored in memory, so refreshing the page restores the sample list.

## Angular concepts practiced

| Concept                              | Where it is used                                                                                |
| ------------------------------------ | ----------------------------------------------------------------------------------------------- |
| Components, `@Input`, `@Output`      | `student-card.ts`, `student-card.html`                                                          |
| Property binding                     | `[student]="student"`, `[class.is-invalid]`, `[class.mode-edit]`, `[attr.aria-label]`, `[href]` |
| Event binding                        | `(edit)`, `(remove)`, `(click)`, `(ngSubmit)`, `(ngModelChange)`                                |
| Two-way data binding                 | `[(ngModel)]` in the student form and search box                                                |
| Control flow                         | `@for` and `@if` in `app.html`                                                                  |
| Template-driven forms and validation | `FormsModule`, `NgForm`, `ngModel` in `app.html` and `app.ts`                                   |
| Parent-child communication           | `App` passes students down and handles `edit` / `remove` events                                 |

## Project structure

```text
student-management/
├── angular.json
├── package.json
├── tsconfig.json
├── public/
│   └── favicon.ico
└── src/
    ├── index.html
    ├── main.ts
    ├── styles.css
    └── app/
        ├── app.config.ts
        ├── app.ts
        ├── app.html
        ├── app.css
        ├── models/
        │   └── student.model.ts
        └── student-card/
            ├── student-card.ts
            ├── student-card.html
            └── student-card.css
```

## Getting started

Requires Node.js and npm. The project was created and tested with Angular CLI 22.3 and Node.js 26.

```bash
cd student-management
npm install
npm start
```

Open `http://localhost:4200/` in your browser. The dev server reloads automatically when source files change.

### Production build

```bash
npm run build
```

The optimized build is generated in `dist/student-management/`.

## How to use

1. **Add:** Fill in the form and click **Add student**.
2. **Update:** Click **Update** on a student card, change the details, and click **Update student**. Click **Cancel** to leave edit mode without saving.
3. **Remove:** Click **Remove** on a student card.
4. **Search:** Type in the search box to filter the directory; clear it to show everyone again.

### Validation rules

- Student name and course name: at least 2 non-space characters
- Student ID: letters, numbers, and hyphens only, and unique across all students
- Email address: valid email format
- Contact number: 7–18 characters using digits, spaces, `+`, `-`, `(`, and `)`, with at least one digit

## Available scripts

| Command         | Description                                              |
| --------------- | -------------------------------------------------------- |
| `npm start`     | Start the development server at `http://localhost:4200/` |
| `npm run build` | Create a production build                                |
| `npm run watch` | Build in watch mode for development                      |
