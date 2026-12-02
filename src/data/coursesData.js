export const coursesData = [
  {
    id: 'course-1',
    title: 'Complete Full-Stack Web Development Bootcamp',
    instructor: 'Sarah Jenkins',
    category: 'Web Development',
    image: '/images/course-web-dev.jpg',
    rating: 4.8,
    reviewsCount: 3420,
    students: 24850,
    level: 'Beginner',
    price: 89.99,
    discountedPrice: 19.99,
    badge: 'Bestseller',
    duration: '32h 45m',
    lectures: 148,
    description:
      'Learn HTML5, CSS3, modern JavaScript, React, and responsive architecture by building real-world web applications.',
    whatYouWillLearn: [
      'Build responsive, accessible websites with HTML5, CSS3, and Bootstrap 5',
      'Master modern JavaScript (ES6+), DOM manipulation, and asynchronous flows',
      'Create interactive single-page applications using React functional components and hooks',
      'Structure clean frontend projects using modular CSS and client-side routing',
    ],
    requirements: [
      'A computer with Windows, macOS, or Linux and internet access',
      'No prior coding experience required — everything starts from fundamentals',
      'Basic familiarity with using a web browser and installing software',
    ],
    curriculum: [
      {
        sectionId: 'section-1',
        sectionTitle: 'Web Foundations & Semantic HTML5',
        lecturesCount: 28,
        duration: '5h 20m',
        lessons: [
          {
            lessonId: 'lesson-1',
            title: 'How the Web Works & Setting Up VS Code',
            duration: '06:40',
            description:
              'Understand HTTP, browsers, and configure a productive VS Code workspace for web development.',
          },
          {
            lessonId: 'lesson-2',
            title: 'Semantic HTML5 Elements and Accessibility',
            duration: '09:15',
            description:
              'Structure pages with semantic landmarks, headings, and accessible ARIA attributes.',
          },
          {
            lessonId: 'lesson-3',
            title: 'Forms, Inputs, and Native Validation',
            duration: '11:25',
            description:
              'Build user-friendly HTML forms with built-in input types and validation feedback.',
          },
        ],
      },
      {
        sectionId: 'section-2',
        sectionTitle: 'Modern CSS3, Flexbox, Grid & Bootstrap 5',
        lecturesCount: 42,
        duration: '9h 15m',
        lessons: [
          {
            lessonId: 'lesson-4',
            title: 'CSS Box Model, Custom Properties, and Cascade',
            duration: '10:10',
            description:
              'Master spacing, CSS variables, specificity, and maintainable stylesheet patterns.',
          },
          {
            lessonId: 'lesson-5',
            title: 'Responsive Layouts with Flexbox and CSS Grid',
            duration: '12:45',
            description:
              'Design flexible multi-column layouts that adapt seamlessly across screen sizes.',
          },
          {
            lessonId: 'lesson-6',
            title: 'Rapid UI Prototyping with Bootstrap 5 Components',
            duration: '11:30',
            description:
              'Combine Bootstrap 5 grid utilities and components with clean custom styling.',
          },
        ],
      },
      {
        sectionId: 'section-3',
        sectionTitle: 'JavaScript & React Application Architecture',
        lecturesCount: 78,
        duration: '18h 10m',
        lessons: [
          {
            lessonId: 'lesson-7',
            title: 'ES6+ Syntax, Array Methods, and State Patterns',
            duration: '13:20',
            description:
              'Use destructuring, map/filter, arrow functions, and immutable state updates.',
          },
          {
            lessonId: 'lesson-8',
            title: 'React Components, Props, State, and Effects',
            duration: '14:50',
            description:
              'Create reusable functional React components powered by hooks and clean data flow.',
          },
          {
            lessonId: 'lesson-9',
            title: 'Multi-Page Navigation with React Router DOM',
            duration: '12:15',
            description:
              'Configure nested routes, dynamic parameters, and protected views in React.',
          },
        ],
      },
    ],
  },
  {
    id: 'course-2',
    title: 'Java Programming Masterclass: Core to Spring Boot',
    instructor: 'David Kulkarni',
    category: 'Java Programming',
    image: '/images/course-java.jpg',
    rating: 4.7,
    reviewsCount: 2150,
    students: 16400,
    level: 'Intermediate',
    price: 94.99,
    discountedPrice: 22.99,
    badge: 'Popular',
    duration: '29h 10m',
    lectures: 126,
    description:
      'Master object-oriented programming, collections, multithreading, and enterprise software architecture in Java.',
    whatYouWillLearn: [
      'Write clean, maintainable object-oriented Java using SOLID principles',
      'Use Java Collections, Streams, and Lambdas effectively in production code',
      'Handle exceptions, file I/O, and concurrent execution safely',
      'Understand layered enterprise service design and dependency injection concepts',
    ],
    requirements: [
      'Basic programming familiarity in any language is helpful',
      'Java Development Kit (JDK 17+) installed on your system',
      'Willingness to practice coding exercises after each section',
    ],
    curriculum: [
      {
        sectionId: 'section-1',
        sectionTitle: 'Core Java & Object-Oriented Design',
        lecturesCount: 40,
        duration: '8h 40m',
        lessons: [
          {
            lessonId: 'lesson-1',
            title: 'JDK Setup, Data Types, and Control Flow',
            duration: '08:20',
            description:
              'Configure JDK 17+ and write strongly typed Java programs with clean control structures.',
          },
          {
            lessonId: 'lesson-2',
            title: 'Classes, Inheritance, Polymorphism, and Interfaces',
            duration: '12:40',
            description:
              'Model real-world entities using encapsulation, inheritance, and interface contracts.',
          },
          {
            lessonId: 'lesson-3',
            title: 'Generics and Clean Package Organization',
            duration: '09:50',
            description:
              'Write type-safe generic classes and organize modular Java packages cleanly.',
          },
        ],
      },
      {
        sectionId: 'section-2',
        sectionTitle: 'Collections, Streams & Concurrency',
        lecturesCount: 46,
        duration: '10h 30m',
        lessons: [
          {
            lessonId: 'lesson-4',
            title: 'Lists, Sets, Maps, and HashCode Contracts',
            duration: '11:15',
            description:
              'Select the right collection structure and implement equals/hashCode properly.',
          },
          {
            lessonId: 'lesson-5',
            title: 'Functional Programming with Java Streams API',
            duration: '13:05',
            description:
              'Process collections declaratively using map, filter, collect, and method references.',
          },
          {
            lessonId: 'lesson-6',
            title: 'Threads, Executors, and Synchronization',
            duration: '14:20',
            description:
              'Run concurrent workloads safely with ExecutorService and thread-safe primitives.',
          },
        ],
      },
      {
        sectionId: 'section-3',
        sectionTitle: 'Enterprise Architecture & Spring Concepts',
        lecturesCount: 40,
        duration: '10h 00m',
        lessons: [
          {
            lessonId: 'lesson-7',
            title: 'Dependency Injection and Inversion of Control',
            duration: '10:45',
            description:
              'Decouple application layers using constructor injection and Spring bean lifecycles.',
          },
          {
            lessonId: 'lesson-8',
            title: 'Designing Clean Domain Models and Services',
            duration: '12:10',
            description:
              'Separate business rules, DTOs, and repository abstractions cleanly.',
          },
          {
            lessonId: 'lesson-9',
            title: 'Unit Testing Strategies with JUnit',
            duration: '11:00',
            description:
              'Write deterministic JUnit 5 tests with assertions and clear test fixtures.',
          },
        ],
      },
    ],
  },
  {
    id: 'course-3',
    title: 'Python Programming A-Z: Automation & Real Projects',
    instructor: 'Elena Rostova',
    category: 'Python Programming',
    image: '/images/course-python.jpg',
    rating: 4.9,
    reviewsCount: 4180,
    students: 31200,
    level: 'Beginner',
    price: 84.99,
    discountedPrice: 17.99,
    badge: 'Highest Rated',
    duration: '24h 30m',
    lectures: 112,
    description:
      'Write clean Python code from scratch and automate repetitive workflows, file handling, and problem-solving tasks.',
    whatYouWillLearn: [
      'Understand Python syntax, variables, loops, functions, and data structures',
      'Automate file renaming, CSV/JSON processing, and report generation',
      'Apply object-oriented programming and modular script design in Python',
      'Debug Python programs confidently and write clean PEP 8 compliant code',
    ],
    requirements: [
      'No prior programming knowledge needed',
      'Any modern Windows, macOS, or Linux computer',
    ],
    curriculum: [
      {
        sectionId: 'section-1',
        sectionTitle: 'Python Fundamentals & Data Structures',
        lecturesCount: 38,
        duration: '7h 45m',
        lessons: [
          {
            lessonId: 'lesson-1',
            title: 'Installing Python & Writing Your First Script',
            duration: '06:15',
            description:
              'Set up Python 3, run interactive scripts, and understand clean indentation.',
          },
          {
            lessonId: 'lesson-2',
            title: 'Lists, Tuples, Dictionaries, and Sets',
            duration: '11:30',
            description:
              'Store, index, slice, and iterate across core Python data collections.',
          },
          {
            lessonId: 'lesson-3',
            title: 'Functions, Scope, and Error Handling',
            duration: '10:20',
            description:
              'Write reusable functions and catch exceptions cleanly with try/except.',
          },
        ],
      },
      {
        sectionId: 'section-2',
        sectionTitle: 'File Automation & Working with JSON/CSV',
        lecturesCount: 40,
        duration: '8h 55m',
        lessons: [
          {
            lessonId: 'lesson-4',
            title: 'Automating Directory Cleanup with pathlib',
            duration: '09:45',
            description:
              'Traverse folders, rename batches of files, and organize downloads automatically.',
          },
          {
            lessonId: 'lesson-5',
            title: 'Reading and Transforming CSV Reports',
            duration: '12:00',
            description:
              'Parse spreadsheet exports, filter rows, and generate summary CSV files.',
          },
          {
            lessonId: 'lesson-6',
            title: 'Parsing Structured JSON Configurations',
            duration: '09:10',
            description:
              'Load, validate, and serialize structured JSON data in Python scripts.',
          },
        ],
      },
      {
        sectionId: 'section-3',
        sectionTitle: 'Object-Oriented Python & Capstone Projects',
        lecturesCount: 34,
        duration: '7h 50m',
        lessons: [
          {
            lessonId: 'lesson-7',
            title: 'Classes, Methods, and Inheritance',
            duration: '11:40',
            description:
              'Structure larger Python tools using dataclasses and clean inheritance.',
          },
          {
            lessonId: 'lesson-8',
            title: 'Building a CLI Task Tracker',
            duration: '13:15',
            description:
              'Combine file persistence and command-line arguments in a practical project.',
          },
          {
            lessonId: 'lesson-9',
            title: 'Packaging and Testing Your Python Scripts',
            duration: '10:35',
            description:
              'Add pytest unit tests and organize reusable Python modules cleanly.',
          },
        ],
      },
    ],
  },
  {
    id: 'course-4',
    title: 'Data Science & Machine Learning Foundations',
    instructor: 'Dr. Marcus Chen',
    category: 'Data Science',
    image: '/images/course-data-science.jpg',
    rating: 4.8,
    reviewsCount: 1890,
    students: 14750,
    level: 'Intermediate',
    price: 99.99,
    discountedPrice: 24.99,
    badge: 'Bestseller',
    duration: '34h 15m',
    lectures: 138,
    description:
      'Explore statistical analysis, data visualization, and supervised machine learning models with hands-on datasets.',
    whatYouWillLearn: [
      'Perform exploratory data analysis and feature engineering on real datasets',
      'Build linear regression, classification, and decision tree models',
      'Evaluate model performance using cross-validation and precision/recall metrics',
      'Communicate analytical insights clearly through clean visualizations',
    ],
    requirements: [
      'Basic familiarity with Python syntax and high-school algebra',
      'Curiosity about working with data and analytical reasoning',
    ],
    curriculum: [
      {
        sectionId: 'section-1',
        sectionTitle: 'Statistics & Exploratory Data Analysis',
        lecturesCount: 44,
        duration: '10h 20m',
        lessons: [
          {
            lessonId: 'lesson-1',
            title: 'Distributions, Variance, and Hypothesis Testing',
            duration: '10:50',
            description:
              'Interpret mean, median, standard deviation, p-values, and confidence intervals.',
          },
          {
            lessonId: 'lesson-2',
            title: 'Handling Missing Values and Outliers',
            duration: '09:35',
            description:
              'Clean real-world tabular datasets safely without introducing data leakage.',
          },
          {
            lessonId: 'lesson-3',
            title: 'Visual Storytelling with Charts',
            duration: '08:55',
            description:
              'Choose histograms, box plots, and scatter plots to reveal trends quickly.',
          },
        ],
      },
      {
        sectionId: 'section-2',
        sectionTitle: 'Supervised Machine Learning Models',
        lecturesCount: 54,
        duration: '14h 10m',
        lessons: [
          {
            lessonId: 'lesson-4',
            title: 'Linear and Logistic Regression Intuition',
            duration: '12:30',
            description:
              'Understand cost functions, coefficients, and binary probability thresholds.',
          },
          {
            lessonId: 'lesson-5',
            title: 'Decision Trees and Random Forests',
            duration: '13:45',
            description:
              'Compare single tree splits with bagged ensemble predictions.',
          },
          {
            lessonId: 'lesson-6',
            title: 'Train/Test Splits and Avoiding Overfitting',
            duration: '10:15',
            description:
              'Apply k-fold cross-validation and regularization to generalize reliably.',
          },
        ],
      },
      {
        sectionId: 'section-3',
        sectionTitle: 'Model Evaluation & Applied Case Studies',
        lecturesCount: 40,
        duration: '9h 45m',
        lessons: [
          {
            lessonId: 'lesson-7',
            title: 'Confusion Matrices, ROC-AUC, and F1 Scores',
            duration: '11:20',
            description:
              'Evaluate imbalanced classifiers using precision, recall, and ROC curves.',
          },
          {
            lessonId: 'lesson-8',
            title: 'Feature Scaling and Pipelines',
            duration: '09:40',
            description:
              'Chain preprocessing transformers and estimators inside reproducible pipelines.',
          },
          {
            lessonId: 'lesson-9',
            title: 'End-to-End Housing Price Prediction Project',
            duration: '15:00',
            description:
              'Walk through feature selection, baseline modeling, and error analysis.',
          },
        ],
      },
    ],
  },
  {
    id: 'course-5',
    title: 'Modern UI/UX Design Systems with Figma',
    instructor: 'Maya Lin',
    category: 'UI/UX Design',
    image: '/images/course-ui-ux.jpg',
    rating: 4.7,
    reviewsCount: 1540,
    students: 11920,
    level: 'Beginner',
    price: 74.99,
    discountedPrice: 16.99,
    badge: 'New',
    duration: '19h 40m',
    lectures: 88,
    description:
      'Design intuitive user journeys, reusable component libraries, and interactive prototypes using modern UI/UX principles.',
    whatYouWillLearn: [
      'Apply typography, visual hierarchy, color contrast, and spacing grids',
      'Create scalable Figma component libraries with Auto Layout and variants',
      'Design responsive web and mobile interfaces from wireframe to prototype',
      'Prepare clean developer handoff specifications',
    ],
    requirements: [
      'No previous design software experience required',
      'A free Figma account in any modern web browser',
    ],
    curriculum: [
      {
        sectionId: 'section-1',
        sectionTitle: 'Visual Design Principles & Grid Systems',
        lecturesCount: 26,
        duration: '5h 30m',
        lessons: [
          {
            lessonId: 'lesson-1',
            title: 'Typography Pairing and Hierarchy',
            duration: '07:45',
            description:
              'Establish readable type scales, line heights, and visual scannability.',
          },
          {
            lessonId: 'lesson-2',
            title: 'Accessible Color Systems and Contrast',
            duration: '09:20',
            description:
              'Build balanced brand palettes that pass WCAG contrast ratios.',
          },
          {
            lessonId: 'lesson-3',
            title: '8pt Spacing Grids and Responsive Breakpoints',
            duration: '10:05',
            description:
              'Align layouts systematically across desktop, tablet, and mobile viewports.',
          },
        ],
      },
      {
        sectionId: 'section-2',
        sectionTitle: 'Figma Components & Design Systems',
        lecturesCount: 34,
        duration: '7h 50m',
        lessons: [
          {
            lessonId: 'lesson-4',
            title: 'Mastering Auto Layout and Constraints',
            duration: '12:15',
            description:
              'Create fluid cards and navigation bars that resize automatically.',
          },
          {
            lessonId: 'lesson-5',
            title: 'Building Button, Card, and Input Variants',
            duration: '11:30',
            description:
              'Organize interactive states such as hover, focus, and disabled variants.',
          },
          {
            lessonId: 'lesson-6',
            title: 'Design Tokens for Color and Spacing',
            duration: '09:50',
            description:
              'Standardize semantic tokens so design and frontend code stay aligned.',
          },
        ],
      },
      {
        sectionId: 'section-3',
        sectionTitle: 'Interactive Prototyping & Handoff',
        lecturesCount: 28,
        duration: '6h 20m',
        lessons: [
          {
            lessonId: 'lesson-7',
            title: 'Clickable Flows and Micro-Interactions',
            duration: '10:40',
            description:
              'Connect multi-screen user journeys for stakeholder and usability demos.',
          },
          {
            lessonId: 'lesson-8',
            title: 'Responsive Review Across Desktop and Mobile',
            duration: '08:55',
            description:
              'Audit overflow, tap targets, and spacing consistency across breakpoints.',
          },
          {
            lessonId: 'lesson-9',
            title: 'Organizing Files for Engineering Teams',
            duration: '09:15',
            description:
              'Document specs, redlines, and exportable assets cleanly for handoff.',
          },
        ],
      },
    ],
  },
  {
    id: 'course-6',
    title: 'Digital Marketing Strategy, SEO & Analytics',
    instructor: 'Liam O’Connor',
    category: 'Digital Marketing',
    image: '/images/course-marketing.jpg',
    rating: 4.6,
    reviewsCount: 1260,
    students: 9840,
    level: 'Beginner',
    price: 0,
    discountedPrice: 0,
    badge: 'Free Course',
    duration: '14h 20m',
    lectures: 64,
    description:
      'Build high-converting marketing campaigns with search engine optimization, content planning, and performance analytics.',
    whatYouWillLearn: [
      'Conduct keyword research and optimize landing pages for organic search',
      'Plan multi-channel content calendars tailored to target audiences',
      'Measure traffic sources, conversion funnels, and campaign ROI',
      'Write clear, persuasive copy for web pages and email campaigns',
    ],
    requirements: [
      'No marketing background required',
      'Interest in growing digital products, brands, or online businesses',
    ],
    curriculum: [
      {
        sectionId: 'section-1',
        sectionTitle: 'Digital Marketing Foundations & Buyer Personas',
        lecturesCount: 20,
        duration: '4h 15m',
        lessons: [
          {
            lessonId: 'lesson-1',
            title: 'Mapping the Customer Journey Funnel',
            duration: '06:50',
            description:
              'Understand awareness, consideration, conversion, and retention touchpoints.',
          },
          {
            lessonId: 'lesson-2',
            title: 'Defining Audience Personas and Messaging',
            duration: '08:15',
            description:
              'Identify customer pain points and craft clear value propositions.',
          },
          {
            lessonId: 'lesson-3',
            title: 'Channel Selection for Sustainable Growth',
            duration: '07:40',
            description:
              'Balance organic search, content, email, and paid acquisition channels.',
          },
        ],
      },
      {
        sectionId: 'section-2',
        sectionTitle: 'Search Engine Optimization (SEO) Essentials',
        lecturesCount: 24,
        duration: '5h 35m',
        lessons: [
          {
            lessonId: 'lesson-4',
            title: 'Search Intent & Keyword Research Frameworks',
            duration: '10:30',
            description:
              'Discover high-intent topics and evaluate keyword competitiveness.',
          },
          {
            lessonId: 'lesson-5',
            title: 'On-Page SEO Structure and Metadata',
            duration: '09:15',
            description:
              'Optimize headings, title tags, meta descriptions, and internal links.',
          },
          {
            lessonId: 'lesson-6',
            title: 'Technical Site Health and Core Web Vitals',
            duration: '08:45',
            description:
              'Improve crawlability, page speed, and mobile usability signals.',
          },
        ],
      },
      {
        sectionId: 'section-3',
        sectionTitle: 'Analytics & Campaign Optimization',
        lecturesCount: 20,
        duration: '4h 30m',
        lessons: [
          {
            lessonId: 'lesson-7',
            title: 'Tracking Acquisition, Engagement, and Conversions',
            duration: '09:50',
            description:
              'Set up goal tracking to measure which campaigns drive real outcomes.',
          },
          {
            lessonId: 'lesson-8',
            title: 'A/B Testing Headlines and Calls to Action',
            duration: '08:25',
            description:
              'Design controlled landing page experiments to lift conversion rates.',
          },
          {
            lessonId: 'lesson-9',
            title: 'Building Monthly Performance Reports',
            duration: '07:55',
            description:
              'Summarize traffic, cost per acquisition, and actionable next steps.',
          },
        ],
      },
    ],
  },
  {
    id: 'course-7',
    title: 'React.js & Modern Frontend Architecture',
    instructor: 'Alex Rivera',
    category: 'Web Development',
    image: '/images/course-web-dev.jpg',
    rating: 4.9,
    reviewsCount: 2790,
    students: 19300,
    level: 'Intermediate',
    price: 92.99,
    discountedPrice: 21.99,
    badge: 'Bestseller',
    duration: '26h 50m',
    lectures: 118,
    description:
      'Build scalable single-page applications using React hooks, Context API, React Router, and modular CSS architecture.',
    whatYouWillLearn: [
      'Architect reusable React components with clean state ownership',
      'Manage global application state with Context API and custom hooks',
      'Implement dynamic routing, URL parameters, and protected route patterns',
      'Optimize React rendering performance and bundle structure with Vite',
    ],
    requirements: [
      'Solid understanding of HTML, CSS, and JavaScript ES6+',
      'Basic familiarity with React components and JSX',
    ],
    curriculum: [
      {
        sectionId: 'section-1',
        sectionTitle: 'Component Composition & Custom Hooks',
        lecturesCount: 38,
        duration: '8h 40m',
        lessons: [
          {
            lessonId: 'lesson-1',
            title: 'Thinking in Component Boundaries',
            duration: '09:10',
            description:
              'Split complex UI screens into focused, reusable React components.',
          },
          {
            lessonId: 'lesson-2',
            title: 'Building Reusable Custom Hooks',
            duration: '11:45',
            description:
              'Extract shared state and browser storage logic into clean custom hooks.',
          },
          {
            lessonId: 'lesson-3',
            title: 'Derived State vs Effect Synchronization',
            duration: '10:30',
            description:
              'Avoid redundant state and cascading re-renders in modern React.',
          },
        ],
      },
      {
        sectionId: 'section-2',
        sectionTitle: 'Routing, Filtering & State Management',
        lecturesCount: 44,
        duration: '10h 15m',
        lessons: [
          {
            lessonId: 'lesson-4',
            title: 'Dynamic Routes and URL Search Params',
            duration: '12:00',
            description:
              'Keep filter and search state shareable using React Router search params.',
          },
          {
            lessonId: 'lesson-5',
            title: 'Context API Providers Without Unnecessary Re-renders',
            duration: '13:15',
            description:
              'Structure Auth and Learning contexts cleanly across feature modules.',
          },
          {
            lessonId: 'lesson-6',
            title: 'LocalStorage Persistence Patterns',
            duration: '09:50',
            description:
              'Persist client-side state safely with defensive JSON parsing.',
          },
        ],
      },
      {
        sectionId: 'section-3',
        sectionTitle: 'Performance & Production Readiness',
        lecturesCount: 36,
        duration: '7h 55m',
        lessons: [
          {
            lessonId: 'lesson-7',
            title: 'Code Splitting with React.lazy',
            duration: '10:20',
            description:
              'Reduce initial bundle size by lazy-loading secondary route views.',
          },
          {
            lessonId: 'lesson-8',
            title: 'Clean Error Boundaries and Empty States',
            duration: '08:40',
            description:
              'Handle missing data and invalid route parameters gracefully.',
          },
          {
            lessonId: 'lesson-9',
            title: 'Production Builds and Deployment Checklist',
            duration: '09:25',
            description:
              'Audit Vite production bundles, linting, and responsive layouts.',
          },
        ],
      },
    ],
  },
  {
    id: 'course-8',
    title: 'Java Data Structures & Algorithms Interview Prep',
    instructor: 'Priya Nair',
    category: 'Java Programming',
    image: '/images/course-java.jpg',
    rating: 4.3,
    reviewsCount: 1680,
    students: 13250,
    level: 'Advanced',
    price: 88.99,
    discountedPrice: 20.99,
    badge: null,
    duration: '27h 15m',
    lectures: 110,
    description:
      'Strengthen algorithmic problem-solving using trees, graphs, dynamic programming, and complexity analysis in Java.',
    whatYouWillLearn: [
      'Analyze time and space complexity using Big-O notation accurately',
      'Implement linked lists, stacks, queues, heaps, trees, and graphs in Java',
      'Recognize sliding window, two-pointer, BFS/DFS, and DP problem patterns',
      'Communicate trade-offs clearly during technical coding interviews',
    ],
    requirements: [
      'Strong grasp of Core Java syntax, loops, and object-oriented basics',
      'Familiarity with recursion fundamentals',
    ],
    curriculum: [
      {
        sectionId: 'section-1',
        sectionTitle: 'Complexity Analysis, Arrays & Linked Structures',
        lecturesCount: 34,
        duration: '8h 05m',
        lessons: [
          {
            lessonId: 'lesson-1',
            title: 'Big-O Time and Space Analysis',
            duration: '08:50',
            description:
              'Evaluate algorithm scaling and amortized complexity across data structures.',
          },
          {
            lessonId: 'lesson-2',
            title: 'Two Pointers and Sliding Window Patterns',
            duration: '12:20',
            description:
              'Solve subarray and string window problems in linear time.',
          },
          {
            lessonId: 'lesson-3',
            title: 'Linked Lists, Stacks, and Monotonic Queues',
            duration: '11:40',
            description:
              'Implement pointer reversal, cycle detection, and next-greater-element patterns.',
          },
        ],
      },
      {
        sectionId: 'section-2',
        sectionTitle: 'Trees, Heaps & Graph Traversal',
        lecturesCount: 40,
        duration: '10h 10m',
        lessons: [
          {
            lessonId: 'lesson-4',
            title: 'Binary Trees, BSTs, and Tree Traversals',
            duration: '13:10',
            description:
              'Master preorder, inorder, postorder, and level-order tree algorithms.',
          },
          {
            lessonId: 'lesson-5',
            title: 'Priority Queues and Top-K Problems',
            duration: '10:35',
            description:
              'Use Java PriorityQueue min/max heaps for streaming and scheduling tasks.',
          },
          {
            lessonId: 'lesson-6',
            title: 'BFS, DFS, Topological Sort, and Shortest Paths',
            duration: '14:45',
            description:
              'Model adjacency lists and solve connectivity and pathfinding questions.',
          },
        ],
      },
      {
        sectionId: 'section-3',
        sectionTitle: 'Dynamic Programming & Mock Interviews',
        lecturesCount: 36,
        duration: '9h 00m',
        lessons: [
          {
            lessonId: 'lesson-7',
            title: 'Memoization vs Tabulation Strategies',
            duration: '11:55',
            description:
              'Identify overlapping subproblems and convert recursion into DP tables.',
          },
          {
            lessonId: 'lesson-8',
            title: 'Classic Knapsack and Sequence DP Problems',
            duration: '14:15',
            description:
              'Solve subset sum, coin change, and longest common subsequence.',
          },
          {
            lessonId: 'lesson-9',
            title: 'Timed Problem Walkthroughs',
            duration: '12:30',
            description:
              'Practice explaining edge cases, invariants, and complexity out loud.',
          },
        ],
      },
    ],
  },
  {
    id: 'course-9',
    title: 'Python for Data Analysis with Pandas & NumPy',
    instructor: 'Hannah Brooks',
    category: 'Python Programming',
    image: '/images/course-python.jpg',
    rating: 4.7,
    reviewsCount: 1940,
    students: 17600,
    level: 'Intermediate',
    price: 79.99,
    discountedPrice: 18.99,
    badge: 'Popular',
    duration: '21h 20m',
    lectures: 94,
    description:
      'Clean, transform, and summarize real-world datasets efficiently using NumPy arrays, Pandas DataFrames, and Matplotlib.',
    whatYouWillLearn: [
      'Perform fast vectorized numerical computations with NumPy arrays',
      'Filter, group, merge, and pivot complex tables with Pandas DataFrames',
      'Clean messy spreadsheets, timestamps, and missing records reliably',
      'Generate clear analytical charts with Matplotlib and Seaborn',
    ],
    requirements: [
      'Basic knowledge of Python variables, lists, dictionaries, and loops',
    ],
    curriculum: [
      {
        sectionId: 'section-1',
        sectionTitle: 'Vectorized Computing with NumPy',
        lecturesCount: 28,
        duration: '5h 50m',
        lessons: [
          {
            lessonId: 'lesson-1',
            title: 'NumPy Arrays, Indexing, and Broadcasting',
            duration: '09:05',
            description:
              'Create multi-dimensional ndarrays and perform element-wise math.',
          },
          {
            lessonId: 'lesson-2',
            title: 'Aggregations and Boolean Masking',
            duration: '08:40',
            description:
              'Filter arrays and compute axis-level statistics without slow loops.',
          },
          {
            lessonId: 'lesson-3',
            title: 'Performance Comparisons vs Pure Python',
            duration: '07:30',
            description:
              'Benchmark vectorized NumPy routines against standard Python lists.',
          },
        ],
      },
      {
        sectionId: 'section-2',
        sectionTitle: 'Data Wrangling with Pandas',
        lecturesCount: 40,
        duration: '9h 40m',
        lessons: [
          {
            lessonId: 'lesson-4',
            title: 'Series, DataFrames, and Indexing Best Practices',
            duration: '11:25',
            description:
              'Select rows and columns safely with loc, iloc, and query expressions.',
          },
          {
            lessonId: 'lesson-5',
            title: 'GroupBy Aggregations, Joins, and Reshaping',
            duration: '13:10',
            description:
              'Summarize multi-table datasets with merge, concat, and pivot tables.',
          },
          {
            lessonId: 'lesson-6',
            title: 'Working with Dates and Time Series Data',
            duration: '10:50',
            description:
              'Parse timestamps, resample intervals, and compute rolling averages.',
          },
        ],
      },
      {
        sectionId: 'section-3',
        sectionTitle: 'Exploratory Visualization Projects',
        lecturesCount: 26,
        duration: '5h 50m',
        lessons: [
          {
            lessonId: 'lesson-7',
            title: 'Line, Bar, Histogram, and Scatter Visualizations',
            duration: '09:45',
            description:
              'Plot distribution and trend charts directly from cleaned DataFrames.',
          },
          {
            lessonId: 'lesson-8',
            title: 'Customizing Labels, Legends, and Grids',
            duration: '08:15',
            description:
              'Polish Matplotlib figures for clear stakeholder presentations.',
          },
          {
            lessonId: 'lesson-9',
            title: 'Analyzing E-Commerce Sales Dataset',
            duration: '12:35',
            description:
              'Complete an end-to-end exploratory analysis on order and revenue data.',
          },
        ],
      },
    ],
  },
  {
    id: 'course-10',
    title: 'Applied Deep Learning & Neural Networks',
    instructor: 'Dr. Victor Patel',
    category: 'Data Science',
    image: '/images/course-data-science.jpg',
    rating: 4.8,
    reviewsCount: 1120,
    students: 8950,
    level: 'Advanced',
    price: 109.99,
    discountedPrice: 27.99,
    badge: 'Highest Rated',
    duration: '36h 00m',
    lectures: 144,
    description:
      'Understand neural network architectures, backpropagation, convolutional models, and model evaluation workflows.',
    whatYouWillLearn: [
      'Understand forward propagation, loss functions, and gradient descent math',
      'Build multi-layer perceptrons and convolutional neural networks (CNNs)',
      'Prevent overfitting with dropout, batch normalization, and regularization',
      'Diagnose training curves and tune hyperparameters systematically',
    ],
    requirements: [
      'Experience with Python and foundational machine learning concepts',
      'Comfort with vectors, matrices, and basic calculus concepts',
    ],
    curriculum: [
      {
        sectionId: 'section-1',
        sectionTitle: 'Neural Network Mechanics & Optimization',
        lecturesCount: 46,
        duration: '11h 30m',
        lessons: [
          {
            lessonId: 'lesson-1',
            title: 'Perceptrons, Activations, and Loss Surfaces',
            duration: '11:15',
            description:
              'Compare ReLU, Sigmoid, and Softmax activations with cross-entropy loss.',
          },
          {
            lessonId: 'lesson-2',
            title: 'Backpropagation Step by Step',
            duration: '13:40',
            description:
              'Trace chain-rule gradients through multi-layer network weights.',
          },
          {
            lessonId: 'lesson-3',
            title: 'SGD, Momentum, and Adam Optimizers',
            duration: '10:55',
            description:
              'Choose learning rates and adaptive optimizers for stable convergence.',
          },
        ],
      },
      {
        sectionId: 'section-2',
        sectionTitle: 'Convolutional Networks for Vision',
        lecturesCount: 52,
        duration: '13h 15m',
        lessons: [
          {
            lessonId: 'lesson-4',
            title: 'Convolutions, Pooling, and Receptive Fields',
            duration: '12:50',
            description:
              'Learn how spatial filters extract edges, textures, and high-level shapes.',
          },
          {
            lessonId: 'lesson-5',
            title: 'Transfer Learning with Pretrained Backbones',
            duration: '14:05',
            description:
              'Fine-tune vision backbones effectively on smaller domain datasets.',
          },
          {
            lessonId: 'lesson-6',
            title: 'Image Classification Case Study',
            duration: '15:20',
            description:
              'Train, augment, and evaluate a multi-class image classifier.',
          },
        ],
      },
      {
        sectionId: 'section-3',
        sectionTitle: 'Sequence Models & Evaluation',
        lecturesCount: 46,
        duration: '11h 15m',
        lessons: [
          {
            lessonId: 'lesson-7',
            title: 'Embeddings and Attention Concepts',
            duration: '13:10',
            description:
              'Represent sequential tokens as dense vectors with self-attention.',
          },
          {
            lessonId: 'lesson-8',
            title: 'Debugging Training Instability',
            duration: '11:00',
            description:
              'Spot vanishing gradients, exploding losses, and label mismatches.',
          },
          {
            lessonId: 'lesson-9',
            title: 'Model Packaging and Inference Benchmarks',
            duration: '10:45',
            description:
              'Measure latency and serialize trained weights for reproducible inference.',
          },
        ],
      },
    ],
  },
  {
    id: 'course-11',
    title: 'User Research, Wireframing & Usability Testing',
    instructor: 'Clara Moreau',
    category: 'UI/UX Design',
    image: '/images/course-ui-ux.jpg',
    rating: 4.7,
    reviewsCount: 980,
    students: 8420,
    level: 'Intermediate',
    price: 0,
    discountedPrice: 0,
    badge: 'Free Course',
    duration: '16h 15m',
    lectures: 72,
    description:
      'Conduct structured user interviews, build information architectures, and validate interactive wireframes with users.',
    whatYouWillLearn: [
      'Plan unbiased user interviews and synthesize qualitative research findings',
      'Create user flows, sitemaps, and task-focused wireframes',
      'Design and moderate usability testing sessions to uncover friction',
      'Translate user feedback into concrete interface improvements',
    ],
    requirements: [
      'Basic familiarity with digital product design or web interfaces',
    ],
    curriculum: [
      {
        sectionId: 'section-1',
        sectionTitle: 'Discovery & Qualitative User Research',
        lecturesCount: 24,
        duration: '5h 10m',
        lessons: [
          {
            lessonId: 'lesson-1',
            title: 'Writing Effective Research Plans',
            duration: '07:20',
            description:
              'Define clear research questions, participant criteria, and study goals.',
          },
          {
            lessonId: 'lesson-2',
            title: 'Conducting Insightful User Interviews',
            duration: '09:45',
            description:
              'Ask open-ended behavioral questions without biasing participant answers.',
          },
          {
            lessonId: 'lesson-3',
            title: 'Affinity Mapping and Problem Statements',
            duration: '08:30',
            description:
              'Cluster interview notes into actionable themes and user needs.',
          },
        ],
      },
      {
        sectionId: 'section-2',
        sectionTitle: 'Information Architecture & Wireframing',
        lecturesCount: 26,
        duration: '6h 05m',
        lessons: [
          {
            lessonId: 'lesson-4',
            title: 'Card Sorting and Navigation Structure',
            duration: '09:15',
            description:
              'Group product features intuitively to match user mental models.',
          },
          {
            lessonId: 'lesson-5',
            title: 'Low-Fidelity Sketching to Digital Wireframes',
            duration: '11:10',
            description:
              'Iterate rapidly on screen hierarchy before committing to visual polish.',
          },
          {
            lessonId: 'lesson-6',
            title: 'Designing Clear User Flows',
            duration: '08:50',
            description:
              'Map happy paths, edge cases, and clear feedback states end to end.',
          },
        ],
      },
      {
        sectionId: 'section-3',
        sectionTitle: 'Usability Testing & Iteration',
        lecturesCount: 22,
        duration: '5h 00m',
        lessons: [
          {
            lessonId: 'lesson-7',
            title: 'Writing Realistic Usability Test Tasks',
            duration: '08:25',
            description:
              'Craft scenario-based prompts that evaluate real interface clarity.',
          },
          {
            lessonId: 'lesson-8',
            title: 'Observing Behavior Without Leading Users',
            duration: '09:05',
            description:
              'Facilitate think-aloud sessions and record usability friction points.',
          },
          {
            lessonId: 'lesson-9',
            title: 'Prioritizing Fixes by Impact',
            duration: '07:50',
            description:
              'Rank severity of usability issues and plan fast design iterations.',
          },
        ],
      },
    ],
  },
  {
    id: 'course-12',
    title: 'Social Media Growth & Performance Advertising',
    instructor: 'Noah Bennett',
    category: 'Digital Marketing',
    image: '/images/course-marketing.jpg',
    rating: 3.9,
    reviewsCount: 1150,
    students: 10400,
    level: 'Intermediate',
    price: 72.99,
    discountedPrice: 16.99,
    badge: 'Popular',
    duration: '18h 30m',
    lectures: 80,
    description:
      'Create measurable social media funnels, audience targeting strategies, and conversion tracking dashboards.',
    whatYouWillLearn: [
      'Design full-funnel social advertising campaigns from awareness to conversion',
      'Segment audiences, set budgets, and structure creative A/B tests',
      'Interpret CTR, CPA, and ROAS metrics to optimize ad spend',
      'Build repeatable organic and paid social content workflows',
    ],
    requirements: [
      'Basic familiarity with social media platforms and digital marketing terms',
    ],
    curriculum: [
      {
        sectionId: 'section-1',
        sectionTitle: 'Organic Content & Audience Positioning',
        lecturesCount: 24,
        duration: '5h 20m',
        lessons: [
          {
            lessonId: 'lesson-1',
            title: 'Platform Formats and Content Pillars',
            duration: '07:35',
            description:
              'Align short-form video, carousels, and educational posts to audience stages.',
          },
          {
            lessonId: 'lesson-2',
            title: 'Hook Writing and Visual Storytelling',
            duration: '08:50',
            description:
              'Capture attention in the first three seconds with clear value hooks.',
          },
          {
            lessonId: 'lesson-3',
            title: 'Community Engagement Workflows',
            duration: '07:15',
            description:
              'Turn comments and shares into consistent organic reach momentum.',
          },
        ],
      },
      {
        sectionId: 'section-2',
        sectionTitle: 'Paid Social Targeting & Ad Creatives',
        lecturesCount: 30,
        duration: '7h 10m',
        lessons: [
          {
            lessonId: 'lesson-4',
            title: 'Campaign Objectives and Bidding Basics',
            duration: '10:20',
            description:
              'Select reach, traffic, or conversion objectives and structure ad sets.',
          },
          {
            lessonId: 'lesson-5',
            title: 'Audience Segmentation and Retargeting',
            duration: '11:05',
            description:
              'Separate cold prospecting audiences from warm site retargeting lists.',
          },
          {
            lessonId: 'lesson-6',
            title: 'Testing Ad Variations Effectively',
            duration: '09:30',
            description:
              'Isolate headlines, creatives, and offers for clean split test reads.',
          },
        ],
      },
      {
        sectionId: 'section-3',
        sectionTitle: 'Attribution, Metrics & Scaling',
        lecturesCount: 26,
        duration: '6h 00m',
        lessons: [
          {
            lessonId: 'lesson-7',
            title: 'UTM Tagging and Conversion Tracking',
            duration: '09:15',
            description:
              'Standardize UTM parameters so campaign traffic is accurately attributed.',
          },
          {
            lessonId: 'lesson-8',
            title: 'Diagnosing Drop-Offs in Landing Pages',
            duration: '08:45',
            description:
              'Identify whether low ROAS stems from ad creative or page friction.',
          },
          {
            lessonId: 'lesson-9',
            title: 'Scaling Winning Campaigns Responsibly',
            duration: '09:40',
            description:
              'Increase budgets gradually while monitoring CPA stability.',
          },
        ],
      },
    ],
  },
  {
    id: 'course-13',
    title: 'Next.js & TypeScript Production Web Apps',
    instructor: 'Sarah Jenkins',
    category: 'Web Development',
    image: '/images/course-web-dev.jpg',
    rating: 4.8,
    reviewsCount: 1640,
    students: 11200,
    level: 'Intermediate',
    price: 89.99,
    discountedPrice: 21.99,
    badge: 'Trending',
    duration: '21h 15m',
    lectures: 94,
    description:
      'Build fast, type-safe web applications with Next.js App Router, TypeScript interfaces, server patterns, and modular UI architecture.',
    whatYouWillLearn: [
      'Architect scalable TypeScript React applications with strict type safety',
      'Organize App Router layouts, dynamic segments, and loading boundaries',
      'Optimize bundle size, rendering performance, and SEO metadata',
      'Validate forms and manage client state cleanly across complex views',
    ],
    requirements: [
      'Solid grasp of HTML, CSS, and foundational React components',
      'Node.js and VS Code installed on your computer',
    ],
    curriculum: [
      {
        sectionId: 'section-1',
        sectionTitle: 'TypeScript Essentials for React Developers',
        lecturesCount: 30,
        duration: '6h 30m',
        lessons: [
          {
            lessonId: 'lesson-1',
            title: 'Interfaces, Union Types, and Generic Props',
            duration: '11:20',
            description:
              'Type component props, events, and reusable helpers cleanly with TypeScript.',
          },
          {
            lessonId: 'lesson-2',
            title: 'Typing State Hooks and Context Providers',
            duration: '10:45',
            description:
              'Avoid runtime bugs with strongly typed reducers and custom hooks.',
          },
          {
            lessonId: 'lesson-3',
            title: 'Modular Utility Types and Validation',
            duration: '09:50',
            description:
              'Keep shared application schemas maintainable as projects scale.',
          },
        ],
      },
      {
        sectionId: 'section-2',
        sectionTitle: 'Next.js Routing & Component Patterns',
        lecturesCount: 34,
        duration: '7h 45m',
        lessons: [
          {
            lessonId: 'lesson-4',
            title: 'App Router Layouts and Nested Routes',
            duration: '12:15',
            description:
              'Structure shared navigation shells and per-page templates cleanly.',
          },
          {
            lessonId: 'lesson-5',
            title: 'Server vs Client Component Boundaries',
            duration: '13:10',
            description:
              'Separate interactive browser state from lightweight static rendering.',
          },
          {
            lessonId: 'lesson-6',
            title: 'Dynamic Metadata & Image Optimization',
            duration: '10:05',
            description:
              'Improve page speed and search discoverability across routes.',
          },
        ],
      },
      {
        sectionId: 'section-3',
        sectionTitle: 'Testing & Production Deployment',
        lecturesCount: 30,
        duration: '7h 00m',
        lessons: [
          {
            lessonId: 'lesson-7',
            title: 'Error Boundaries and Not-Found Fallbacks',
            duration: '09:40',
            description:
              'Handle invalid routes and empty states gracefully for end users.',
          },
          {
            lessonId: 'lesson-8',
            title: 'Performance Profiling and Code Splitting',
            duration: '11:30',
            description:
              'Reduce initial JavaScript payloads with lazy-loaded modules.',
          },
          {
            lessonId: 'lesson-9',
            title: 'Shipping Static & Edge-Ready Builds',
            duration: '08:55',
            description:
              'Configure environment checks and clean CI build verification.',
          },
        ],
      },
    ],
  },
  {
    id: 'course-14',
    title: 'Microservices & Cloud-Native Java with Spring Cloud',
    instructor: 'David Kulkarni',
    category: 'Java Programming',
    image: '/images/course-java.jpg',
    rating: 4.7,
    reviewsCount: 1180,
    students: 7850,
    level: 'Advanced',
    price: 109.99,
    discountedPrice: 28.99,
    badge: 'Advanced',
    duration: '26h 30m',
    lectures: 112,
    description:
      'Design resilient distributed Java services covering API gateways, service discovery patterns, centralized config, and fault tolerance.',
    whatYouWillLearn: [
      'Split monolithic Spring Boot modules into cohesive domain services',
      'Implement service discovery, API gateway routing, and circuit breakers',
      'Design observability with structured logs and health probes',
      'Apply idempotency and contract testing across service boundaries',
    ],
    requirements: [
      'Experience building Spring Boot REST services in Java 17+',
      'Basic familiarity with Maven or Gradle build tools',
    ],
    curriculum: [
      {
        sectionId: 'section-1',
        sectionTitle: 'Distributed Architecture Foundations',
        lecturesCount: 36,
        duration: '8h 20m',
        lessons: [
          {
            lessonId: 'lesson-1',
            title: 'Bounded Contexts & Service Decomposition',
            duration: '12:10',
            description:
              'Define clean ownership boundaries before splitting services.',
          },
          {
            lessonId: 'lesson-2',
            title: 'Synchronous vs Event-Driven Communication',
            duration: '11:45',
            description:
              'Choose between HTTP endpoints and asynchronous messaging.',
          },
          {
            lessonId: 'lesson-3',
            title: 'Centralized Configuration Management',
            duration: '10:30',
            description:
              'Keep environment profiles consistent across multiple services.',
          },
        ],
      },
      {
        sectionId: 'section-2',
        sectionTitle: 'Gateways, Discovery & Resilience',
        lecturesCount: 40,
        duration: '9h 40m',
        lessons: [
          {
            lessonId: 'lesson-4',
            title: 'API Gateway Routing and Rate Limiting',
            duration: '13:05',
            description:
              'Centralize cross-cutting request filters and routing rules.',
          },
          {
            lessonId: 'lesson-5',
            title: 'Circuit Breakers, Timeouts, and Retries',
            duration: '12:50',
            description:
              'Prevent cascading failures when downstream dependencies slow down.',
          },
          {
            lessonId: 'lesson-6',
            title: 'Client-Side Load Balancing Patterns',
            duration: '09:45',
            description:
              'Distribute traffic evenly across healthy service instances.',
          },
        ],
      },
      {
        sectionId: 'section-3',
        sectionTitle: 'Observability & Contract Verification',
        lecturesCount: 36,
        duration: '8h 30m',
        lessons: [
          {
            lessonId: 'lesson-7',
            title: 'Correlation IDs & Structured Logging',
            duration: '10:20',
            description:
              'Trace requests cleanly across distributed service hops.',
          },
          {
            lessonId: 'lesson-8',
            title: 'Health Checks & Graceful Shutdowns',
            duration: '09:15',
            description:
              'Avoid dropped in-flight requests during rolling deployments.',
          },
          {
            lessonId: 'lesson-9',
            title: 'Consumer-Driven Contract Testing',
            duration: '11:40',
            description:
              'Verify API compatibility without brittle end-to-end suites.',
          },
        ],
      },
    ],
  },
  {
    id: 'course-15',
    title: 'Django & FastAPI Backend Engineering',
    instructor: 'Ananya Verma',
    category: 'Python Programming',
    image: '/images/course-python.jpg',
    rating: 4.8,
    reviewsCount: 1490,
    students: 10940,
    level: 'Intermediate',
    price: 84.99,
    discountedPrice: 19.99,
    badge: 'Popular',
    duration: '23h 10m',
    lectures: 102,
    description:
      'Build clean, high-performance Python backends with Django ORM, FastAPI schemas, async endpoints, and automated pytest suites.',
    whatYouWillLearn: [
      'Design relational models, migrations, and queries with Django',
      'Build fast validated APIs using FastAPI and Pydantic models',
      'Structure modular routers, dependency injection, and pagination',
      'Test Python endpoints thoroughly with pytest fixtures',
    ],
    requirements: [
      'Foundational Python syntax (functions, classes, virtual environments)',
      'Basic understanding of HTTP methods and JSON',
    ],
    curriculum: [
      {
        sectionId: 'section-1',
        sectionTitle: 'Django Core, Models & Admin',
        lecturesCount: 34,
        duration: '7h 50m',
        lessons: [
          {
            lessonId: 'lesson-1',
            title: 'Project Layout, Settings & Apps',
            duration: '09:30',
            description:
              'Structure clean Django modules with isolated responsibilities.',
          },
          {
            lessonId: 'lesson-2',
            title: 'ORM Relationships and Query Optimization',
            duration: '12:40',
            description:
              'Avoid N+1 queries using select_related and prefetch_related.',
          },
          {
            lessonId: 'lesson-3',
            title: 'Pagination, Filtering & Serialization',
            duration: '11:15',
            description:
              'Expose predictable paginated resource collections cleanly.',
          },
        ],
      },
      {
        sectionId: 'section-2',
        sectionTitle: 'Modern APIs with FastAPI & Pydantic',
        lecturesCount: 36,
        duration: '8h 20m',
        lessons: [
          {
            lessonId: 'lesson-4',
            title: 'Type-Validated Request & Response Schemas',
            duration: '10:50',
            description:
              'Enforce strict input validation automatically with Pydantic.',
          },
          {
            lessonId: 'lesson-5',
            title: 'Dependency Injection and Modular Routers',
            duration: '11:35',
            description:
              'Share database sessions and guards cleanly across routes.',
          },
          {
            lessonId: 'lesson-6',
            title: 'Async Handlers & Background Tasks',
            duration: '12:05',
            description:
              'Handle I/O-bound workloads efficiently without blocking workers.',
          },
        ],
      },
      {
        sectionId: 'section-3',
        sectionTitle: 'Testing & Security Best Practices',
        lecturesCount: 32,
        duration: '7h 00m',
        lessons: [
          {
            lessonId: 'lesson-7',
            title: 'Writing Fast Integration Tests with Pytest',
            duration: '11:00',
            description:
              'Verify status codes, payloads, and edge cases automatically.',
          },
          {
            lessonId: 'lesson-8',
            title: 'Consistent Error Payloads & Status Codes',
            duration: '08:45',
            description:
              'Return predictable structured errors for client applications.',
          },
          {
            lessonId: 'lesson-9',
            title: 'Environment Secrets & Production Checklists',
            duration: '09:20',
            description:
              'Keep sensitive configuration out of source control.',
          },
        ],
      },
    ],
  },
  {
    id: 'course-16',
    title: 'SQL, Tableau & Business Intelligence Analytics',
    instructor: 'Meera Nair',
    category: 'Data Science',
    image: '/images/course-data-science.jpg',
    rating: 4.7,
    reviewsCount: 2340,
    students: 19600,
    level: 'Beginner',
    price: 0,
    discountedPrice: 0,
    badge: 'Free Course',
    duration: '14h 20m',
    lectures: 64,
    description:
      'Turn raw business tables into executive KPI dashboards using PostgreSQL queries, window functions, and interactive visual storytelling.',
    whatYouWillLearn: [
      'Write clean SELECT, JOIN, GROUP BY, and CTE queries in SQL',
      'Calculate running totals and cohort retention with window functions',
      'Design clutter-free KPI dashboards and interactive filters',
      'Communicate revenue, churn, and funnel insights to stakeholders',
    ],
    requirements: [
      'No prior analytics or SQL experience required',
      'Basic spreadsheet familiarity is helpful',
    ],
    curriculum: [
      {
        sectionId: 'section-1',
        sectionTitle: 'SQL Query Foundations',
        lecturesCount: 22,
        duration: '4h 50m',
        lessons: [
          {
            lessonId: 'lesson-1',
            title: 'Filtering, Sorting, and Aggregating Data',
            duration: '09:15',
            description:
              'Summarize sales and customer activity cleanly with SQL aggregates.',
          },
          {
            lessonId: 'lesson-2',
            title: 'Mastering INNER and LEFT Joins',
            duration: '11:30',
            description:
              'Combine normalized tables accurately without duplicating rows.',
          },
          {
            lessonId: 'lesson-3',
            title: 'Readable Pipelines with Common Table Expressions',
            duration: '10:20',
            description:
              'Break multi-step analytical queries into logical CTE blocks.',
          },
        ],
      },
      {
        sectionId: 'section-2',
        sectionTitle: 'Window Functions & Cohort Metrics',
        lecturesCount: 20,
        duration: '4h 40m',
        lessons: [
          {
            lessonId: 'lesson-4',
            title: 'ROW_NUMBER, RANK, and Top-N Per Category',
            duration: '11:10',
            description:
              'Rank top products and learners across segments without subqueries.',
          },
          {
            lessonId: 'lesson-5',
            title: 'Rolling Averages & Period-over-Period Growth',
            duration: '12:00',
            description:
              'Track weekly retention and moving trends accurately.',
          },
          {
            lessonId: 'lesson-6',
            title: 'Handling NULLs and Data Quality Checks',
            duration: '08:50',
            description:
              'Catch missing keys and anomalies before publishing reports.',
          },
        ],
      },
      {
        sectionId: 'section-3',
        sectionTitle: 'Executive Dashboards & Storytelling',
        lecturesCount: 22,
        duration: '4h 50m',
        lessons: [
          {
            lessonId: 'lesson-7',
            title: 'Choosing the Right Chart for Every Metric',
            duration: '09:40',
            description:
              'Match comparisons, trends, and distributions to clear charts.',
          },
          {
            lessonId: 'lesson-8',
            title: 'Designing Interactive Drill-Down Filters',
            duration: '10:35',
            description:
              'Empower stakeholders to explore regions and timeframes safely.',
          },
          {
            lessonId: 'lesson-9',
            title: 'Presenting Actionable BI Recommendations',
            duration: '09:15',
            description:
              'Turn dashboard numbers into clear strategic decisions.',
          },
        ],
      },
    ],
  },
  {
    id: 'course-17',
    title: 'Mobile App UI Design & Interactive Prototyping',
    instructor: 'Lucas Meyer',
    category: 'UI/UX Design',
    image: '/images/course-ui-ux.jpg',
    rating: 4.8,
    reviewsCount: 1290,
    students: 9120,
    level: 'Intermediate',
    price: 79.99,
    discountedPrice: 18.99,
    badge: 'Bestseller',
    duration: '18h 40m',
    lectures: 82,
    description:
      'Design polished iOS and Android interfaces with ergonomic tap targets, micro-interactions, dark/light tokens, and Figma prototypes.',
    whatYouWillLearn: [
      'Apply iOS Human Interface and Material 3 mobile layout patterns',
      'Design thumb-friendly navigation bars, bottom sheets, and gestures',
      'Build clickable multi-screen prototypes with smooth Smart Animate',
      'Prepare organized mobile specs and assets for engineering handoff',
    ],
    requirements: [
      'Basic familiarity with Figma frames and components',
      'A free Figma account in any browser',
    ],
    curriculum: [
      {
        sectionId: 'section-1',
        sectionTitle: 'Mobile Ergonomics & Screen Grids',
        lecturesCount: 28,
        duration: '6h 10m',
        lessons: [
          {
            lessonId: 'lesson-1',
            title: 'Safe Areas, Thumb Zones, and Touch Targets',
            duration: '09:45',
            description:
              'Ensure interactive controls stay comfortable on one-handed devices.',
          },
          {
            lessonId: 'lesson-2',
            title: 'iOS vs Android Navigation Conventions',
            duration: '11:20',
            description:
              'Respect platform expectations for tab bars, drawers, and modals.',
          },
          {
            lessonId: 'lesson-3',
            title: 'Responsive Constraints Across Phone Sizes',
            duration: '10:05',
            description:
              'Adapt layouts cleanly from compact 375px screens to tablets.',
          },
        ],
      },
      {
        sectionId: 'section-2',
        sectionTitle: 'Components, Bottom Sheets & Forms',
        lecturesCount: 28,
        duration: '6h 30m',
        lessons: [
          {
            lessonId: 'lesson-4',
            title: 'Mobile Card Hierarchy & Scannable Lists',
            duration: '10:55',
            description:
              'Prioritize key metadata without crowding narrow screens.',
          },
          {
            lessonId: 'lesson-5',
            title: 'Designing Friction-Free Mobile Checkouts',
            duration: '12:15',
            description:
              'Streamline step indicators, inline errors, and keyboard types.',
          },
          {
            lessonId: 'lesson-6',
            title: 'Empty States, Skeletons & Loading Feedback',
            duration: '09:30',
            description:
              'Keep users informed cleanly during async transitions.',
          },
        ],
      },
      {
        sectionId: 'section-3',
        sectionTitle: 'Interactive Prototyping & Handoff',
        lecturesCount: 26,
        duration: '6h 00m',
        lessons: [
          {
            lessonId: 'lesson-7',
            title: 'Smart Animate Transitions & Micro-Interactions',
            duration: '11:45',
            description:
              'Prototype natural screen slides and stateful button animations.',
          },
          {
            lessonId: 'lesson-8',
            title: 'Usability Testing Mobile Flows on Device',
            duration: '09:50',
            description:
              'Validate prototype clarity on real phones before build.',
          },
          {
            lessonId: 'lesson-9',
            title: 'Exporting Icons, Tokens & Developer Specs',
            duration: '08:40',
            description:
              'Deliver tidy Figma pages with clear spacing and typography notes.',
          },
        ],
      },
    ],
  },
  {
    id: 'course-18',
    title: 'Email Marketing, Funnels & Copywriting Mastery',
    instructor: 'Priya Deshmukh',
    category: 'Digital Marketing',
    image: '/images/course-marketing.jpg',
    rating: 4.6,
    reviewsCount: 980,
    students: 8430,
    level: 'Beginner',
    price: 69.99,
    discountedPrice: 15.99,
    badge: 'Popular',
    duration: '15h 10m',
    lectures: 68,
    description:
      'Write high-converting subject lines, automated welcome sequences, segmentation rules, and ethical email campaigns that retain customers.',
    whatYouWillLearn: [
      'Build opt-in lead magnets and clean landing page funnels',
      'Write persuasive email copy using proven story and value frameworks',
      'Set up welcome, onboarding, and re-engagement automations',
      'Improve deliverability, open rates, and click-through performance',
    ],
    requirements: [
      'No prior copywriting or marketing tool experience required',
    ],
    curriculum: [
      {
        sectionId: 'section-1',
        sectionTitle: 'Audience Segmentation & Lead Funnels',
        lecturesCount: 22,
        duration: '4h 50m',
        lessons: [
          {
            lessonId: 'lesson-1',
            title: 'Crafting High-Value Opt-In Offers',
            duration: '09:10',
            description:
              'Attract qualified subscribers with focused practical resources.',
          },
          {
            lessonId: 'lesson-2',
            title: 'Tagging and Segmenting by Intent',
            duration: '10:25',
            description:
              'Send relevant messages based on learner goals and actions.',
          },
          {
            lessonId: 'lesson-3',
            title: 'Permission-First List Hygiene',
            duration: '08:30',
            description:
              'Keep bounce rates low and sender reputation healthy.',
          },
        ],
      },
      {
        sectionId: 'section-2',
        sectionTitle: 'Copywriting & Automated Sequences',
        lecturesCount: 24,
        duration: '5h 30m',
        lessons: [
          {
            lessonId: 'lesson-4',
            title: 'Writing Subject Lines That Earn Opens',
            duration: '09:55',
            description:
              'Balance curiosity, clarity, and relevance without spam triggers.',
          },
          {
            lessonId: 'lesson-5',
            title: '5-Day Welcome & Onboarding Sequences',
            duration: '11:40',
            description:
              'Turn new signups into engaged students with structured emails.',
          },
          {
            lessonId: 'lesson-6',
            title: 'Clear Calls-to-Action and Mobile Formatting',
            duration: '08:50',
            description:
              'Structure scannable emails that read cleanly on small screens.',
          },
        ],
      },
      {
        sectionId: 'section-3',
        sectionTitle: 'Deliverability & Campaign Analytics',
        lecturesCount: 22,
        duration: '4h 50m',
        lessons: [
          {
            lessonId: 'lesson-7',
            title: 'SPF, DKIM, and DMARC Explained Simply',
            duration: '10:15',
            description:
              'Configure domain authentication so emails reach the primary inbox.',
          },
          {
            lessonId: 'lesson-8',
            title: 'A/B Testing Subject Lines and Send Times',
            duration: '09:05',
            description:
              'Run meaningful split experiments on active subscriber segments.',
          },
          {
            lessonId: 'lesson-9',
            title: 'Measuring Click Rate and Funnel Revenue',
            duration: '09:35',
            description:
              'Evaluate campaign ROI beyond vanity open rates.',
          },
        ],
      },
    ],
  },
  {
    id: 'course-19',
    title: 'Responsive CSS Grid, Flexbox & Accessibility Workshop',
    instructor: 'Rahul Kulkarni',
    category: 'Web Development',
    image: '/images/course-web-dev.jpg',
    rating: 4.9,
    reviewsCount: 1920,
    students: 17400,
    level: 'Beginner',
    price: 0,
    discountedPrice: 0,
    badge: 'Free Course',
    duration: '11h 30m',
    lectures: 52,
    description:
      'Master modern CSS layouts, fluid typography, keyboard accessibility, and zero-overflow responsive design across mobile, tablet, and desktop.',
    whatYouWillLearn: [
      'Build complex 2D page layouts with CSS Grid areas and minmax()',
      'Align navigation bars, cards, and toolbars effortlessly with Flexbox',
      'Use clamp(), CSS custom properties, and accessible focus rings',
      'Audit and fix horizontal overflow and screen-reader landmarks',
    ],
    requirements: [
      'Basic familiarity with HTML tags and CSS selectors',
    ],
    curriculum: [
      {
        sectionId: 'section-1',
        sectionTitle: 'Flexbox Mastery for UI Components',
        lecturesCount: 18,
        duration: '3h 50m',
        lessons: [
          {
            lessonId: 'lesson-1',
            title: 'Main Axis, Cross Axis & Wrapping Patterns',
            duration: '09:20',
            description:
              'Control navbar items, badges, and button groups cleanly.',
          },
          {
            lessonId: 'lesson-2',
            title: 'Equal-Height Cards and Sticky Footers',
            duration: '10:10',
            description:
              'Pin card actions neatly to the bottom across variable content.',
          },
          {
            lessonId: 'lesson-3',
            title: 'Preventing Text Overflow in Flex Containers',
            duration: '08:45',
            description:
              'Use min-width: 0 and truncation cleanly in responsive rows.',
          },
        ],
      },
      {
        sectionId: 'section-2',
        sectionTitle: 'Modern CSS Grid Layouts',
        lecturesCount: 18,
        duration: '4h 00m',
        lessons: [
          {
            lessonId: 'lesson-4',
            title: 'Auto-Fit, Minmax & Responsive Card Grids',
            duration: '11:00',
            description:
              'Create fluid responsive grids with minimal media queries.',
          },
          {
            lessonId: 'lesson-5',
            title: 'Sidebar + Workspace Application Shells',
            duration: '10:30',
            description:
              'Structure sticky sidebars alongside scrollable main content.',
          },
          {
            lessonId: 'lesson-6',
            title: 'Fluid Typography with clamp()',
            duration: '08:50',
            description:
              'Scale headings smoothly between 375px phones and 1440px monitors.',
          },
        ],
      },
      {
        sectionId: 'section-3',
        sectionTitle: 'Accessible Contrast & Keyboard Focus',
        lecturesCount: 16,
        duration: '3h 40m',
        lessons: [
          {
            lessonId: 'lesson-7',
            title: 'Visible Focus Rings with :focus-visible',
            duration: '08:25',
            description:
              'Support keyboard navigation cleanly without visual clutter.',
          },
          {
            lessonId: 'lesson-8',
            title: 'WCAG Color Contrast & Semantic Landmarks',
            duration: '09:40',
            description:
              'Ensure readable text and clear document structure for all users.',
          },
          {
            lessonId: 'lesson-9',
            title: 'Responsive DevTools Testing Workflow',
            duration: '09:15',
            description:
              'Inspect 375px, 768px, 1024px, and 1440px breakpoints systematically.',
          },
        ],
      },
    ],
  },
  {
    id: 'course-20',
    title: 'Java Multithreading, Collections & JVM Performance',
    instructor: 'David Kulkarni',
    category: 'Java Programming',
    image: '/images/course-java.jpg',
    rating: 4.8,
    reviewsCount: 870,
    students: 5940,
    level: 'Advanced',
    price: 99.99,
    discountedPrice: 24.99,
    badge: 'Pro Track',
    duration: '22h 45m',
    lectures: 96,
    description:
      'Deep-dive into Java concurrency primitives, ExecutorService, ConcurrentHashMap, garbage collection tuning, and JVM profiling.',
    whatYouWillLearn: [
      'Write thread-safe Java code using locks, atomics, and CompletableFuture',
      'Choose optimal Collections and concurrent data structures under load',
      'Understand JVM memory layout, heap generations, and GC behavior',
      'Spot memory leaks and CPU hotspots using profiling tools',
    ],
    requirements: [
      'Strong core Java knowledge (OOP, Generics, Exceptions)',
    ],
    curriculum: [
      {
        sectionId: 'section-1',
        sectionTitle: 'Java Memory Model & Concurrency Basics',
        lecturesCount: 32,
        duration: '7h 30m',
        lessons: [
          {
            lessonId: 'lesson-1',
            title: 'Happens-Before, Visibility & Volatile',
            duration: '12:20',
            description:
              'Understand CPU caches and safe memory publication in the JMM.',
          },
          {
            lessonId: 'lesson-2',
            title: 'Locks, Deadlocks, and Synchronization Scope',
            duration: '11:45',
            description:
              'Avoid contention and deadlock traps with lock ordering.',
          },
          {
            lessonId: 'lesson-3',
            title: 'Atomic Variables and Lock-Free Counters',
            duration: '10:15',
            description:
              'Use Compare-And-Swap primitives for low-contention updates.',
          },
        ],
      },
      {
        sectionId: 'section-2',
        sectionTitle: 'Thread Pools & Async Pipelines',
        lecturesCount: 34,
        duration: '8h 00m',
        lessons: [
          {
            lessonId: 'lesson-4',
            title: 'ExecutorService Sizing & Bounded Queues',
            duration: '12:40',
            description:
              'Protect system memory by bounding task queues cleanly.',
          },
          {
            lessonId: 'lesson-5',
            title: 'Composing Tasks with CompletableFuture',
            duration: '13:10',
            description:
              'Chain parallel async calls and handle fallback exceptions.',
          },
          {
            lessonId: 'lesson-6',
            title: 'ConcurrentHashMap Internals & Usage',
            duration: '11:05',
            description:
              'Safely update shared maps across multiple worker threads.',
          },
        ],
      },
      {
        sectionId: 'section-3',
        sectionTitle: 'JVM Garbage Collection & Profiling',
        lecturesCount: 30,
        duration: '7h 15m',
        lessons: [
          {
            lessonId: 'lesson-7',
            title: 'Heap Regions, G1GC & Allocation Rates',
            duration: '11:30',
            description:
              'Analyze GC pauses and reduce unnecessary object churn.',
          },
          {
            lessonId: 'lesson-8',
            title: 'Reading Thread Dumps and Heap Snapshots',
            duration: '12:00',
            description:
              'Diagnose blocked threads and retained references step by step.',
          },
          {
            lessonId: 'lesson-9',
            title: 'Benchmarking Pitfalls with JMH',
            duration: '10:25',
            description:
              'Measure realistic throughput after JVM JIT warmup.',
          },
        ],
      },
    ],
  },
  {
    id: 'course-21',
    title: 'Python Web Scraping, APIs & Testing Automation',
    instructor: 'Ananya Verma',
    category: 'Python Programming',
    image: '/images/course-python.jpg',
    rating: 4.7,
    reviewsCount: 1120,
    students: 9380,
    level: 'Beginner',
    price: 74.99,
    discountedPrice: 17.99,
    badge: 'Practical',
    duration: '16h 40m',
    lectures: 74,
    description:
      'Automate API workflows, parse structured HTML responsibly, export clean JSON/CSV datasets, and build reliable Python test suites.',
    whatYouWillLearn: [
      'Fetch and paginate REST API data cleanly using Python requests',
      'Parse HTML structures reliably using BeautifulSoup selectors',
      'Transform and export structured records to CSV, Excel, and JSON',
      'Automate verification checks with pytest and mock fixtures',
    ],
    requirements: [
      'Basic Python variables, loops, and functions',
    ],
    curriculum: [
      {
        sectionId: 'section-1',
        sectionTitle: 'Working with HTTP & REST APIs in Python',
        lecturesCount: 24,
        duration: '5h 20m',
        lessons: [
          {
            lessonId: 'lesson-1',
            title: 'GET Requests, Headers, and Query Parameters',
            duration: '09:35',
            description:
              'Send clean API requests with timeouts and status validation.',
          },
          {
            lessonId: 'lesson-2',
            title: 'Handling Paginated JSON Responses',
            duration: '11:10',
            description:
              'Collect multi-page API datasets safely with rate throttling.',
          },
          {
            lessonId: 'lesson-3',
            title: 'Retrying Transient Network Errors Safely',
            duration: '09:45',
            description:
              'Add exponential backoff for resilient automation scripts.',
          },
        ],
      },
      {
        sectionId: 'section-2',
        sectionTitle: 'Structured HTML Parsing & Data Export',
        lecturesCount: 26,
        duration: '5h 50m',
        lessons: [
          {
            lessonId: 'lesson-4',
            title: 'CSS Selectors with BeautifulSoup',
            duration: '10:40',
            description:
              'Extract clean text, tables, and attributes from HTML.',
          },
          {
            lessonId: 'lesson-5',
            title: 'Normalizing Missing Fields & Cleaning Strings',
            duration: '09:55',
            description:
              'Sanitize scraped strings and numeric formats consistently.',
          },
          {
            lessonId: 'lesson-6',
            title: 'Exporting Clean Reports to JSON & CSV',
            duration: '08:50',
            description:
              'Write UTF-8 encoded output ready for analytics pipelines.',
          },
        ],
      },
      {
        sectionId: 'section-3',
        sectionTitle: 'Automated Testing & Scheduling',
        lecturesCount: 24,
        duration: '5h 30m',
        lessons: [
          {
            lessonId: 'lesson-7',
            title: 'Mocking HTTP Calls in Pytest',
            duration: '10:30',
            description:
              'Test parser edge cases without hitting live external servers.',
          },
          {
            lessonId: 'lesson-8',
            title: 'Structured Logging for Unattended Scripts',
            duration: '08:40',
            description:
              'Record run summaries and actionable failure details.',
          },
          {
            lessonId: 'lesson-9',
            title: 'Packaging CLI Automation Utilities',
            duration: '09:20',
            description:
              'Add argparse flags for clean reusable command-line tools.',
          },
        ],
      },
    ],
  },
  {
    id: 'course-22',
    title: 'Natural Language Processing & LLM Fundamentals',
    instructor: 'Dr. Arjun Menon',
    category: 'Data Science',
    image: '/images/course-data-science.jpg',
    rating: 4.8,
    reviewsCount: 1050,
    students: 7620,
    level: 'Advanced',
    price: 114.99,
    discountedPrice: 29.99,
    badge: 'New',
    duration: '24h 50m',
    lectures: 108,
    description:
      'Learn tokenization, embeddings, transformer self-attention, retrieval-augmented generation (RAG) concepts, and systematic NLP evaluation.',
    whatYouWillLearn: [
      'Understand subword tokenization, vector embeddings, and cosine similarity',
      'Grasp multi-head self-attention and decoder transformer mechanics',
      'Design grounded retrieval pipelines with semantic chunking',
      'Evaluate NLP classifiers and text generation outputs rigorously',
    ],
    requirements: [
      'Intermediate Python and foundational machine learning concepts',
    ],
    curriculum: [
      {
        sectionId: 'section-1',
        sectionTitle: 'Text Representation & Embeddings',
        lecturesCount: 36,
        duration: '8h 10m',
        lessons: [
          {
            lessonId: 'lesson-1',
            title: 'Tokenization: Words, BPE & Subword Vocabularies',
            duration: '11:25',
            description:
              'See how modern language models split text into token IDs.',
          },
          {
            lessonId: 'lesson-2',
            title: 'TF-IDF vs Dense Semantic Embeddings',
            duration: '12:15',
            description:
              'Compare sparse lexical matching with dense vector similarity.',
          },
          {
            lessonId: 'lesson-3',
            title: 'Cosine Similarity & Semantic Search Basics',
            duration: '10:40',
            description:
              'Retrieve top matching passages from embedded document sets.',
          },
        ],
      },
      {
        sectionId: 'section-2',
        sectionTitle: 'Transformer Architecture & Attention',
        lecturesCount: 38,
        duration: '8h 40m',
        lessons: [
          {
            lessonId: 'lesson-4',
            title: 'Scaled Dot-Product Attention Demystified',
            duration: '13:30',
            description:
              'Walk through Queries, Keys, Values, and attention weights.',
          },
          {
            lessonId: 'lesson-5',
            title: 'Positional Encodings & Context Windows',
            duration: '11:20',
            description:
              'Understand how sequence order is preserved across tokens.',
          },
          {
            lessonId: 'lesson-6',
            title: 'Temperature, Top-K & Decoding Strategies',
            duration: '10:15',
            description:
              'Control determinism vs diversity during token generation.',
          },
        ],
      },
      {
        sectionId: 'section-3',
        sectionTitle: 'Grounded Retrieval & Evaluation',
        lecturesCount: 34,
        duration: '8h 00m',
        lessons: [
          {
            lessonId: 'lesson-7',
            title: 'Chunking Strategies & Metadata Filtering',
            duration: '11:40',
            description:
              'Balance context completeness with focused vector retrieval.',
          },
          {
            lessonId: 'lesson-8',
            title: 'Reducing Hallucinations with Grounded Citations',
            duration: '12:05',
            description:
              'Anchor model answers strictly in retrieved source snippets.',
          },
          {
            lessonId: 'lesson-9',
            title: 'Designing Offline Evaluation Benchmarks',
            duration: '11:10',
            description:
              'Measure retrieval recall and answer accuracy systematically.',
          },
        ],
      },
    ],
  },
  {
    id: 'course-23',
    title: 'Design Thinking & Accessibility (WCAG) Essentials',
    instructor: 'Elena Rostova',
    category: 'UI/UX Design',
    image: '/images/course-ui-ux.jpg',
    rating: 4.8,
    reviewsCount: 1510,
    students: 14200,
    level: 'Beginner',
    price: 0,
    discountedPrice: 0,
    badge: 'Free Course',
    duration: '12h 15m',
    lectures: 56,
    description:
      'Create inclusive digital products applying WCAG contrast standards, keyboard flows, clear microcopy, and human-centered Design Thinking.',
    whatYouWillLearn: [
      'Apply the 5 stages of Design Thinking to solve real user problems',
      'Meet WCAG AA/AAA color contrast and readable typography guidelines',
      'Design accessible forms, error messages, and modal focus behavior',
      'Conduct quick accessibility audits before development handoff',
    ],
    requirements: [
      'Open to designers, developers, and product beginners',
    ],
    curriculum: [
      {
        sectionId: 'section-1',
        sectionTitle: 'Human-Centered Design Thinking',
        lecturesCount: 18,
        duration: '4h 00m',
        lessons: [
          {
            lessonId: 'lesson-1',
            title: 'Empathy Mapping & Problem Framing',
            duration: '09:30',
            description:
              'Identify genuine learner pain points before sketching screens.',
          },
          {
            lessonId: 'lesson-2',
            title: 'Divergent Ideation & Storyboarding',
            duration: '10:15',
            description:
              'Explore multiple user journeys rapidly with low-cost sketches.',
          },
          {
            lessonId: 'lesson-3',
            title: 'Iterative Feedback Loops',
            duration: '08:45',
            description:
              'Refine prototypes early based on real usability findings.',
          },
        ],
      },
      {
        sectionId: 'section-2',
        sectionTitle: 'WCAG Visual & Cognitive Accessibility',
        lecturesCount: 20,
        duration: '4h 15m',
        lessons: [
          {
            lessonId: 'lesson-4',
            title: 'Color Contrast Ratios & Never Relying on Color Alone',
            duration: '10:50',
            description:
              'Pair status colors with clear icons and text indicators.',
          },
          {
            lessonId: 'lesson-5',
            title: 'Accessible Form Labels, Hints & Error States',
            duration: '11:20',
            description:
              'Make every validation error clear and keyboard-discoverable.',
          },
          {
            lessonId: 'lesson-6',
            title: 'Readable Line Lengths & Hierarchy',
            duration: '08:40',
            description:
              'Prevent eye strain with balanced spacing and heading order.',
          },
        ],
      },
      {
        sectionId: 'section-3',
        sectionTitle: 'Keyboard Flows & Audit Checklists',
        lecturesCount: 18,
        duration: '4h 00m',
        lessons: [
          {
            lessonId: 'lesson-7',
            title: 'Tab Order, Skip Links & Escape Closures',
            duration: '09:55',
            description:
              'Ensure drawers and modals behave predictably on keyboard.',
          },
          {
            lessonId: 'lesson-8',
            title: 'Writing Meaningful Alt Text and ARIA Labels',
            duration: '09:15',
            description:
              'Communicate icon buttons and thumbnails clearly to screen readers.',
          },
          {
            lessonId: 'lesson-9',
            title: 'Pre-Handoff Accessibility Sign-Off',
            duration: '09:05',
            description:
              'Document accessibility specs cleanly alongside design files.',
          },
        ],
      },
    ],
  },
  {
    id: 'course-24',
    title: 'Content Marketing & YouTube Channel Growth',
    instructor: 'Priya Deshmukh',
    category: 'Digital Marketing',
    image: '/images/course-marketing.jpg',
    rating: 4.7,
    reviewsCount: 1340,
    students: 11850,
    level: 'Intermediate',
    price: 79.99,
    discountedPrice: 19.99,
    badge: 'Trending',
    duration: '17h 50m',
    lectures: 78,
    description:
      'Build an organic content engine with topic research, compelling thumbnails/hooks, retention scripting, and multi-channel repurposing.',
    whatYouWillLearn: [
      'Identify searchable educational video topics with evergreen demand',
      'Craft click-worthy thumbnails and strong 30-second video openings',
      'Structure tutorial scripts that sustain audience retention',
      'Repurpose long-form tutorials into blog posts, shorts, and newsletters',
    ],
    requirements: [
      'Basic familiarity with digital publishing or social platforms',
    ],
    curriculum: [
      {
        sectionId: 'section-1',
        sectionTitle: 'Topic Strategy & Search Demand',
        lecturesCount: 26,
        duration: '5h 50m',
        lessons: [
          {
            lessonId: 'lesson-1',
            title: 'Finding High-Intent Educational Topics',
            duration: '09:40',
            description:
              'Research learner questions that drive steady organic views.',
          },
          {
            lessonId: 'lesson-2',
            title: 'Packaging Titles and Thumbnails Together',
            duration: '11:15',
            description:
              'Make title and visual curiosity work as one clear promise.',
          },
          {
            lessonId: 'lesson-3',
            title: 'Planning Sustainable Content Calendars',
            duration: '08:55',
            description:
              'Avoid creator burnout with batch production workflows.',
          },
        ],
      },
      {
        sectionId: 'section-2',
        sectionTitle: 'Scripting, Hooks & Audience Retention',
        lecturesCount: 26,
        duration: '6h 10m',
        lessons: [
          {
            lessonId: 'lesson-4',
            title: 'Nailing the First 30 Seconds Without Fluff',
            duration: '10:30',
            description:
              'Confirm viewer intent immediately and preview the outcome.',
          },
          {
            lessonId: 'lesson-5',
            title: 'Pacing, Pattern Interrupts & Visual Clarity',
            duration: '11:20',
            description:
              'Keep technical tutorials crisp and engaging from start to finish.',
          },
          {
            lessonId: 'lesson-6',
            title: 'Analyzing Audience Retention Graphs',
            duration: '09:45',
            description:
              'Spot intro drop-offs and boring segments using analytics.',
          },
        ],
      },
      {
        sectionId: 'section-3',
        sectionTitle: 'Repurposing & Conversion Funnels',
        lecturesCount: 26,
        duration: '5h 50m',
        lessons: [
          {
            lessonId: 'lesson-7',
            title: 'Turning Tutorials into Articles & Shorts',
            duration: '09:30',
            description:
              'Multiply reach from every long-form production.',
          },
          {
            lessonId: 'lesson-8',
            title: 'Connecting Organic Content to Course Signups',
            duration: '10:15',
            description:
              'Use helpful next-step calls-to-action naturally.',
          },
          {
            lessonId: 'lesson-9',
            title: 'Iterating Based on Viewer Comments & Metrics',
            duration: '08:50',
            description:
              'Let real audience feedback shape your next content series.',
          },
        ],
      },
    ],
  },
];

