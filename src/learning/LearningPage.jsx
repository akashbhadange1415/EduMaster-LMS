import { useEffect, useRef, useState } from 'react';
import {
  FaArrowLeft,
  FaCheckCircle,
  FaExclamationTriangle,
} from 'react-icons/fa';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { coursesData, getCourseLessons } from '../data/coursesData';
import { useLearning } from '../hooks/useLearning';
import CourseCurriculum from './CourseCurriculum';
import LearningHeader from './LearningHeader';
import LessonContent from './LessonContent';
import VideoPlayer from './VideoPlayer';
import { CourseQuizzesSection } from '../quiz/QuizPage';
import { getQuizzesByCourseId } from '../quiz/quizData';
import './LearningPage.css';

/**
 * Inner learning workspace keyed by courseId for clean per-course initialization.
 */
function LearningPageContent({ courseId }) {
  const navigate = useNavigate();
  const {
    isEnrolled,
    getEnrollment,
    getCompletedLessons,
    getInitialLessonId,
    setLastAccessedLesson,
    markLessonCompleted,
    isCertificateEligible,
    getCertificateByCourseId,
    generateCertificate,
  } = useLearning();

  const course = coursesData.find((item) => item.id === courseId);
  const enrolled = course ? isEnrolled(course.id) : false;

  const lessons = getCourseLessons(course);
  const [selectedLessonId, setSelectedLessonId] = useState(() =>
    course && enrolled ? getInitialLessonId(course.id) : null
  );
  const [isMobileCurriculumOpen, setIsMobileCurriculumOpen] = useState(false);
  const [toastInfo, setToastInfo] = useState(null);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, [courseId]);

  const showToast = (message, variant = 'success') => {
    setToastInfo({ message, variant });
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastInfo(null);
    }, 3200);
  };

  if (!course) {
    return (
      <div className="d-flex flex-column min-vh-100">
        <Navbar />
        <main className="flex-grow-1 d-flex align-items-center py-5 bg-light">
          <div className="container">
            <div className="card em-learn-not-found mx-auto text-center p-4 p-md-5">
              <div className="em-learn-not-found-icon mx-auto mb-3" aria-hidden="true">
                <FaExclamationTriangle size={28} />
              </div>
              <h1 className="h3 fw-bold text-dark mb-2">Course Not Found</h1>
              <p className="text-muted mb-4">
                The course ID <code>{courseId}</code> could not be found in our catalog.
              </p>
              <div className="d-flex justify-content-center gap-2 flex-wrap">
                <Link
                  to="/dashboard/my-courses"
                  className="btn btn-primary d-inline-flex align-items-center gap-2"
                >
                  <FaArrowLeft size={13} aria-hidden="true" />
                  <span>Back to My Courses</span>
                </Link>
                <Link to="/courses" className="btn btn-outline-secondary">
                  Explore Courses
                </Link>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!enrolled) {
    return (
      <Navigate
        to={`/course/${course.id}`}
        replace
        state={{
          enrollmentRequiredNotice:
            'Please enroll in this course to access the video learning interface.',
        }}
      />
    );
  }

  const enrollment = getEnrollment(course.id);
  const completedLessons = getCompletedLessons(course.id);
  const totalLessonsCount = lessons.length;

  const activeLessonIndex = Math.max(
    0,
    lessons.findIndex((item) => item.lessonId === selectedLessonId)
  );
  const activeLesson = lessons[activeLessonIndex] || lessons[0] || null;

  const progressPercent = totalLessonsCount > 0 && completedLessons.length > 0
    ? Math.round((completedLessons.length / totalLessonsCount) * 100)
    : enrollment?.progressPercent ?? 0;

  const isCourseCompleted =
    totalLessonsCount > 0 && completedLessons.length === totalLessonsCount;

  const certificateEligibility = isCertificateEligible(course.id);
  const existingCertificate = getCertificateByCourseId(course.id);

  const handleGenerateCertificate = () => {
    const result = generateCertificate(course.id);
    if (result.success && result.certificate) {
      showToast(result.message, 'success');
      navigate(`/certificate/${result.certificate.certificateId}`);
    } else {
      showToast(result.message || 'Unable to generate certificate yet.', 'warning');
    }
  };

  const handleSelectLesson = (lessonId) => {
    setSelectedLessonId(lessonId);
    setLastAccessedLesson(course.id, lessonId);
  };

  const handlePreviousLesson = () => {
    if (activeLessonIndex <= 0) return;
    const prevLesson = lessons[activeLessonIndex - 1];
    handleSelectLesson(prevLesson.lessonId);
    showToast(`Moved to previous lesson: ${prevLesson.title}`, 'info');
  };

  const handleNextLesson = () => {
    if (activeLessonIndex >= lessons.length - 1) return;
    const nextLesson = lessons[activeLessonIndex + 1];
    handleSelectLesson(nextLesson.lessonId);
    showToast(`Now viewing: ${nextLesson.title}`, 'info');
  };

  const handleMarkCompleted = () => {
    if (!activeLesson) return;
    const result = markLessonCompleted(course.id, activeLesson.lessonId);
    if (!result.success) return;

    if (result.allCompleted) {
      showToast(
        'Congratulations! You have completed every lesson in this course!',
        'success'
      );
      return;
    }

    if (result.alreadyCompleted) {
      showToast('This lesson is already marked as completed.', 'info');
      return;
    }

    showToast(
      `Lesson completed! Course progress is now ${result.progressPercent}%.`,
      'success'
    );
  };

  return (
    <div className="em-learn-page d-flex flex-column min-vh-100">
      <LearningHeader
        courseTitle={course.title}
        progressPercent={progressPercent}
        completedCount={completedLessons.length}
        totalCount={totalLessonsCount}
        onToggleMobileCurriculum={() => setIsMobileCurriculumOpen((prev) => !prev)}
      />

      {toastInfo && (
        <div
          className={`em-learn-toast alert alert-${toastInfo.variant} shadow d-flex align-items-center gap-2 mb-0`}
          role="status"
          aria-live="polite"
        >
          <FaCheckCircle size={15} className="flex-shrink-0" aria-hidden="true" />
          <span className="small fw-medium">{toastInfo.message}</span>
        </div>
      )}

      <main className="flex-grow-1 py-3 py-lg-4">
        <div className="container-fluid px-3 px-lg-4">
          <div className="row g-4 align-items-start">
            <div className="col-lg-8 d-flex flex-column gap-4">
              {activeLesson && (
                <VideoPlayer
                  key={activeLesson.lessonId}
                  lesson={activeLesson}
                  courseImage={course.image}
                  isCompleted={completedLessons.includes(activeLesson.lessonId)}
                />
              )}

              <LessonContent
                courseId={course.id}
                lesson={activeLesson}
                lessonIndex={activeLessonIndex}
                totalLessons={totalLessonsCount}
                instructor={course.instructor}
                isCompleted={
                  activeLesson
                    ? completedLessons.includes(activeLesson.lessonId)
                    : false
                }
                isCourseCompleted={isCourseCompleted}
                certificateEligibility={certificateEligibility}
                existingCertificate={existingCertificate}
                hasPrevious={activeLessonIndex > 0}
                hasNext={activeLessonIndex < lessons.length - 1}
                onPrevious={handlePreviousLesson}
                onNext={handleNextLesson}
                onMarkCompleted={handleMarkCompleted}
                onGenerateCertificate={handleGenerateCertificate}
              />

              <CourseQuizzesSection courseId={course.id} />
            </div>

            <div className="col-lg-4">
              <CourseCurriculum
                courseId={course.id}
                courseTitle={course.title}
                curriculum={course.curriculum}
                quizzes={getQuizzesByCourseId(course.id)}
                totalLessonsCount={totalLessonsCount}
                completedLessons={completedLessons}
                progressPercent={progressPercent}
                activeLessonId={activeLesson?.lessonId}
                onSelectLesson={handleSelectLesson}
                isMobileOpen={isMobileCurriculumOpen}
                onCloseMobile={() => setIsMobileCurriculumOpen(false)}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

/**
 * Route wrapper for /learn/:courseId.
 */
function LearningPage() {
  const { courseId } = useParams();
  return <LearningPageContent key={courseId} courseId={courseId} />;
}

export default LearningPage;
