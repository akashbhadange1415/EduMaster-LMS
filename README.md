# EduMaster – Online Learning Management System

EduMaster is a frontend-focused online learning management platform built with React.js, Vite, and Bootstrap 5. Students can explore courses, register and log in, enroll in courses, watch lessons, complete timed quizzes, track learning progress, generate printable completion certificates, and ask questions via the integrated EduMaster AI Assistant.

## Main Features

- **Homepage**: Hero overview, Popular Course Categories, Featured Courses, Why Choose EduMaster interactive modals, and Footer.
- **Course Catalog & Details**: Browse 24 courses across 6 categories with search, category/price/rating/level filters, sorting, pagination, and expandable curriculum.
- **Authentication**: Student registration, login, Remember Me, Forgot Password demo simulation, and `ProtectedRoute` guards backed by `LocalStorage`.
- **Student Dashboard, My Courses & Wishlist**: Learning statistics, analytics, progress tracking, recent activity, enrolled courses, and wishlist management.
- **Video Learning**: Video player, lesson navigation, playback preferences, and lesson completion tracking.
- **Quizzes & Results**: Timed multiple-choice quizzes with auto-saved drafts, auto-submit on timeout, score calculation, pass/fail results, and answer review.
- **Certificates**: Automatic eligibility checks (enrollment + 100% lessons + passing at least 1 quiz), unique certificate IDs, and printable A4 PDF layout.
- **Profile, Settings & Contact**: Profile updates, avatar upload, notification/learning preferences, demo password change, and support request form.
- **EduMaster AI Assistant**: Floating bottom-right LLM chatbot powered by a Vercel serverless endpoint (`/api/chat`) without exposing API keys to the browser.

## Tech Stack

- React 19, Vite, JavaScript (ES Modules)
- Bootstrap 5, CSS3, React Icons
- React Router DOM, React Context API, LocalStorage
- Vercel Serverless Functions (`/api/chat`) with Google Gemini (`GEMINI_API_KEY`) or OpenAI (`OPENAI_API_KEY`)

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Create a local environment file `.env.local` in `edumaster/` (ignored by Git via `.gitignore`):

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

> Do **not** use a `VITE_` prefix for `GEMINI_API_KEY` or `OPENAI_API_KEY`. Keys without `VITE_` stay strictly server-side in Vite dev middleware and Vercel serverless functions.

3. Start the development server:

```bash
npm run dev
```

## Vercel Deployment

1. Push your repository to GitHub (without `.env` or `.env.local`).
2. Import the project in Vercel (set Root Directory to `edumaster` if deploying from the outer repository folder).
3. Open **Project Settings -> Environment Variables**.
4. Add `GEMINI_API_KEY` (or `OPENAI_API_KEY`).
5. Redeploy the application so the `/api/chat` serverless function picks up the environment variable.
