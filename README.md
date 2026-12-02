# EduMaster – Online Learning Management System

A complete, responsive, frontend-focused **Online Learning Management System (LMS)** built with React, Vite, Bootstrap 5, React Router DOM, React Context API, browser `LocalStorage`, and a server-side **EduMaster AI Assistant** powered by `/api/chat`.

> **Frontend Demonstration Notice**
> - Core LMS data (authentication, enrollments, lesson completion, quizzes, certificates, profile updates, settings, notifications, and support requests) is persisted locally in your browser using `LocalStorage`.
> - **No backend database or payment processor is connected.**
> - Client-side password digests (`edumaster-demo-salt` SHA-256) and `LocalStorage` sessions are for frontend demonstration only and are **not production-secure**.
> - Real payment checkout, email delivery, and external video streaming APIs are **not integrated**.
> - The **EduMaster AI Assistant** uses a separate server-side serverless endpoint (`/api/chat`) so LLM API keys remain strictly on the server.

---

## Project Overview

EduMaster lets learners explore a catalog of **24 courses across 6 categories**, inspect curriculum details, register and log in to a personal student workspace, enroll in demo courses, manage a wishlist, watch lessons in a custom demo video player, take **48 timed multiple-choice quizzes** with answer explanations, earn printable A4 completion certificates, manage profile details and learning preferences, and ask platform questions via the **EduMaster AI Assistant**.

---

## Main Features

- **Homepage & Navigation**: Responsive sticky header with search bar, hero showcase, 6 category cards, 6 featured course cards, interactive *Why Choose EduMaster* modals, and footer.
- **Course Catalog & Discovery (`/courses`, `/course/:id`)**: Browse all 24 demo courses across 6 categories (`Web Development`, `Java Programming`, `Python Programming`, `Data Science`, `UI/UX Design`, `Digital Marketing`) with highlighted category pills, search filtering, price/rating/level filters, mobile filter drawer, sorting (`Most Popular`, `Highest Rated`, `Price: Low to High`, `Price: High to Low`), pagination, and expandable curriculum previews.
- **Frontend Authentication (`/login`, `/register`, `/forgot-password`)**: Multi-field validation (email format, 10-digit phone number, 8+ char mixed-case + number password), duplicate email check, password visibility toggles, `Remember Me` email recall, protected route redirects via `ProtectedRoute`, and user-isolated storage.
- **Student Dashboard (`/dashboard`, `/dashboard/my-courses`, `/dashboard/wishlist`)**: Collapsible sidebar, top notification center popover, dynamic summary stats cards, continue learning, weekly learning analytics, course completion tracking (`All`, `In Progress`, `Completed`), and wishlist management.
- **Video Learning Interface (`/learn/:courseId`)**: Sticky learning header with overall progress strip, interactive demo player (play/pause, seek scrubber, volume/mute, speed control `0.5x–2x`, fullscreen), collapsible course curriculum sidebar, lesson completion persistence, and previous/next lesson navigation.
- **Quiz & Assessment Module (`/course/:courseId/quizzes`, `/quiz/:quizId`, `/quiz/:quizId/result`, `/quiz/:quizId/review`)**: 48 course-mapped quizzes with timed countdown and auto-submit, draft recovery via `LocalStorage`, question status navigator grid, pass/fail scoring, retake support, and detailed answer review with explanations.
- **Certificate Generation & Printing (`/dashboard/certificates`, `/certificate/:certificateId`)**: Automatic eligibility verification (logged in + enrolled + 100% lessons completed + at least 1 passed course quiz), collision-resistant unique IDs (`EDU-YYYY-XXXXXXXX`), owner-scoped access control, search/sort controls, and A4 landscape `@media print` / Save-as-PDF rendering.
- **Profile, Settings, Notifications & Support (`/dashboard/profile`, `/dashboard/settings`, `/contact`)**: Edit name/phone and upload JPEG/PNG/WebP avatars (`<= 300 KB`), simulated password change, toggleable notification preferences, default video autoplay/speed preferences, live unread notification bell badge & drawer, and an interactive Contact & Support page with local inquiry history.
- **EduMaster AI Assistant (`src/chatbot/` & `api/chat.js`)**: Floating bottom-right AI chatbot with a purple-themed interface, welcome greeting, 7 clickable suggested questions, typing indicator, Enter-to-send composer, conversation history, clear conversation reset, error handling, and a Vercel-compatible `/api/chat` serverless LLM endpoint.

---

## Technologies Used

