export type NavItem = {
  href: string;
  label: string;
};

export type Course = {
  id: string;
  name: string;
  code: string;
  progress: number;
  grade: string;
  focus: string;
  nextExam: string;
};

export type StudyMetric = {
  label: string;
  value: string;
  detail: string;
};

export type Flashcard = {
  question: string;
  answer: string;
  difficulty: "Easy" | "Medium" | "Hard";
  course: string;
  tag: string;
};

export type QuizQuestion = {
  prompt: string;
  type: string;
  weakTopic: string;
};

export const marketingNav: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/login", label: "Login" },
];

export const appNav: NavItem[] = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/courses", label: "Courses" },
  { href: "/study-room", label: "Study Room" },
  { href: "/flashcards", label: "Flashcards" },
  { href: "/pretests", label: "Pretests" },
  { href: "/study-guides", label: "Study Guides" },
  { href: "/grade-calculator", label: "Grade Calculator" },
  { href: "/progress", label: "Progress" },
  { href: "/settings", label: "Settings" },
];

export const courses: Course[] = [
  {
    id: "course-1",
    name: "Course 1",
    code: "COURSE 1",
    progress: 0,
    grade: "--",
    focus: "Add notes to generate flashcards and pretests.",
    nextExam: "Not set",
  },
  {
    id: "course-2",
    name: "Course 2",
    code: "COURSE 2",
    progress: 0,
    grade: "--",
    focus: "Use this placeholder until real user data is connected.",
    nextExam: "Not set",
  },
  {
    id: "course-3",
    name: "Course 3",
    code: "COURSE 3",
    progress: 0,
    grade: "--",
    focus: "Replace seeded examples with data from your database.",
    nextExam: "Not set",
  },
];

export const dashboardMetrics: StudyMetric[] = [
  {
    label: "Flashcards reviewed",
    value: "0",
    detail: "No study activity yet",
  },
  {
    label: "Average quiz score",
    value: "--",
    detail: "Scores appear after the first pretest",
  },
  {
    label: "Study streak",
    value: "0 days",
    detail: "Start a session to begin your streak",
  },
  {
    label: "Upcoming tests",
    value: "0",
    detail: "Add exam dates in your courses",
  },
];

export const aiSuggestions = [
  "Create a course and add your first notes to unlock AI study suggestions.",
  "Generate a small flashcard set first so the dashboard has real learning data to work with.",
  "Add an exam date to a course to start getting better study timing recommendations.",
];

export const featureHighlights = [
  {
    title: "AI Flashcards",
    description:
      "Turn notes, textbook excerpts, or pasted lecture content into clean question-and-answer sets.",
  },
  {
    title: "Pretest Questions",
    description:
      "Generate multiple choice, short answer, true/false, and fill-in-the-blank practice before exam day.",
  },
  {
    title: "Study Guide Generator",
    description:
      "Pull out key definitions, formulas, examples, and likely exam topics from your material.",
  },
  {
    title: "Grade Calculator",
    description:
      "Estimate current standing, final targets, and what score you need on upcoming assignments.",
  },
  {
    title: "AI Study Assistant",
    description:
      "Ask course-specific questions, get simpler explanations, and request quizzes based on your notes.",
  },
  {
    title: "Progress Tracking",
    description:
      "Monitor weak topics, study streaks, quiz improvements, and review volume in one dashboard.",
  },
];

export const flashcards: Flashcard[] = [
  {
    question: "Sample flashcard question",
    answer: "This card will be replaced by AI-generated content from your notes.",
    difficulty: "Easy",
    course: "Course 1",
    tag: "Sample",
  },
  {
    question: "Another sample flashcard",
    answer: "Use this layout as a placeholder until real data is connected.",
    difficulty: "Medium",
    course: "Course 2",
    tag: "Placeholder",
  },
  {
    question: "Harder sample flashcard",
    answer: "The final app should populate this from user uploads or pasted notes.",
    difficulty: "Hard",
    course: "Course 3",
    tag: "Demo",
  },
];

export const quizQuestions: QuizQuestion[] = [
  {
    prompt: "Sample multiple-choice prompt appears here after generation.",
    type: "Multiple choice",
    weakTopic: "Not available yet",
  },
  {
    prompt: "Sample short-answer prompt appears here after generation.",
    type: "Short answer",
    weakTopic: "Not available yet",
  },
  {
    prompt: "Sample true/false prompt appears here after generation.",
    type: "True / false",
    weakTopic: "Not available yet",
  },
];

export const gradeItems = [
  { name: "Assignment 1", weight: "0%", score: "--" },
  { name: "Assignment 2", weight: "0%", score: "--" },
  { name: "Assignment 3", weight: "0%", score: "--" },
  { name: "Final exam target", weight: "0%", score: "--" },
];

export const studyTimeline = [
  { day: "Mon", minutes: 0 },
  { day: "Tue", minutes: 0 },
  { day: "Wed", minutes: 0 },
  { day: "Thu", minutes: 0 },
  { day: "Fri", minutes: 0 },
  { day: "Sat", minutes: 0 },
  { day: "Sun", minutes: 0 },
];
