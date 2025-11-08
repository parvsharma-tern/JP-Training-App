import React from 'react';
import type { Student, Class, PerformanceData, AssessmentData, UpcomingEvent, AttendanceRecord, Push, PushAnalytics, ReviewItem } from './types';

// --- Icon Components ---
// A generic icon component factory to avoid repetition
const createIcon = (d: string) => (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d={d} />
    </svg>
);

export const IconDashboard = createIcon("M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 1.5m1-1.5l1 1.5m0 0l-1 1.5m1-1.5l1 1.5M6 16.5h2.25m0 0h7.5m0 0h2.25M6 16.5l-1 1.5m1-1.5l1 1.5m0 0l-1 1.5m1-1.5l1 1.5");
export const IconUsers = createIcon("M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-4.663M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0z");
export const IconContent = createIcon("M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25");
export const IconReports = createIcon("M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z");
export const IconAttendance = createIcon("M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0h18M12 12.75h.008v.008H12v-.008z");
export const IconMenu = createIcon("M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5");
export const IconCalendar = IconAttendance;
export const IconChevronRight = createIcon("M8.25 4.5l7.5 7.5-7.5 7.5");
export const IconChevronLeft = createIcon("M15.75 19.5L8.25 12l7.5-7.5");
export const IconCheck = createIcon("M4.5 12.75l6 6 9-13.5");
export const IconMail = createIcon("M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75");
export const IconHelpCircle = createIcon("M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z");
export const IconClock = createIcon("M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z");
export const IconMessageCircle = createIcon("M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m3.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.76 9.76 0 01-2.53-.372A4.956 4.956 0 0016.5 13.5c0-1.789-.988-3.35-2.483-4.131A9.764 9.764 0 0112 3c4.97 0 9 3.694 9 8.25z");
export const IconDownload = createIcon("M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3");
export const IconX = createIcon("M6 18L18 6M6 6l12 12");

export const TernLogo = (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
    <img src="/assets/tern-logo.png" alt="TERN" onError={(e) => {
        // Fallback if image doesn't exist
        const target = e.target as HTMLImageElement;
        target.style.display = 'none';
    }} {...props} />
);
// --- End Icon Components ---

// --- Mock Data ---

export const CLASSES: Class[] = [
  { id: 1, name: 'JLPT N5 Section A' },
  { id: 2, name: 'JLPT N5 Section B' },
];

// Section A students (25 students)
const sectionAStudents = [
    "Ankita Das",
    "Bidisha Saikia",
    "Roshni Deka",
    "Ibarisha Nongrum",
    "Merinda Marak",
    "Thoibi Chanu",
    "Ningthoujam Rani",
    "Lalduhawmi Khiangte",
    "Lalhmingmawii Pachuau",
    "Kivika Zimik",
    "Arenla Jamir",
    "Dawa Bhutia",
    "Sonam Lepcha",
    "Soma Debbarma",
    "Priya Reang",
    "Aleena Joseph",
    "Neha Kurian",
    "Athira Nair",
    "Gopika Menon",
    "Sreelakshmi Pillai",
    "Mounika Reddy",
    "Keerthana Chennuri",
    "Harika Koppula",
    "Shanmathi Goud",
    "Soujanya Kolluri"
];

// Section B students (15 students)
const sectionBStudents = [
    "Lhingneithem Kipgen",
    "Bidyutika Bora",
    "Chanu Ibemcha",
    "T Rinching Bhutia",
    "Roshni Doley",
    "Elina Narzary",
    "Zothanpari Khiangte",
    "Meera Saji",
    "Athira Pradeep",
    "Keerthana Balan",
    "Kalyani M",
    "Deepika Reddy",
    "Sirisha Ch",
    "Navitha Kolluri",
    "Chandana Pasupuleti"
];

const generateAttendance = (studentId: number): AttendanceRecord[] => {
    const records: AttendanceRecord[] = [];
    const today = new Date();
    for (let i = 0; i < 30; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() - i);
        const dateStr = date.toISOString().split('T')[0];
        const rand = Math.random();
        if (rand < 0.85) { records.push({ date: dateStr, status: 'present' }); }
        else if (rand < 0.92) { records.push({ date: dateStr, status: 'informed_absence', notes: 'Doctor\'s appointment.' }); }
        else if (rand < 0.97) { records.push({ date: dateStr, status: 'uninformed_absence' }); }
        else { records.push({ date: dateStr, status: 'left_early', notes: 'Felt unwell.' }); }
    }
    return records;
};

