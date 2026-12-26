# Gurukula Exam Management System

![Laravel](https://img.shields.io/badge/Laravel_8-FF2D20?style=for-the-badge&logo=laravel&logoColor=white)
![PHP](https://img.shields.io/badge/PHP-777BB4?style=for-the-badge&logo=php&logoColor=white)
![React](https://img.shields.io/badge/React_17-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![Year](https://img.shields.io/badge/Year-2021-lightgrey?style=for-the-badge)

The examination and grading module of Gurukula, a tutoring management system built for a combined mathematics tutor. Administrators publish exam papers and record marks. Students log in to an exam, download the paper, upload their answers and see the top results.

> This is my module from an eight-person team project, originally built between August and October 2021. The rest of the system (payments, quizzes, lectures, store and inquiries) was built by my teammates and is not included.

## Features

**Administrators**
- Enrol batches for an exam, with hashed exam IDs
- Upload, search, update and delete exam papers
- Add, search, update and delete student marks
- Print enrolment and marks reports

**Students**
- Log in with a batch ID and exam ID
- Search and download papers
- Upload an answer sheet
- See results ranked by marks

## Screenshots

|Exam login|Student exams|
|:---:|:---:|
|<img src="docs/screenshots/exam-login.jpg" width="400" alt="Exam login">|<img src="docs/screenshots/student-exams.jpg" width="400" alt="Student exams">|

|Manage examinations|Add a paper|
|:---:|:---:|
|<img src="docs/screenshots/manage-exams.jpg" width="400" alt="Manage examinations">|<img src="docs/screenshots/add-exam.jpg" width="400" alt="Add a paper">|

|Manage marks|Results|
|:---:|:---:|
|<img src="docs/screenshots/manage-marks.jpg" width="400" alt="Manage marks">|<img src="docs/screenshots/results.jpg" width="400" alt="Results">|

|Add an enrolment|
|:---:|
|<img src="docs/screenshots/add-enrolment.jpg" width="400" alt="Add an enrolment">|

The navigation bar in these 2021 screenshots shows the full team system.

## Design

![Use case diagram](docs/diagrams/use-case.png)

<details>
<summary>Activity diagrams</summary>

**Student**

![Student activity diagram](docs/diagrams/activity-student.png)

**Administrator**

![Administrator activity diagram](docs/diagrams/activity-admin.png)

</details>

## Tech stack

| Area | Tools |
|---|---|
| API | Laravel 8, PHP |
| Front end | React 17 |
| Database | MySQL |

## Project structure

```text
backend/    Laravel 8 REST API
frontend/   React 17 single-page app
docs/       Diagrams and screenshots
```

## Getting started

You need PHP 7.3 to 8.1, Composer, MySQL and Node.js 16.

**Backend**

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
```

Create a MySQL database called `gurukula`, put your credentials in `.env`, then run:

```bash
php artisan migrate
php artisan storage:link
php artisan serve
```

**Frontend**

```bash
cd frontend
npm install
npm start
```

The app opens at `http://localhost:3000` and calls the API at `http://localhost:8000`. To use another address, copy `frontend/.env.example` to `frontend/.env` and change it. On Node.js 17 or later, set `NODE_OPTIONS=--openssl-legacy-provider` first.

Add an enrolment at `/add` before trying the exam login.

## API overview

| Area | Endpoints under `/api` |
|---|---|
| Enrolment | `addEnroll`, `enrollExam`, `getEnroll`, `getEnrolls/{id}`, `updateEnroll/{id}`, `deleteEnroll/{id}`, `searchEnroll/{key}` |
| Papers | `addPapers`, `getPaper`, `viewPaper`, `getPapers/{id}`, `updatePaper/{id}`, `deletePapers/{id}`, `searchPapers/{key}` |
| Marks | `addMarks`, `getMarks`, `getMark/{id}`, `getNewmarks`, `updateMark/{id}`, `deleteMarks/{id}`, `searchMarks/{key}` |
| Answers | `addAnswerPdf`, `getAnswerPdf`, `deleteAnswerPdf/{id}` |

## Known limitations

This is an academic prototype and is not ready for production:

- The API has no authentication or role checks, so admin routes are open.
- Uploaded files are not checked for type or size.
- Updating a paper changes its details but not the uploaded file.

## Credits

**Exam and grading module:** Pulasthi Gunasekara ([@PulasthiTharaka](https://github.com/PulasthiTharaka))

**Gurukula team:** Dimagi Perera, Ishan Nadeera, Yomal Dulanjana, Uresha Kolonne, Hirosh Koshila, Dinithi Pallawala, Ishma Senaweera