- **React** `^19.3.1` + **React DOM** `^19.3.1`
- **Vite** `^8.4.0` (`@vitejs/plugin-react`)
- **Bootstrap** `^5.3.9` + Custom CSS3
- **React Router DOM** `^7.18.7`
- **React Icons** `^5.7.0`
- **Oxlint** `^1.94.0`
- **Context API**, **LocalStorage**, & **SessionStorage**
- **Vercel Serverless Functions** (`/api/chat`) with **Google Gemini** (`GEMINI_API_KEY`) or **OpenAI** (`OPENAI_API_KEY`)

---

## Project Folder Structure

```text
edumaster/
├── api/
│   └── chat.js                 # Vercel serverless LLM endpoint (/api/chat)
├── public/
│   ├── favicon.svg
│   └── images/
├── src/
│   ├── App.jsx
│   ├── index.css
│   ├── main.jsx
│   ├── certificates/
│   ├── chatbot/
│   │   ├── ChatInput.jsx
│   │   ├── ChatMessage.jsx
│   │   ├── Chatbot.css
│   │   ├── Chatbot.jsx
│   │   ├── ChatbotWindow.jsx
│   │   └── chatbotKnowledge.js
│   ├── components/
│   ├── context/
│   ├── dashboard/
│   ├── data/
│   ├── hooks/
│   ├── learning/
│   ├── pages/
│   ├── profile/
│   ├── quiz/
│   ├── routes/
│   ├── settings/
│   └── utils/
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── README.md
├── vercel.json
└── vite.config.js
```

---

## Local Setup & AI Configuration

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure the AI Assistant environment variable:**
   Create `.env.local` in the project root (already ignored by `.gitignore`):
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```
   Optionally override the model or use OpenAI instead (see [.env.example](.env.example)):
   ```env
   # GEMINI_MODEL=gemini-2.5-flash
   # OPENAI_API_KEY=your_openai_api_key_here
   # OPENAI_MODEL=gpt-4o-mini
   ```
   > **Security Note:** Never add a `VITE_` prefix to `GEMINI_API_KEY` or `OPENAI_API_KEY`, and never commit `.env` or `.env.local` to GitHub.

3. **Run development, lint, build, or preview commands:**
   ```bash
   # Start development server with local /api/chat middleware (http://localhost:5173)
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
| `/courses` | Public | Course catalog with category filters, search, price/rating/level filters, sorting, and pagination |
| `/course/:id` | Public | Course details, curriculum accordion, demo enrollment, and wishlist actions |
| `/contact` | Public | Contact & Support inquiry form with interactive support categories |
| `/login` | Public | Student login page |
| `/register` | Public | Student registration page |
| `/forgot-password` | Public | Frontend password recovery simulation flow |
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

1. Open `/register`.
2. Fill in sample student details meeting the validation rules:
   - **Full Name**: e.g., `Alex Johnson`
   - **Email**: e.g., `alex@edumaster.demo`
   - **Phone**: 10 digits, e.g., `5551234567`
   - **Password**: 8+ characters with uppercase, lowercase, and a number, e.g., `Student123`
3. Accept the demo terms checkbox and click **Create Account**.
4. Sign in at `/login` with those credentials (optionally enable **Remember Me**).

---

## LocalStorage Data Persistence

| Key | Purpose |
|---|---|
| `edumaster_users` | Array of registered student accounts (`fullName`, `email`, `phone`, `avatarUrl`, `createdAt`, demo `passwordDigest`) |
| `edumaster_current_user` | Active logged-in student session object |
| `edumaster_remembered_email` | Optional remembered email address from login |
| `edumaster_learning_data` | Per-user object keyed by lowercase email storing `enrollments`, `wishlist`, `certificates`, `notifications`, `notificationPreferences`, and `learningPreferences` |
| `edumaster_quiz_draft_<userKey>_<quizId>` | In-progress quiz timer deadline and selected answers for refresh recovery |
| `edumaster_support_requests` | Support inquiries submitted on `/contact` |

---

## Vercel Deployment Instructions

Because the `EduMaster-LMS` GitHub repository hosts the Vite app at its repository root (alongside `api/chat.js` and `vercel.json`):

1. Import `akashbhadange1415/EduMaster-LMS` in **Vercel**.
2. Set:
   - **Framework Preset**: `Vite`
   - **Root Directory**: `./` (leave as repository root)
   - **Install Command**: `npm install`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Verify [vercel.json](vercel.json) is present so SPA routes fall back to `/index.html` while `/api/*` routes cleanly to serverless functions:
   ```json
   {
     "rewrites": [
       { "source": "/((?!api/).*)", "destination": "/index.html" }
     ]
   }
   ```
4. Open **Project Settings -> Environment Variables** in Vercel and add:
   - `GEMINI_API_KEY` (or `OPENAI_API_KEY`)
5. **Redeploy** the project so the `/api/chat` serverless function picks up your environment variable.
