# LearnSphere - Integration Guide

The site is split into 4 modules, one zip each:

| Zip | Owner | Files this module OWNS |
|---|---|---|
| Module1-Home | Main page | `index.html`, `css/home.css`, `js/home.js` |
| Module2-Courses | Course pages | `pages/courses.html`, `pages/course-details.html`, `css/courses.css`, `js/courses.js`, `js/course-details.js` |
| Module3-User | Login / Register / Profile | `pages/login.html`, `pages/register.html`, `pages/profile.html`, `css/auth.css`, `js/auth.js`, `js/profile.js` |
| Module4-Quiz | Course quiz | `pages/quiz.html`, `css/quiz.css`, `js/quiz.js`, `js/quiz-data.js` |

## How to merge
1. Unzip all four into the SAME folder (choose "Replace/Merge" when asked).
2. That is all. Every file that appears in more than one zip is the shared core and is byte-for-byte identical,
   so overwriting is safe. Run `index.html` with VS Code Live Server.

## Shared core (identical in every zip - change in ALL copies or tell the team)
`css/style.css`, `css/navbar.css`, `css/responsive.css`, `js/main.js`, `js/navigation.js`, `js/storage.js`,
`js/utils.js`, `js/data.js` (course catalog), `components/*`, and the untouched placeholder pages
(dashboard, my-learning, wishlist, pricing, contact, learning).

## Contracts between modules
- Course catalog: `import { COURSES, getCourse } from "./data.js"` (add new courses ONLY in `js/data.js`).
- Course page -> quiz: `pages/quiz.html?course=<course id>`
- Course page / any page -> login: `pages/login.html?redirect=<relative url>`
- Session: `getSession()` returns `{ name, email }` or `null` (`js/storage.js`).
- Quiz scores: `saveQuizResult(courseId, score, total)`; Profile reads them with `getQuizResults()`.
- Quiz questions are keyed by the same course ids as `js/data.js` (`js/quiz-data.js`).
