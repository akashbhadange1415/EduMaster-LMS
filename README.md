# EduMaster – Online Learning Management System

A complete, responsive, frontend-only **Online Learning Management System (LMS)** built with React, Vite, Bootstrap 5, React Router DOM, React Context API, and browser `LocalStorage`.

> **Frontend Demonstration Notice**
> - This is a **frontend-only demonstration project**.
> - User authentication, enrollments, lesson completion, quizzes, certificates, profile updates, settings, notifications, and support requests are persisted locally in your browser using `LocalStorage`.
> - **No real backend server or database is connected.**
> - Client-side password digests (`edumaster-demo-salt` SHA-256) and `LocalStorage` sessions are **not production-secure**.
> - Real payment processing, email delivery, and external video streaming APIs are **not integrated**.

---

## Project Overview

EduMaster lets learners explore a catalog of 12 courses across 6 categories, inspect curriculum details, register and log in to a personal student workspace, enroll in demo courses, manage a wishlist, preview lessons in a custom demo video player, take timed multiple-choice quizzes with review explanations, earn printable A4 completion certificates, and manage profile details, notifications, and learning preferences.

---

## Main Features

- **Homepage & Navigation**: Responsive sticky header with search bar, hero showcase, 6 category cards, 6 featured course cards, platform highlights, and footer.
- **Course Catalog & Discovery (`/courses`, `/course/:id`)**: Browse all 12 demo courses (2 free, 10 paid demo pricing) with category pills, search query filtering, price/rating/level filters, mobile filter drawer, sorting (`Most Popular`, `Highest Rated`, `Price: Low to High`, `Price: High to Low`), and expandable curriculum previews.
- **Frontend Authentication (`/login`, `/register`, `/forgot-password`)**: Multi-field validation (email format, 10-digit phone number, 8+ char mixed-case+number password), duplicate email check, password visibility toggles, `Remember Me` email recall, protected route redirects via `ProtectedRoute`, and user-isolated storage.
- **Student Dashboard (`/dashboard`, `/dashboard/my-courses`, `/dashboard/wishlist`)**: Collapsible sidebar, top notification center popover, dynamic summary stats cards, continue learning, weekly activity overview, course completion tracking (`All`, `In Progress`, `Completed`), and wishlist management.
- **Video Learning Interface (`/learn/:courseId`)**: Sticky learning header with overall progress strip, interactive demo HTML5/canvas-backed player (play/pause, seek scrubber, volume/mute, speed control `0.5x–2x`, fullscreen), collapsible course curriculum sidebar, lesson completion state persistence, and previous/next lesson navigation.
- **Quiz & Assessment Module (`/course/:courseId/quizzes`, `/quiz/:quizId`, `/quiz/:quizId/result`, `/quiz/:quizId/review`)**: 24 course-mapped quizzes (120 questions total), timed countdown with auto-submit, draft recovery via `LocalStorage`, question status navigator grid, pass/fail scoring, retake support, and detailed answer review with explanations.
- **Certificate Generation & Printing (`/dashboard/certificates`, `/certificate/:certificateId`)**: Automatic eligibility verification (100% lessons completed + at least 1 passed course quiz), collision-resistant unique IDs (`EDU-YYYY-XXXXXXXX`), owner-scoped access control, search/sort controls, and A4 landscape `@media print` / Save-as-PDF certificate rendering.
- **Profile, Settings, Notifications & Support (`/dashboard/profile`, `/dashboard/settings`, `/contact`)**: Edit name/phone and upload JPEG/PNG/WebP avatars (<= 300 KB), simulated password change, toggleable notification preferences, default video autoplay/speed preferences wired to `VideoPlayer`, live unread notification bell badge & drawer, and a validated Contact & Support form with local inquiry history.

---

## Technologies Used

- **React** `^19.3.1` + **React DOM** `^19.3.1`
- **Vite** `^8.4.0` (`@vitejs/plugin-react`)
- **Bootstrap** `^5.3.9` + Custom CSS3
- **React Router DOM** `^7.18.7`
- **React Icons** `^5.7.0`
- **Oxlint** `^1.94.0`
- Browser **Context API** & **LocalStorage**

---

## Project Folder Structure