export const STUDENTS: Student[] = [
    // Section A students (classId 1)
    ...sectionAStudents.map((name, index) => ({
        id: index + 1,
        name,
        classId: 1,
        avatarUrl: `https://picsum.photos/seed/${index + 1}/100/100`,
        attendance: generateAttendance(index + 1),
    })),
    // Section B students (classId 2)
    ...sectionBStudents.map((name, index) => ({
        id: sectionAStudents.length + index + 1,
        name,
        classId: 2,
        avatarUrl: `https://picsum.photos/seed/${sectionAStudents.length + index + 1}/100/100`,
        attendance: generateAttendance(sectionAStudents.length + index + 1),
    })),
];

const generatePerformanceData = (studentId: number): PerformanceData[] => {
  const data: PerformanceData[] = [];
  const categories: PerformanceData['category'][] = ['script', 'vocab', 'quizzes', 'voice'];
  const today = new Date();
  for (let i = 0; i < 4; i++) { // 4 weeks of data
    categories.forEach(category => {
      const date = new Date(today);
      date.setDate(today.getDate() - (i * 7));
      data.push({
        id: (studentId * 100) + (i * 4) + categories.indexOf(category),
        studentId,
        date: date.toISOString().split('T')[0],
        category,
        score: Math.floor(Math.random() * 40) + 55, // Score between 55 and 95
      });
    });
  }
  return data;
};

export const PERFORMANCE_DATA: PerformanceData[] = STUDENTS.flatMap(student => generatePerformanceData(student.id));

export const ASSESSMENT_DATA: AssessmentData[] = STUDENTS.flatMap(student => [
    { id: student.id * 2 - 1, studentId: student.id, contentName: 'Chapter 1 Verbs', type: 'quiz', date: '2024-07-15', score: Math.floor(Math.random() * 5) + 6, maxScore: 10 },
    { id: student.id * 2, studentId: student.id, contentName: 'Mid-term Exam', type: 'test', date: '2024-07-22', score: Math.floor(Math.random() * 30) + 65, maxScore: 100 },
]);

export const UPCOMING_EVENTS: UpcomingEvent[] = [
    { id: 1, classId: 1, title: 'JLPT N5 Mock Test', date: new Date(new Date().setDate(new Date().getDate() + 5)).toISOString().split('T')[0] },
    { id: 2, classId: 1, title: 'Kanji Quiz (Week 5)', date: new Date(new Date().setDate(new Date().getDate() + 12)).toISOString().split('T')[0] },
    { id: 3, classId: 2, title: 'Oral Presentation', date: new Date(new Date().setDate(new Date().getDate() + 10)).toISOString().split('T')[0] },
    { id: 4, classId: 2, title: 'Chapter 8 Test', date: new Date(new Date().setDate(new Date().getDate() + 7)).toISOString().split('T')[0] },
];

