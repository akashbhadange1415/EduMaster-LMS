export const dashboardStatsData = [
  {
    id: 'enrolled-courses',
    title: 'Enrolled Courses',
    value: '4',
    description: 'Sample active enrollments',
    iconKey: 'enrolled',
    accentColor: '#2563eb',
    bgTint: '#eff6ff',
  },
  {
    id: 'completed-courses',
    title: 'Completed Courses',
    value: '1',
    description: 'Sample finished course',
    iconKey: 'completed',
    accentColor: '#059669',
    bgTint: '#ecfdf5',
  },
  {
    id: 'learning-hours',
    title: 'Learning Hours',
    value: '38.5h',
    description: 'Sample study time logged',
    iconKey: 'hours',
    accentColor: '#7c3aed',
    bgTint: '#f5f3ff',
  },
  {
    id: 'certificates-earned',
    title: 'Certificates Earned',
    value: '1',
    description: 'Sample completion award',
    iconKey: 'certificates',
    accentColor: '#d97706',
    bgTint: '#fffbeb',
  },
];

export const courseProgressData = [
  {
    courseId: 'course-1',
    progressPercent: 72,
    completedLectures: 106,
    lastAccessed: '2 hours ago',
    nextLesson: 'React Router Multi-Page Navigation',
  },
  {
    courseId: 'course-3',
    progressPercent: 100,
    completedLectures: 112,
    lastAccessed: 'Yesterday',
    nextLesson: 'Course Completed — Review Capstone',
  },
  {
    courseId: 'course-4',
    progressPercent: 45,
    completedLectures: 62,
    lastAccessed: '3 days ago',
    nextLesson: 'Decision Trees and Random Forests',
  },
  {
    courseId: 'course-5',
    progressPercent: 28,
    completedLectures: 25,
    lastAccessed: '5 days ago',
    nextLesson: 'Mastering Auto Layout and Constraints',
  },
];

export const continueLearningData = [
  {
    courseId: 'course-1',
    lastAccessed: 'Accessed 2 hours ago',
    progressPercent: 72,
    currentModule: 'Module 3: React Application Architecture',
  },
  {
    courseId: 'course-4',
    lastAccessed: 'Accessed 3 days ago',
    progressPercent: 45,
    currentModule: 'Module 2: Supervised Machine Learning Models',
  },
  {
    courseId: 'course-5',
    lastAccessed: 'Accessed 5 days ago',
    progressPercent: 28,
    currentModule: 'Module 2: Figma Components & Design Systems',
  },
];

export const recentActivitiesData = [
  {
    id: 'act-1',
    type: 'video',
    title: 'Watched a video lecture',
    description: 'Completed "ES6+ Syntax, Array Methods, and State Patterns" in Complete Full-Stack Web Development Bootcamp.',
    timestamp: 'Today, 6:40 PM',
  },
  {
    id: 'act-2',
    type: 'lesson',
    title: 'Completed a lesson',
    description: 'Finished "Handling Missing Values and Outliers" in Data Science & Machine Learning Foundations.',
    timestamp: 'Yesterday, 8:15 PM',
  },
  {
    id: 'act-3',
    type: 'quiz',
    title: 'Completed a quiz',
    description: 'Scored 90% on the Python File Automation Practice Quiz.',
    timestamp: '2 days ago',
  },
  {
    id: 'act-4',
    type: 'certificate',
    title: 'Earned a certificate',
    description: 'Sample certificate unlocked for Python Programming A-Z: Automation & Real Projects.',
    timestamp: '3 days ago',
  },
  {
    id: 'act-5',
    type: 'started',
    title: 'Started a new course',
    description: 'Enrolled in Modern UI/UX Design Systems with Figma (demo preview).',
    timestamp: '5 days ago',
  },
];

export const weeklyLearningData = {
  totalHours: 11.5,
  completedCourses: 1,
  ongoingCourses: 3,
  dailyHours: [
    { day: 'Mon', hours: 1.5 },
    { day: 'Tue', hours: 2.0 },
    { day: 'Wed', hours: 1.0 },
    { day: 'Thu', hours: 2.5 },
    { day: 'Fri', hours: 1.5 },
    { day: 'Sat', hours: 2.0 },
    { day: 'Sun', hours: 1.0 },
  ],
};

export const dashboardSidebarItems = [
  { id: 'dashboard', label: 'Dashboard', iconKey: 'dashboard', to: '/dashboard', phaseNote: null },
  {
    id: 'my-courses',
    label: 'My Courses',
    iconKey: 'courses',
    to: '/dashboard/my-courses',
    phaseNote: null,
  },
  {
    id: 'wishlist',
    label: 'Wishlist',
    iconKey: 'wishlist',
    to: '/dashboard/wishlist',
    phaseNote: null,
  },
  {
    id: 'certificates',
    label: 'Certificates',
    iconKey: 'certificates',
    to: '/dashboard/certificates',
    phaseNote: null,
  },
  {
    id: 'profile',
    label: 'My Profile',
    to: '/dashboard/profile',
    iconKey: 'profile',
  },
  {
    id: 'settings',
    label: 'Settings',
    to: '/dashboard/settings',
    iconKey: 'settings',
  },
];