```text
edumaster/
├── index.html
├── package.json
├── README.md
├── public/
│   ├── favicon.svg
│   └── images/
│       ├── course-data-science.jpg
│       ├── course-java.jpg
│       ├── course-marketing.jpg
│       ├── course-python.jpg
│       ├── course-ui-ux.jpg
│       ├── course-web-dev.jpg
│       └── hero-learning.jpg
└── src/
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    ├── certificates/
    │   ├── CertificateCard.css / .jsx
    │   ├── CertificateDetailsPage.css / .jsx
    │   ├── CertificatesPage.css / .jsx
    │   ├── CertificateTemplate.css / .jsx
    │   └── certificateUtils.js
    ├── components/
    │   ├── CategoriesSection.css / .jsx
    │   ├── CourseCard.css / .jsx
    │   ├── FeaturedCoursesSection.css / .jsx
    │   ├── Footer.css / .jsx
    │   ├── HeroSection.css / .jsx
    │   ├── Navbar.css / .jsx
    │   └── WhyChooseSection.css / .jsx
    ├── context/
    │   ├── AuthContext.jsx
    │   ├── authContextInstance.js
    │   ├── LearningContext.jsx
    │   └── learningContextInstance.js
    ├── dashboard/
    │   ├── ContinueLearningSection.jsx
    │   ├── dashboardData.js
    │   ├── DashboardHeader.jsx
    │   ├── DashboardPage.css / .jsx
    │   ├── DashboardSidebar.jsx
    │   ├── DashboardStatsGrid.jsx
    │   ├── LearningAnalyticsSection.jsx
    │   ├── LearningProgressSection.jsx
    │   ├── MyCoursesPage.css / .jsx
    │   ├── RecentActivitySection.jsx
    │   ├── RecentCertificatesSection.jsx
    │   ├── RecentQuizResultsSection.jsx
    │   └── WishlistPage.css / .jsx
    ├── data/
    │   ├── categoriesData.js
    │   ├── coursesData.js
    │   └── featuresData.js
    ├── hooks/
    │   ├── useAuth.js
    │   └── useLearning.js
    ├── learning/
    │   ├── CourseCurriculum.css / .jsx
    │   ├── LearningHeader.css / .jsx
    │   ├── LearningPage.css / .jsx
    │   ├── LessonContent.css / .jsx
    │   └── VideoPlayer.css / .jsx
    ├── pages/
    │   ├── ContactPage.css / .jsx
    │   ├── CourseDetailsPage.css / .jsx
    │   ├── CoursesPage.css / .jsx
    │   ├── ForgotPasswordPage.css / .jsx
    │   ├── HomePage.jsx
    │   ├── LoginPage.css / .jsx
    │   └── RegisterPage.css / .jsx
    ├── profile/
    │   ├── ProfileForm.css / .jsx
    │   ├── ProfileOverview.css / .jsx
    │   └── ProfilePage.css / .jsx
    ├── quiz/
    │   ├── quizData.js
    │   ├── QuizInstructions.css / .jsx
    │   ├── QuizNavigation.css / .jsx
    │   ├── QuizPage.css / .jsx
    │   ├── QuizQuestion.css / .jsx
    │   ├── QuizResultPage.css / .jsx
    │   └── QuizReview.css / .jsx
    ├── routes/
    │   └── ProtectedRoute.jsx
    ├── settings/
    │   ├── AccountSettings.jsx
    │   ├── LearningPreferences.jsx
    │   ├── NotificationSettings.jsx
    │   └── SettingsPage.css / .jsx
    └── utils/
        └── authValidation.js
```

---

## Installation & Commands

Navigate into the `edumaster` directory and install dependencies:

```bash
cd edumaster
npm install
```

Run available scripts:

```bash
# Start local development server (default http://localhost:5173)
npm run dev

# Run Oxlint checks
npm run lint

# Create production bundle in dist/
npm run build

# Preview production build locally
npm run preview
```

---

## Available Routes