// Content Push System Mock Data
export const PUSHES: Push[] = [
    {
        id: 1,
        title: 'Lesson 5 Vocabulary Review',
        description: 'Review key vocabulary from Lesson 5 with flashcards and mini-quiz',
        items: [
            {
                id: 'item-1',
                type: 'flashcard',
                title: 'Basic Greetings',
                content: 'Practice common greetings: おはよう (ohayou), こんにちは (konnichiwa), こんばんは (konbanwa)',
                estimatedTime: 5,
                difficulty: 'beginner',
                tags: ['JLPT N5', 'vocabulary'],
            },
            {
                id: 'item-2',
                type: 'quiz',
                title: 'Vocabulary Quiz',
                content: 'Test your understanding of Lesson 5 vocabulary',
                questions: [
                    {
                        id: 'q1',
                        type: 'mcq',
                        question: 'What does おはよう mean?',
                        options: ['Good morning', 'Good afternoon', 'Good evening', 'Good night'],
                        correctAnswer: 'Good morning',
                        points: 10,
                    },
                ],
                estimatedTime: 8,
                difficulty: 'beginner',
                tags: ['JLPT N5', 'vocabulary'],
            },
        ],
        target: { type: 'class', classIds: [1] },
        state: 'live',
        deadline: new Date(new Date().setDate(new Date().getDate() + 7)).toISOString(),
        createdAt: new Date(new Date().setDate(new Date().getDate() - 2)).toISOString(),
        createdBy: 1,
        lessonTags: ['Lesson 5', 'JLPT N5'],
        skillTags: ['vocabulary', 'reading'],
        showModelAnswers: true,
        allowRetries: true,
        maxAttempts: 3,
    },
    {
        id: 2,
        title: 'Listening Comprehension Practice',
        description: 'Practice listening skills with short audio snippets and comprehension questions',
        items: [
            {
                id: 'item-3',
                type: 'listening',
                title: 'Daily Conversation',
                content: 'Listen to a short conversation and answer the questions',
                mediaUrl: '/audio/daily-conversation.mp3',
                questions: [
                    {
                        id: 'q2',
                        type: 'mcq',
                        question: 'What time did they meet?',
                        options: ['9 AM', '10 AM', '11 AM', '12 PM'],
                        correctAnswer: '10 AM',
                        points: 10,
                    },
                ],
                estimatedTime: 10,
                difficulty: 'intermediate',
                tags: ['JLPT N5', 'listening'],
            },
        ],
        target: { type: 'class', classIds: [1] },
        state: 'live',
        deadline: new Date(new Date().setDate(new Date().getDate() + 5)).toISOString(),
        createdAt: new Date(new Date().setDate(new Date().getDate() - 1)).toISOString(),
        createdBy: 1,
        lessonTags: ['Lesson 6', 'JLPT N5'],
        skillTags: ['listening', 'comprehension'],
        showModelAnswers: true,
        allowRetries: true,
        maxAttempts: 2,
    },
    {
        id: 3,
        title: 'Speaking Drill: Self Introduction',
        description: 'Practice introducing yourself in Japanese',
        items: [
            {
                id: 'item-4',
                type: 'speaking',
                title: 'Record Your Introduction',
                content: 'Record yourself introducing your name, age, and where you are from',
                estimatedTime: 5,
                difficulty: 'beginner',
                tags: ['JLPT N5', 'speaking'],
            },
        ],
        target: { type: 'individual', studentIds: [1, 2, 3, 4, 5] },
        state: 'live',
        deadline: new Date(new Date().setDate(new Date().getDate() + 3)).toISOString(),
        createdAt: new Date(new Date().setDate(new Date().getDate() - 3)).toISOString(),
        createdBy: 1,
        lessonTags: ['Lesson 3', 'JLPT N5'],
        skillTags: ['speaking', 'pronunciation'],
        showModelAnswers: false,
        allowRetries: true,
        maxAttempts: 3,
    },
    {
        id: 4,
        title: 'Kanji Practice: Numbers',
        description: 'Learn stroke order for number kanji',
        items: [
            {
                id: 'item-5',
                type: 'kanji',
                title: 'Numbers 1-10',
                content: 'Practice writing numbers in kanji',
                kanjiData: {
                    character: '一',
                    strokeOrder: 'M 0,0 L 100,0',
                    examples: ['一つ (hitotsu)', '一人 (hitori)', '一時間 (ichijikan)'],
                },
                estimatedTime: 8,
                difficulty: 'beginner',
                tags: ['JLPT N5', 'kanji'],
            },
        ],
        target: { type: 'class', classIds: [1] },
        state: 'scheduled',
        scheduledAt: new Date(new Date().setDate(new Date().getDate() + 1)).toISOString(),
        deadline: new Date(new Date().setDate(new Date().getDate() + 8)).toISOString(),
        createdAt: new Date(new Date().setDate(new Date().getDate() - 5)).toISOString(),
        createdBy: 1,
        lessonTags: ['Lesson 4', 'JLPT N5'],
        skillTags: ['kanji', 'writing'],
        showModelAnswers: true,
        allowRetries: true,
        maxAttempts: 5,
    },
    {
        id: 5,
        title: 'Homework Pack: Week 5',
        description: 'Mixed practice exercises for Week 5 content',
        items: [
            {
                id: 'item-6',
                type: 'homework',
                title: 'Grammar Exercises',
                content: 'Complete the grammar exercises from the textbook',
                estimatedTime: 15,
                difficulty: 'intermediate',
                tags: ['JLPT N5', 'grammar'],
            },
            {
                id: 'item-7',
                type: 'quiz',
                title: 'Reading Comprehension',
                content: 'Read the passage and answer questions',
                estimatedTime: 12,
                difficulty: 'intermediate',
                tags: ['JLPT N5', 'reading'],
            },
        ],
        target: { type: 'class', classIds: [1] },
        state: 'draft',
        createdAt: new Date().toISOString(),
        createdBy: 1,
        lessonTags: ['Week 5', 'JLPT N5'],
        skillTags: ['grammar', 'reading'],
        showModelAnswers: true,
        allowRetries: false,
        maxAttempts: 1,
    },
];