/**
 * Returns a flattened ordered array of lesson objects (with section metadata) for a course.
 */
export function getCourseLessons(course) {
  if (!course || !Array.isArray(course.curriculum)) {
    return [];
  }
  return course.curriculum.flatMap((section, sectionIndex) =>
    (section.lessons || []).map((lesson, lessonIndex) => {
      if (typeof lesson === 'string') {
        return {
          lessonId: `lesson-${sectionIndex + 1}-${lessonIndex + 1}`,
          title: lesson,
          duration: '08:00',
          description: section.sectionTitle,
          sectionId: section.sectionId || `section-${sectionIndex + 1}`,
          sectionTitle: section.sectionTitle,
        };
      }
      return {
        ...lesson,
        sectionId: section.sectionId || `section-${sectionIndex + 1}`,
        sectionTitle: section.sectionTitle,
      };
    })
  );
}

/**
 * Parses a "MM:SS" or "HH:MM:SS" duration string into seconds (defaults to 480s).
 */
export function parseDurationToSeconds(durationText) {
  if (!durationText || typeof durationText !== 'string') return 480;
  const parts = durationText.split(':').map((part) => Number(part));
  if (parts.some((num) => Number.isNaN(num) || num < 0)) return 480;
  if (parts.length === 2) {
    return parts[0] * 60 + parts[1];
  }
  if (parts.length === 3) {
    return parts[0] * 3600 + parts[1] * 60 + parts[2];
  }
  return 480;
}