| Route | Access | Description |
|---|---|---|
| `/` | Public | Homepage with hero, categories, featured courses, benefits, and footer |
| `/courses` | Public | Course catalog with category filters, search, price/rating/level filters, and sorting |
| `/course/:id` | Public | Course details, curriculum accordion, demo enrollment, and wishlist actions |
| `/contact` | Public | Contact & Support inquiry form with local saved history |
| `/login` | Public | Student login page |
| `/register` | Public | Student registration page |
| `/forgot-password` | Public | Frontend password recovery placeholder flow |
| `/dashboard` | Protected | Student dashboard overview, stats, progress, quiz results, and certificates |
| `/dashboard/my-courses` | Protected | Enrolled courses management and certificate generation actions |
| `/dashboard/wishlist` | Protected | Saved wishlist courses |
| `/dashboard/certificates` | Protected | Earned certificates gallery with search and sort |
| `/dashboard/profile` | Protected | Student profile view/edit, avatar upload, and learning stats |
| `/dashboard/settings` | Protected | Account settings, password change, notification toggles, and learning preferences |
| `/learn/:courseId` | Protected (Enrolled) | Video learning workspace with lesson completion tracking |
| `/course/:courseId/quizzes` | Protected (Enrolled) | List of available quizzes for the selected course |
| `/quiz/:quizId` | Protected (Enrolled) | Quiz instructions and timed attempt interface |
| `/quiz/:quizId/result` | Protected (Enrolled) | Quiz score summary and pass/fail status |
| `/quiz/:quizId/review` | Protected (Enrolled) | Question-by-question answer review and explanations |
| `/certificate/:certificateId` | Protected (Owner) | Full completion certificate preview and A4 landscape Print / Save-as-PDF |

---

## Creating a Demo Account

Because EduMaster does not ship with pre-seeded user passwords, register a new demo student account in seconds:

1. Open `/register`.
2. Fill in sample student details meeting the form validation rules:
   - **Full Name**: e.g., `Alex Johnson`
   - **Email**: e.g., `alex@edumaster.demo`
   - **Phone**: 10 digits, e.g., `5551234567`
   - **Password**: 8+ chars with uppercase, lowercase, and a number, e.g., `Student123`
3. Accept the demo terms checkbox and click **Create Account**.
4. Sign in at `/login` with those credentials (optionally enable **Remember Me**).

---

## LocalStorage Data Persistence

All user state is persisted in browser `LocalStorage` under these keys:

| Key | Purpose |
|---|---|
| `edumaster_users` | Array of registered student accounts (`fullName`, `email`, `phone`, `avatarUrl`, `createdAt`, demo `passwordDigest`) |
| `edumaster_current_user` | Active logged-in student session object |
| `edumaster_remembered_email` | Optional remembered email address from login |
| `edumaster_learning_data` | Per-user object keyed by lowercase email storing `enrollments`, `wishlist`, `certificates`, `notifications`, `notificationPreferences`, and `learningPreferences` |
| `edumaster_quiz_draft_<userKey>_<quizId>` | In-progress quiz timer deadline and selected answers for refresh recovery |
| `edumaster_support_requests` | Support inquiries submitted on `/contact` |

Clearing site storage in browser DevTools resets all demo records cleanly.

---

## Screenshots (Placeholders)

> Add captured application screenshots under `docs/screenshots/` and link them here:

- **Homepage**: `![EduMaster Homepage](docs/screenshots/homepage.png)`
- **Courses & Filters**: `![EduMaster Courses Catalog](docs/screenshots/courses.png)`
- **Student Dashboard**: `![EduMaster Student Dashboard](docs/screenshots/dashboard.png)`
- **Video Learning Interface**: `![EduMaster Video Learning](docs/screenshots/learning.png)`
- **Quiz & Results**: `![EduMaster Quiz Assessment](docs/screenshots/quiz.png)`
- **Completion Certificate**: `![EduMaster Certificate](docs/screenshots/certificate.png)`

---

## Deployment Instructions (Vercel / Netlify)

Since EduMaster uses client-side routing (`BrowserRouter`), configure SPA rewrites so refreshing nested routes redirects to `index.html`:

### Deploy on Vercel
1. Import the repository in Vercel and set **Root Directory** to `edumaster`.
2. Build Command: `npm run build` | Output Directory: `dist`.
3. Add a `vercel.json` inside `edumaster/` so nested routes resolve cleanly:
   ```json
   {
     "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
   }
   ```

### Deploy on Netlify
1. Connect your repository in Netlify with **Base directory** set to `edumaster`, **Build command** `npm run build`, and **Publish directory** `dist`.
2. Add a `public/_redirects` file with:
   ```text
   /* /index.html 200
   ```