export const PUSH_ANALYTICS: PushAnalytics[] = [
    {
        pushId: 1,
        sent: 25,
        opened: 22,
        started: 20,
        completed: 18,
        avgScore: 85.5,
        avgTimeToComplete: 12.3,
        completionRate: 72,
        perStudent: STUDENTS.slice(0, 25).map((student, idx) => ({
            studentId: student.id,
            opened: idx < 22,
            started: idx < 20,
            completed: idx < 18,
            score: idx < 18 ? Math.floor(Math.random() * 30) + 70 : undefined,
            timeToComplete: idx < 18 ? Math.random() * 5 + 10 : undefined,
            attempts: idx < 18 ? Math.floor(Math.random() * 2) + 1 : 0,
        })),
    },
    {
        pushId: 2,
        sent: 25,
        opened: 20,
        started: 18,
        completed: 15,
        avgScore: 78.2,
        avgTimeToComplete: 15.7,
        completionRate: 60,
        perStudent: STUDENTS.slice(0, 25).map((student, idx) => ({
            studentId: student.id,
            opened: idx < 20,
            started: idx < 18,
            completed: idx < 15,
            score: idx < 15 ? Math.floor(Math.random() * 30) + 65 : undefined,
            timeToComplete: idx < 15 ? Math.random() * 5 + 12 : undefined,
            attempts: idx < 15 ? Math.floor(Math.random() * 2) + 1 : 0,
        })),
    },
    {
        pushId: 3,
        sent: 5,
        opened: 5,
        started: 4,
        completed: 3,
        avgScore: 82.0,
        avgTimeToComplete: 6.5,
        completionRate: 60,
        perStudent: STUDENTS.slice(0, 5).map((student, idx) => ({
            studentId: student.id,
            opened: idx < 5,
            started: idx < 4,
            completed: idx < 3,
            score: idx < 3 ? Math.floor(Math.random() * 20) + 75 : undefined,
            timeToComplete: idx < 3 ? Math.random() * 3 + 5 : undefined,
            attempts: idx < 3 ? Math.floor(Math.random() * 2) + 1 : 0,
        })),
    },
];

export const REVIEW_QUEUE: ReviewItem[] = [
    {
        submissionId: 1,
        pushId: 3,
        pushTitle: 'Speaking Drill: Self Introduction',
        studentId: 1,
        studentName: STUDENTS[0].name,
        itemId: 'item-4',
        itemType: 'speaking',
        submission: { audioUrl: '/audio/submission-1.mp3', duration: 45 },
        submittedAt: new Date(new Date().setHours(new Date().getHours() - 2)).toISOString(),
        rubric: {
            criteria: ['Pronunciation', 'Fluency', 'Accuracy', 'Completeness'],
            scores: [0, 0, 0, 0],
        },
    },
    {
        submissionId: 2,
        pushId: 3,
        pushTitle: 'Speaking Drill: Self Introduction',
        studentId: 2,
        studentName: STUDENTS[1].name,
        itemId: 'item-4',
        itemType: 'speaking',
        submission: { audioUrl: '/audio/submission-2.mp3', duration: 52 },
        submittedAt: new Date(new Date().setHours(new Date().getHours() - 5)).toISOString(),
        rubric: {
            criteria: ['Pronunciation', 'Fluency', 'Accuracy', 'Completeness'],
            scores: [0, 0, 0, 0],
        },
    },
    {
        submissionId: 3,
        pushId: 3,
        pushTitle: 'Speaking Drill: Self Introduction',
        studentId: 3,
        studentName: STUDENTS[2].name,
        itemId: 'item-4',
        itemType: 'speaking',
        submission: { audioUrl: '/audio/submission-3.mp3', duration: 38 },
        submittedAt: new Date(new Date().setHours(new Date().getHours() - 8)).toISOString(),
        rubric: {
            criteria: ['Pronunciation', 'Fluency', 'Accuracy', 'Completeness'],
            scores: [0, 0, 0, 0],
        },
    },
];