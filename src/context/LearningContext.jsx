import { useState } from 'react';
import {
  evaluateCertificateEligibility,
  generateUniqueCertificateId,
} from '../certificates/certificateUtils';
import { coursesData, getCourseLessons } from '../data/coursesData';
import { useAuth } from '../hooks/useAuth';
import { getQuizById, getQuizzesByCourseId } from '../quiz/quizData';
import { LearningContext } from './learningContextInstance';

const LEARNING_STORAGE_KEY = 'edumaster_learning_data';

const DEFAULT_NOTIFICATION_PREFS = {
  courseAnnouncements: true,
  learningReminders: true,
  quizResults: true,
  certificateAlerts: true,
  newCourses: true,
};

const DEFAULT_LEARNING_PREFS = {
  videoAutoplay: false,
  playbackSpeed: 1,
  learningReminder: 'daily',
  preferredLanguage: 'English',
};

function readLearningStore() {
  try {
    const raw = localStorage.getItem(LEARNING_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
      ? parsed
      : {};
  } catch {
    return {};
  }
}

function writeLearningStore(store) {
  try {
    localStorage.setItem(LEARNING_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota errors in frontend demo mode
  }
}

function getUserRecord(store, userKey) {
  if (!userKey || !store[userKey]) {
    return {
      enrollments: [],
      wishlist: [],
      certificates: [],
      notifications: [],
      notificationPreferences: { ...DEFAULT_NOTIFICATION_PREFS },
      learningPreferences: { ...DEFAULT_LEARNING_PREFS },
    };
  }
  const entry = store[userKey];
  return {
    enrollments: Array.isArray(entry.enrollments) ? entry.enrollments : [],
    wishlist: Array.isArray(entry.wishlist) ? entry.wishlist : [],
    certificates: Array.isArray(entry.certificates) ? entry.certificates : [],
    notifications: Array.isArray(entry.notifications) ? entry.notifications : [],
    notificationPreferences: {
      ...DEFAULT_NOTIFICATION_PREFS,
      ...(entry.notificationPreferences &&
      typeof entry.notificationPreferences === 'object'
        ? entry.notificationPreferences
        : {}),
    },
    learningPreferences: {
      ...DEFAULT_LEARNING_PREFS,
      ...(entry.learningPreferences &&
      typeof entry.learningPreferences === 'object'
        ? entry.learningPreferences
        : {}),
    },
  };
}

function buildNotification({ type, title, message }) {
  return {
    id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    type,
    title,
    message,
    createdAt: new Date().toISOString(),
    read: false,
  };
}

/**
 * Provides user-scoped enrollment, lesson progress, wishlist, quiz attempts, certificates,
 * preferences, and local notifications via LocalStorage.
 */
export function LearningProvider({ children }) {
  const { currentUser, isAuthenticated } = useAuth();
  const [learningStore, setLearningStore] = useState(() => readLearningStore());

  const userKey = isAuthenticated && currentUser
    ? currentUser.email || currentUser.id
    : null;

  const userRecord = getUserRecord(learningStore, userKey);

  const persistUserRecord = (updater) => {
    if (!userKey) return;
    setLearningStore((prevStore) => {
      const current = getUserRecord(prevStore, userKey);
      const updatedUserRecord = updater(current);
      const nextStore = {
        ...prevStore,
        [userKey]: updatedUserRecord,
      };
      writeLearningStore(nextStore);
      return nextStore;
    });
  };

  const isEnrolled = (courseId) =>
    userRecord.enrollments.some((item) => item.courseId === courseId);

  const getEnrollment = (courseId) =>
    userRecord.enrollments.find((item) => item.courseId === courseId) || null;

  const isInWishlist = (courseId) => userRecord.wishlist.includes(courseId);

  const getCompletedLessons = (courseId) => {
    const enrollment = getEnrollment(courseId);
    return Array.isArray(enrollment?.completedLessons)
      ? enrollment.completedLessons
      : [];
  };

  const isLessonCompleted = (courseId, lessonId) =>
    getCompletedLessons(courseId).includes(lessonId);

  const getInitialLessonId = (courseId) => {
    const course = coursesData.find((item) => item.id === courseId);
    const lessons = getCourseLessons(course);
    if (lessons.length === 0) return null;

    const enrollment = getEnrollment(courseId);
    const completed = Array.isArray(enrollment?.completedLessons)
      ? enrollment.completedLessons
      : [];
    const lastId = enrollment?.lastAccessedLessonId;

    if (
      lastId &&
      lessons.some((lesson) => lesson.lessonId === lastId) &&
      (!completed.includes(lastId) || completed.length === lessons.length)
    ) {
      return lastId;
    }

    const firstIncomplete = lessons.find(
      (lesson) => !completed.includes(lesson.lessonId)
    );
    return firstIncomplete ? firstIncomplete.lessonId : lessons[0].lessonId;
  };

  const enrollInCourse = (courseId) => {
    if (!userKey) {
      return {
        success: false,
        requiresAuth: true,
        message: 'Please log in to enroll in this course.',
      };
    }

    if (isEnrolled(courseId)) {
      return {
        success: false,
        alreadyEnrolled: true,
        message: 'You are already enrolled in this course.',
      };
    }

    const course = coursesData.find((item) => item.id === courseId);
    const firstLessonId = getCourseLessons(course)[0]?.lessonId || null;
    const nowIso = new Date().toISOString();

    persistUserRecord((current) => {
      if (current.enrollments.some((item) => item.courseId === courseId)) {
        return current;
      }

      const nextNotifications = current.notificationPreferences.courseAnnouncements
        ? [
            buildNotification({
              type: 'enrollment',
              title: 'Course Enrollment Confirmed',
              message: `You enrolled in "${course?.title || courseId}".`,
            }),
            ...current.notifications,
          ].slice(0, 30)
        : current.notifications;

      return {
        ...current,
        enrollments: [
          {
            courseId,
            enrolledAt: nowIso,
            lastAccessedAt: nowIso,
            progressPercent: 0,
            completedLectures: 0,
            completedLessons: [],
            lastAccessedLessonId: firstLessonId,
            quizAttempts: [],
          },
          ...current.enrollments,
        ],
        notifications: nextNotifications,
      };
    });

    return {
      success: true,
      message: 'Enrolled successfully! This course has been added to My Courses.',
    };
  };

  const setLastAccessedLesson = (courseId, lessonId) => {
    if (!userKey || !lessonId) return;
    persistUserRecord((current) => ({
      ...current,
      enrollments: current.enrollments.map((item) => {
        if (item.courseId !== courseId) return item;
        if (item.lastAccessedLessonId === lessonId) return item;
        return {
          ...item,
          lastAccessedLessonId: lessonId,
          lastAccessedAt: new Date().toISOString(),
        };
      }),
    }));
  };

  const markLessonCompleted = (courseId, lessonId) => {
    if (!userKey || !lessonId) {
      return { success: false, progressPercent: 0, allCompleted: false };
    }

    const course = coursesData.find((item) => item.id === courseId);
    const lessons = getCourseLessons(course);
    const totalLessons = lessons.length;
    const matchedLesson = lessons.find((item) => item.lessonId === lessonId);

    const currentEnrollment = getEnrollment(courseId);
    if (!currentEnrollment) {
      return { success: false, progressPercent: 0, allCompleted: false };
    }

    const existingCompleted = Array.isArray(currentEnrollment.completedLessons)
      ? currentEnrollment.completedLessons
      : [];

    if (existingCompleted.includes(lessonId)) {
      const existingPercent = totalLessons
        ? Math.round((existingCompleted.length / totalLessons) * 100)
        : currentEnrollment.progressPercent || 0;
      return {
        success: true,
        alreadyCompleted: true,
        progressPercent: existingPercent,
        allCompleted: existingPercent === 100,
      };
    }

    const nextCompleted = [...existingCompleted, lessonId];
    const nextPercent = totalLessons
      ? Math.round((nextCompleted.length / totalLessons) * 100)
      : 100;

    persistUserRecord((current) => {
      let alreadyRecorded = false;
      const updatedEnrollments = current.enrollments.map((item) => {
        if (item.courseId !== courseId) return item;
        const prevCompleted = Array.isArray(item.completedLessons)
          ? item.completedLessons
          : [];
        if (prevCompleted.includes(lessonId)) {
          alreadyRecorded = true;
          return item;
        }
        const updatedCompleted = [...prevCompleted, lessonId];
        const updatedPercent = totalLessons
          ? Math.round((updatedCompleted.length / totalLessons) * 100)
          : 100;
        return {
          ...item,
          completedLessons: updatedCompleted,
          completedLectures: updatedCompleted.length,
          progressPercent: updatedPercent,
          lastAccessedLessonId: lessonId,
          lastAccessedAt: new Date().toISOString(),
        };
      });

      const shouldNotify =
        !alreadyRecorded && current.notificationPreferences.learningReminders;

      const nextNotifications = shouldNotify
        ? [
            buildNotification({
              type: 'lesson',
              title: nextPercent === 100 ? 'Course Curriculum Completed' : 'Lesson Completed',
              message:
                nextPercent === 100
                  ? `You finished all lessons in "${course?.title || courseId}".`
                  : `Completed "${matchedLesson?.title || lessonId}" (${nextPercent}% overall).`,
            }),
            ...current.notifications,
          ].slice(0, 30)
        : current.notifications;

      return {
        ...current,
        enrollments: updatedEnrollments,
        notifications: nextNotifications,
      };
    });

    return {
      success: true,
      alreadyCompleted: false,
      progressPercent: nextPercent,
      allCompleted: nextPercent === 100,
    };
  };

  const updateCourseProgress = (courseId, nextPercent) => {
    if (!userKey) return;
    const clamped = Math.max(0, Math.min(100, Math.round(nextPercent)));
    const matchedCourse = coursesData.find((item) => item.id === courseId);
    const lessons = getCourseLessons(matchedCourse);
    const totalLessons = lessons.length;
    const completedCount = totalLessons
      ? Math.round((clamped / 100) * totalLessons)
      : 0;
    const nextCompletedLessons = lessons
      .slice(0, completedCount)
      .map((lesson) => lesson.lessonId);

    persistUserRecord((current) => ({
      ...current,
      enrollments: current.enrollments.map((item) =>
        item.courseId === courseId
          ? {
              ...item,
              progressPercent: clamped,
              completedLectures: completedCount,
              completedLessons: nextCompletedLessons,
              lastAccessedAt: new Date().toISOString(),
            }
          : item
      ),
    }));
  };

  const recordQuizAttempt = (courseId, attempt) => {
    if (!userKey || !courseId || !attempt?.quizId) {
      return { success: false };
    }
    if (!isEnrolled(courseId)) {
      return { success: false };
    }

    const quiz = getQuizById(attempt.quizId);
    const savedAttempt = {
      ...attempt,
      attemptedAt: attempt.attemptedAt || new Date().toISOString(),
    };

    persistUserRecord((current) => {
      const nextNotifications = current.notificationPreferences.quizResults
        ? [
            buildNotification({
              type: 'quiz',
              title: `Quiz ${savedAttempt.status === 'passed' ? 'Passed' : 'Completed'}`,
              message: `Scored ${savedAttempt.percentage}% (${savedAttempt.score}/${savedAttempt.totalMarks}) on "${
                quiz?.title || savedAttempt.quizId
              }".`,
            }),
            ...current.notifications,
          ].slice(0, 30)
        : current.notifications;

      return {
        ...current,
        enrollments: current.enrollments.map((item) => {
          if (item.courseId !== courseId) return item;
          const existingAttempts = Array.isArray(item.quizAttempts)
            ? item.quizAttempts
            : [];
          return {
            ...item,
            lastAccessedAt: savedAttempt.attemptedAt,
            quizAttempts: [...existingAttempts, savedAttempt],
          };
        }),
        notifications: nextNotifications,
      };
    });

    return { success: true, attempt: savedAttempt };
  };

  const getQuizAttempts = (quizId) => {
    if (!quizId) return [];
    const attempts = userRecord.enrollments.flatMap((enrollment) => {
      const list = Array.isArray(enrollment.quizAttempts)
        ? enrollment.quizAttempts
        : [];
      return list.filter((attempt) => attempt.quizId === quizId);
    });
    return [...attempts].sort(
      (a, b) => new Date(b.attemptedAt) - new Date(a.attemptedAt)
    );
  };

  const getLatestQuizAttempt = (quizId) => getQuizAttempts(quizId)[0] || null;

  const getBestQuizAttempt = (quizId) => {
    const attempts = getQuizAttempts(quizId);
    if (attempts.length === 0) return null;
    return attempts.reduce((best, current) =>
      current.percentage > best.percentage ? current : best
    );
  };

  const getCourseQuizSummary = (courseId) => {
    const courseQuizzes = getQuizzesByCourseId(courseId);
    const enrollment = getEnrollment(courseId);
    const attempts = Array.isArray(enrollment?.quizAttempts)
      ? enrollment.quizAttempts
      : [];

    const attemptedQuizIds = new Set(attempts.map((item) => item.quizId));
    const passedQuizIds = new Set(
      attempts
        .filter((item) => item.status === 'passed')
        .map((item) => item.quizId)
    );
    const sortedAttempts = [...attempts].sort(
      (a, b) => new Date(b.attemptedAt) - new Date(a.attemptedAt)
    );

    return {
      totalQuizzes: courseQuizzes.length,
      attemptedQuizzesCount: attemptedQuizIds.size,
      passedQuizzesCount: passedQuizIds.size,
      latestAttempt: sortedAttempts[0] || null,
    };
  };

  const getCertificates = () =>
    [...userRecord.certificates].sort(
      (a, b) => new Date(b.issuedAt) - new Date(a.issuedAt)
    );

  const getCertificateByCourseId = (courseId) =>
    userRecord.certificates.find((cert) => cert.courseId === courseId) || null;

  const hasCertificate = (courseId) =>
    Boolean(getCertificateByCourseId(courseId));

  const getCertificateById = (certificateId) =>
    userRecord.certificates.find((cert) => cert.certificateId === certificateId) ||
    null;

  const getCertificateAccessStatus = (certificateId) => {
    if (!certificateId) return 'not_found';
    if (getCertificateById(certificateId)) return 'owned';

    const existsInAnotherAccount = Object.entries(learningStore).some(
      ([storedKey, record]) =>
        storedKey !== userKey &&
        Array.isArray(record?.certificates) &&
        record.certificates.some((cert) => cert.certificateId === certificateId)
    );

    return existsInAnotherAccount ? 'forbidden' : 'not_found';
  };

  const isCertificateEligible = (courseId) => {
    const course = coursesData.find((item) => item.id === courseId) || null;
    const enrollment = getEnrollment(courseId);
    const quizzes = getQuizzesByCourseId(courseId);
    return evaluateCertificateEligibility({
      isAuthenticated,
      course,
      enrollment,
      quizzes,
    });
  };

  const generateCertificate = (courseId) => {
    if (!userKey || !currentUser) {
      return {
        success: false,
        message: 'You must be logged in to generate a certificate.',
      };
    }

    const existing = getCertificateByCourseId(courseId);
    if (existing) {
      return {
        success: true,
        alreadyExists: true,
        certificate: existing,
        message: 'Certificate already generated for this course.',
      };
    }

    const eligibility = isCertificateEligible(courseId);
    if (!eligibility.eligible) {
      return {
        success: false,
        reasons: eligibility.reasons,
        message: eligibility.reasons[0] || 'Course completion requirements not met yet.',
      };
    }

    const course = coursesData.find((item) => item.id === courseId);
    const enrollment = getEnrollment(courseId);
    const allExistingIds = Object.values(learningStore).flatMap((record) =>
      Array.isArray(record?.certificates)
        ? record.certificates.map((cert) => cert.certificateId)
        : []
    );

    const nowIso = new Date().toISOString();
    const newCertificate = {
      certificateId: generateUniqueCertificateId(allExistingIds),
      courseId: course.id,
      studentName: currentUser.fullName,
      courseTitle: course.title,
      instructorName: course.instructor,
      completedAt: enrollment?.lastAccessedAt || nowIso,
      issuedAt: nowIso,
      completedLessons: eligibility.lessonsCompleted,
      totalLessons: eligibility.totalLessons,
      completionPercentage: eligibility.completionPercentage,
    };

    persistUserRecord((current) => {
      if (current.certificates.some((cert) => cert.courseId === courseId)) {
        return current;
      }

      const nextNotifications = current.notificationPreferences.certificateAlerts
        ? [
            buildNotification({
              type: 'certificate',
              title: 'Certificate Issued',
              message: `Earned Certificate ${newCertificate.certificateId} for "${course.title}".`,
            }),
            ...current.notifications,
          ].slice(0, 30)
        : current.notifications;

      return {
        ...current,
        certificates: [newCertificate, ...current.certificates],
        notifications: nextNotifications,
      };
    });

    return {
      success: true,
      alreadyExists: false,
      certificate: newCertificate,
      message: 'Certificate generated successfully!',
    };
  };

  const toggleWishlist = (courseId) => {
    if (!userKey) {
      return {
        success: false,
        requiresAuth: true,
        message: 'Please log in to save courses to your wishlist.',
      };
    }

    const alreadySaved = isInWishlist(courseId);
    persistUserRecord((current) => {
      const exists = current.wishlist.includes(courseId);
      return {
        ...current,
        wishlist: exists
          ? current.wishlist.filter((id) => id !== courseId)
          : [courseId, ...current.wishlist],
      };
    });

    return {
      success: true,
      added: !alreadySaved,
      message: alreadySaved
        ? 'Course removed from your wishlist.'
        : 'Course added to your wishlist!',
    };
  };

  const removeFromWishlist = (courseId) => {
    if (!userKey) return;
    persistUserRecord((current) => ({
      ...current,
      wishlist: current.wishlist.filter((id) => id !== courseId),
    }));
  };

  const updateNotificationPreferences = (nextPrefs) => {
    if (!userKey) return { success: false };
    persistUserRecord((current) => ({
      ...current,
      notificationPreferences: {
        ...current.notificationPreferences,
        ...nextPrefs,
      },
    }));
    return { success: true, message: 'Notification preferences saved.' };
  };

  const updateLearningPreferences = (nextPrefs) => {
    if (!userKey) return { success: false };
    persistUserRecord((current) => ({
      ...current,
      learningPreferences: {
        ...current.learningPreferences,
        ...nextPrefs,
      },
    }));
    return { success: true, message: 'Learning preferences saved.' };
  };

  const markNotificationAsRead = (notificationId) => {
    if (!userKey || !notificationId) return;
    persistUserRecord((current) => ({
      ...current,
      notifications: current.notifications.map((item) =>
        item.id === notificationId ? { ...item, read: true } : item
      ),
    }));
  };

  const markAllNotificationsAsRead = () => {
    if (!userKey) return;
    persistUserRecord((current) => ({
      ...current,
      notifications: current.notifications.map((item) => ({
        ...item,
        read: true,
      })),
    }));
  };

  const clearAllNotifications = () => {
    if (!userKey) return;
    persistUserRecord((current) => ({
      ...current,
      notifications: [],
    }));
  };

  const addDemoReminderNotification = () => {
    if (!userKey) return { success: false };
    if (!userRecord.notificationPreferences.learningReminders) {
      return {
        success: false,
        message: 'Learning reminders are currently disabled in Notification Settings.',
      };
    }
    const cadence = userRecord.learningPreferences?.learningReminder || 'daily';
    if (cadence === 'off') {
      return {
        success: false,
        message: 'Learning reminder cadence is set to Off in Learning Preferences.',
      };
    }

    const cadenceLabel = cadence === 'weekly' ? 'Weekly' : 'Daily';
    persistUserRecord((current) => ({
      ...current,
      notifications: [
        buildNotification({
          type: 'reminder',
          title: `${cadenceLabel} Learning Reminder`,
          message:
            'Keep your streak going — review your next lesson or quiz in My Courses.',
        }),
        ...current.notifications,
      ].slice(0, 30),
    }));

    return { success: true, message: 'Demo learning reminder added.' };
  };

  const enrolledCourses = userRecord.enrollments
    .map((enrollment) => {
      const course = coursesData.find((item) => item.id === enrollment.courseId);
      if (!course) return null;
      const lessons = getCourseLessons(course);
      const completedLessons = Array.isArray(enrollment.completedLessons)
        ? enrollment.completedLessons
        : [];
      const totalLessonsCount = lessons.length;
      const derivedProgress =
        totalLessonsCount > 0 && completedLessons.length > 0
          ? Math.round((completedLessons.length / totalLessonsCount) * 100)
          : enrollment.progressPercent ?? 0;

      return {
        ...enrollment,
        completedLessons,
        quizAttempts: Array.isArray(enrollment.quizAttempts)
          ? enrollment.quizAttempts
          : [],
        totalLessonsCount,
        completedLessonsCount: completedLessons.length,
        progressPercent: derivedProgress,
        course,
      };
    })
    .filter(Boolean);

  const wishlistCourses = userRecord.wishlist
    .map((courseId) => coursesData.find((item) => item.id === courseId))
    .filter(Boolean);

  const allQuizAttempts = enrolledCourses
    .flatMap((entry) =>
      entry.quizAttempts.map((attempt) => ({
        ...attempt,
        course: entry.course,
        quiz: getQuizById(attempt.quizId),
      }))
    )
    .filter((item) => Boolean(item.quiz))
    .sort((a, b) => new Date(b.attemptedAt) - new Date(a.attemptedAt));

  const quizzesAttemptedCount = new Set(
    allQuizAttempts.map((item) => item.quizId)
  ).size;

  const quizzesPassedCount = new Set(
    allQuizAttempts
      .filter((item) => item.status === 'passed')
      .map((item) => item.quizId)
  ).size;

  const certificates = getCertificates();
  const notifications = [...userRecord.notifications].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );
  const unreadNotificationsCount = notifications.filter((item) => !item.read).length;

  const value = {
    enrollments: userRecord.enrollments,
    wishlistIds: userRecord.wishlist,
    enrolledCourses,
    wishlistCourses,
    certificates,
    allQuizAttempts,
    quizzesAttemptedCount,
    quizzesPassedCount,
    notifications,
    unreadNotificationsCount,
    notificationPreferences: userRecord.notificationPreferences,
    learningPreferences: userRecord.learningPreferences,
    isEnrolled,
    getEnrollment,
    isInWishlist,
    getCompletedLessons,
    isLessonCompleted,
    getInitialLessonId,
    enrollInCourse,
    setLastAccessedLesson,
    markLessonCompleted,
    updateCourseProgress,
    recordQuizAttempt,
    getQuizAttempts,
    getLatestQuizAttempt,
    getBestQuizAttempt,
    getCourseQuizSummary,
    getCertificates,
    getCertificateByCourseId,
    hasCertificate,
    getCertificateById,
    getCertificateAccessStatus,
    isCertificateEligible,
    generateCertificate,
    toggleWishlist,
    removeFromWishlist,
    updateNotificationPreferences,
    updateLearningPreferences,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    clearAllNotifications,
    addDemoReminderNotification,
  };

  return (
    <LearningContext.Provider value={value}>{children}</LearningContext.Provider>
  );
}
