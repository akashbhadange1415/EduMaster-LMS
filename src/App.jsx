import { Route, Routes } from 'react-router-dom';
import CertificateDetailsPage from './certificates/CertificateDetailsPage';
import CertificatesPage from './certificates/CertificatesPage';
import Chatbot from './chatbot/Chatbot';
import { AuthProvider } from './context/AuthContext';
import { LearningProvider } from './context/LearningContext';
import DashboardPage from './dashboard/DashboardPage';
import MyCoursesPage from './dashboard/MyCoursesPage';
import WishlistPage from './dashboard/WishlistPage';
import LearningPage from './learning/LearningPage';
import ContactPage from './pages/ContactPage';
import CourseDetailsPage from './pages/CourseDetailsPage';
import CoursesPage from './pages/CoursesPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './profile/ProfilePage';
import QuizPage, { CourseQuizzesPage } from './quiz/QuizPage';
import QuizResultPage from './quiz/QuizResultPage';
import QuizReview from './quiz/QuizReview';
import ProtectedRoute from './routes/ProtectedRoute';
import SettingsPage from './settings/SettingsPage';

/**
 * Root application component configuring authentication, learning state, and routes for EduMaster.
 */
function App() {
  return (
    <AuthProvider>
      <LearningProvider>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/course/:id" element={<CourseDetailsPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/my-courses"
            element={
              <ProtectedRoute>
                <MyCoursesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/wishlist"
            element={
              <ProtectedRoute>
                <WishlistPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/certificates"
            element={
              <ProtectedRoute>
                <CertificatesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/settings"
            element={
              <ProtectedRoute>
                <SettingsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/certificate/:certificateId"
            element={
              <ProtectedRoute>
                <CertificateDetailsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/learn/:courseId"
            element={
              <ProtectedRoute>
                <LearningPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/course/:courseId/quizzes"
            element={
              <ProtectedRoute>
                <CourseQuizzesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/quiz/:quizId"
            element={
              <ProtectedRoute>
                <QuizPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/quiz/:quizId/result"
            element={
              <ProtectedRoute>
                <QuizResultPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/quiz/:quizId/review"
            element={
              <ProtectedRoute>
                <QuizReview />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<HomePage />} />
        </Routes>
        <Chatbot />
      </LearningProvider>
    </AuthProvider>
  );
}

export default App;
