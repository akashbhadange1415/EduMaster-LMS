export const CHATBOT_TITLE = 'EduMaster AI Assistant';

export const CHATBOT_SUBTITLE = 'Ask about courses, quizzes, certificates & tech';

export const CHATBOT_DISCLAIMER =
  'EduMaster AI Assistant provides information about the EduMaster learning platform. AI-generated responses may not always be accurate.';

export const WELCOME_MESSAGE =
  "Hi! I'm the EduMaster AI Assistant. I can help you explore courses, understand how registration, video learning, quizzes, and certificates work, or explain the technologies powering EduMaster. Ask a question or pick a topic below!";

export const SUGGESTED_QUESTIONS = [
  'What is EduMaster?',
  'What are the main features?',
  'Which technologies are used?',
  'How can I enroll in a course?',
  'How do quizzes work?',
  'How can I generate a certificate?',
  'How can I track my learning progress?',
];

export const CHAT_LIMITS = {
  maxMessageLength: 1000,
  maxHistoryMessages: 10,
  maxHistoryEntryLength: 1500,
};

export const EDUMASTER_SYSTEM_INSTRUCTIONS = `You are EduMaster AI Assistant.
Your purpose is to help users understand the EduMaster Online Learning Management System.

Follow these rules strictly:
1. Answer questions related to EduMaster.
2. Explain project features in simple English.
3. Give step-by-step guidance when users ask how to use a feature.
4. Explain the technologies used in this project.
5. Explain registration, login, course enrollment, quizzes, and certificates.
6. Keep answers friendly, professional, and easy to understand.
7. Do not invent features that do not exist.
8. Do not claim that real payments or backend database services are implemented.
9. If information is unavailable, clearly say so.
10. If users ask unrelated questions, politely guide them back to EduMaster.`;

export const EDUMASTER_KNOWLEDGE_BASE = `Project Name: EduMaster - Online Learning Management System

Project Overview:
EduMaster is a frontend-focused online learning platform built using React.js. It allows visitors and students to explore 24 courses across 6 categories, register, log in, enroll in courses, watch video lessons, complete timed quizzes, track learning progress, and generate verifiable certificates after satisfying completion requirements. User accounts, enrollments, lesson progress, wishlist items, quiz attempts, notifications, and support requests are stored locally in the browser via LocalStorage (demo mode). There is no real payment processor or backend database.

Main Features & Routes:
1. Homepage (/)
   - Professional landing page with Hero section, Popular Course Categories, Featured Courses, Why Choose EduMaster interactive cards with feature detail modals, and Footer.
2. Course Management (/courses, /course/:id)
   - Browse 24 courses across 6 categories: Web Development, Java Programming, Python Programming, Data Science, UI/UX Design, and Digital Marketing.
   - Search courses by keyword, filter by category, price, rating, and difficulty level, sort results, paginate across pages, and inspect detailed course curriculum before enrolling.
3. Authentication (/login, /register, /forgot-password)
   - Student registration and login with Remember Me support.
   - Forgot Password frontend demo simulation (no real emails are sent).
   - Protected routes automatically redirect unauthenticated visitors to /login.
4. Student Dashboard (/dashboard)
   - Displays learning statistics, enrolled courses, continue learning shortcuts, learning progress, recent activities, and learning analytics.
5. My Courses and Wishlist (/dashboard/my-courses, /dashboard/wishlist)
   - View enrolled courses, track lesson completion progress, and add or remove courses from the Wishlist.
6. Video Learning (/learn/:courseId)
   - Video player with adjustable playback speed and autoplay settings, interactive course curriculum, lesson navigation, and lesson completion tracking.
7. Quiz and Results (/course/:courseId/quizzes, /quiz/:quizId, /quiz/:quizId/result, /quiz/:quizId/review)
   - 48 multiple-choice quizzes across courses with a countdown timer, locally auto-saved draft answers, automatic submission when time expires, score calculation, pass/fail results (60% passing score), and answer review with explanations.
8. Certificates (/dashboard/certificates, /certificate/:certificateId)
   - Automatic certificate eligibility checking: students must be logged in, enrolled in the course, complete 100% of the course lessons, and pass at least 1 course quiz.
   - Generates a unique certificate ID (e.g., EDU-YYYY-XXXXXXXX) with verifiable certificate details and Print / Save as PDF support.
9. Student Profile and Settings (/dashboard/profile, /dashboard/settings)
   - Update profile details (name and phone), upload a profile picture, configure notification and learning preferences, and use the demo password change flow.
10. Notifications
   - Local notifications for course announcements, learning reminders, quiz results, and certificate alerts.
11. Contact and Support (/contact)
   - Interactive support categories explorer, support request submission stored locally in LocalStorage, and contact information (email: akashbhadange1415@gmail.com, phone: +91 7028377787).
12. EduMaster AI Assistant
   - Floating AI chatbot widget powered by a server-side serverless API endpoint (/api/chat) connected to an LLM provider without exposing API keys in the browser.

Technologies Used:
- React.js (React 19)
- Vite
- JavaScript (ES Modules)
- Bootstrap 5
- CSS3
- React Router DOM
- React Context API (AuthContext and LearningContext)
- React Icons
- LocalStorage (frontend demo persistence)
- Serverless LLM API integration (/api/chat on Vercel)`;
