import { getCourseLessons } from '../data/coursesData.js';

const ID_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

/**
 * Generates a collision-resistant EduMaster certificate ID (e.g. EDU-2026-ABC12345).
 */
export function generateUniqueCertificateId(existingIds = []) {
  const existingSet = new Set(existingIds);
  const year = new Date().getFullYear();

  for (let attempt = 0; attempt < 20; attempt += 1) {
    let suffix = '';
    if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
      const bytes = new Uint8Array(8);
      window.crypto.getRandomValues(bytes);
      suffix = Array.from(bytes)
        .map((byte) => ID_ALPHABET[byte % ID_ALPHABET.length])
        .join('');
    } else {
      for (let i = 0; i < 8; i += 1) {
        suffix += ID_ALPHABET[Math.floor(Math.random() * ID_ALPHABET.length)];
      }
    }

    const candidate = `EDU-${year}-${suffix}`;
    if (!existingSet.has(candidate)) {
      return candidate;
    }
  }

  return `EDU-${year}-${Date.now().toString(36).toUpperCase().slice(-8)}`;
}

/**
 * Formats an ISO timestamp for certificate display.
 */
export function formatCertificateDate(isoDate) {
  if (!isoDate) return '—';
  try {
    return new Intl.DateTimeFormat('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(isoDate));
  } catch {
    return '—';
  }
}

/**
 * Evaluates whether a student meets all EduMaster certificate requirements for a course.
 */
export function evaluateCertificateEligibility({
  isAuthenticated,
  course,
  enrollment,
  quizzes = [],
}) {
  const reasons = [];

  if (!isAuthenticated) {
    reasons.push('Log in to your student account.');
  }

  if (!course) {
    reasons.push('Valid course data is required.');
    return {
      eligible: false,
      reasons,
      lessonsCompleted: 0,
      totalLessons: 0,
      completionPercentage: 0,
      allLessonsCompleted: false,
      passedQuizCount: 0,
      hasPassedQuiz: false,
    };
  }

  const courseLessons = getCourseLessons(course);
  const validLessonIds = new Set(courseLessons.map((lesson) => lesson.lessonId));
  const totalLessons = courseLessons.length;

  const hasValidCurriculum = totalLessons > 0;
  const hasValidQuizzes = Array.isArray(quizzes) && quizzes.length > 0;

  if (!hasValidCurriculum) {
    reasons.push('Course curriculum has no lessons.');
  }
  if (!hasValidQuizzes) {
    reasons.push('Course has no valid quizzes.');
  }

  if (!enrollment) {
    reasons.push('Enroll in this course.');
    return {
      eligible: false,
      reasons,
      lessonsCompleted: 0,
      totalLessons,
      completionPercentage: 0,
      allLessonsCompleted: false,
      passedQuizCount: 0,
      hasPassedQuiz: false,
    };
  }

  const rawCompletedLessons = Array.isArray(enrollment.completedLessons)
    ? enrollment.completedLessons
    : [];
  const uniqueValidCompleted = Array.from(
    new Set(rawCompletedLessons.filter((id) => validLessonIds.has(id)))
  );

  const lessonsCompleted = uniqueValidCompleted.length;
  const completionPercentage = totalLessons > 0
    ? Math.round((lessonsCompleted / totalLessons) * 100)
    : 0;
  const allLessonsCompleted = hasValidCurriculum && lessonsCompleted === totalLessons;

  if (hasValidCurriculum && !allLessonsCompleted) {
    const remainingLessons = totalLessons - lessonsCompleted;
    reasons.push(
      `Complete ${remainingLessons} remaining ${
        remainingLessons === 1 ? 'lesson' : 'lessons'
      } (${lessonsCompleted}/${totalLessons}).`
    );
  }

  const courseQuizIds = new Set(quizzes.map((quiz) => quiz.quizId));
  const quizAttempts = Array.isArray(enrollment.quizAttempts)
    ? enrollment.quizAttempts
    : [];

  const passedQuizIds = new Set(
    quizAttempts
      .filter(
        (attempt) =>
          courseQuizIds.has(attempt.quizId) && attempt.status === 'passed'
      )
      .map((attempt) => attempt.quizId)
  );

  const passedQuizCount = passedQuizIds.size;
  const hasPassedQuiz = hasValidQuizzes && passedQuizCount >= 1;

  if (hasValidQuizzes && !hasPassedQuiz) {
    reasons.push('Pass at least 1 course quiz.');
  }

  const eligible = Boolean(
    isAuthenticated &&
      enrollment &&
      hasValidCurriculum &&
      hasValidQuizzes &&
      allLessonsCompleted &&
      hasPassedQuiz
  );

  return {
    eligible,
    reasons,
    lessonsCompleted,
    totalLessons,
    completionPercentage,
    allLessonsCompleted,
    passedQuizCount,
    hasPassedQuiz,
  };
}
