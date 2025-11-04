import React from 'react';
import type { Student, Class, PerformanceData, AssessmentData, UpcomingEvent, AttendanceRecord } from './types';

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

export const TernLogo = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 205 48" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M36.63 21.44c.46-3.83.2-7.68-1.04-11.33-1.4-4.1-3.6-7.8-6.5-10.87C25.13 3.2 21.05 3.5 17.5 3.5c-3.1 0-6.14.73-8.8 2.1-4.8 2.4-8.6 6.5-10.4 11.4-.8 2.4-1.3 5-1.3 7.6 0 4.1.9 8.1 2.7 11.8.8 1.7 1.8 3.3 2.9 4.8 1.4 1.8 3 3.5 4.8 4.9 3.9 3.1 8.5 4.8 13.5 4.9h.2c5-.1 9.7-1.8 13.5-4.9 1.1-1 2.1-2.1 3-3.3 2.1-2.8 3.5-6 4.1-9.4z" fill="#047857" />
        <path d="M12.9 22.14c-1.4-1.8-2.6-3.8-3.5-5.9-1.2-2.8-1.8-5.8-1.7-8.8 0-2.3.4-4.6 1.2-6.7C2.7 5.14 0 8.14 0 8.14c6.3 4.6 11.3 10.8 14.3 18.2 1.1 2.6 1.8 5.4 2 8.3-2-1.3-3.8-2.8-5.4-4.5z" fill="#10B981" />
        <path d="M65.73 3.5h11.9v41h-11.9z" fill="#047857" />
        <path d="M99.63 3.5h23.1v5.7h-16v10.5h16v5.7h-16v10.6h16v5.7h-23.1z" fill="#047857" />
        <path d="M152.13 24c0-6.3-2.3-11.7-6.8-15.4-4.5-3.7-10.5-5.6-17.8-5.6h-16.3v41h16.3c7.3 0 13.3-1.9 17.8-5.6 4.5-3.8 6.8-9.1 6.8-15.4zm-12 12.5c-3 2.7-7.3 4.1-12.8 4.1h-9v-33h9c5.5 0 9.8 1.4 12.8 4.2 3.1 2.8 4.6 6.2 4.6 10.2s-1.5 7.4-4.6 10z" fill="#047857" />
        <path d="M194.83 44.5h-13l-16-25.7v25.7h-12.2V3.5h13l16 25.7V3.5h12.2v41z" fill="#047857" />
    </svg>
);
// --- End Icon Components ---

// --- Mock Data ---

export const CLASSES: Class[] = [
  { id: 1, name: 'JLPT N5 - Section A' },
  { id: 2, name: 'JLPT N5 - Section B' },
  { id: 3, name: 'JLPT N4 - Intermediate' },
];

const studentNames = [
    // South India
    "Aishwarya Menon", "Ananya Nair", "Deepika Reddy", "Gayathri Iyer", "Indira Rao",
    "Kavya Pillai", "Lakshmi Kumar", "Meera Krishnan", "Nithya Sharma", "Padma Venkatesh",
    "Priya Das", "Radha Murthy", "Revathi Gopal", "Savitri Prasad", "Shanti Gupta",
    "Shruti Desai", "Sita Subramanian", "Soumya Hegde", "Uma Patel", "Vasudha Joshi",
    "Vidya Balan", "Amrita Singh", "Divya Bhatia", "Geetha Rajan", "Jyothi Verma",
    // Northeast India
    "Alisha Rai", "Bimala Gurung", "Choden Lepcha", "Diki Sherpa", "Esha Munda",
    "Karma Bhutia", "Lhamo Tamang", "Maya Subba", "Pema Wangmo", "Rinzing Kazi",
    "Sangita Chettri", "Sonam Lama", "Tashi Dolma", "Urmila Devi", "Yangchen Dukpa"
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

export const STUDENTS: Student[] = studentNames.map((name, index) => {
    const id = index + 1;
    // Class 1 gets 25 students, Class 2 gets the rest (15)
    const classId = index < 25 ? 1 : 2; 
    return {
        id,
        name,
        classId,
        avatarUrl: `https://picsum.photos/seed/${id}/100/100`,
        attendance: generateAttendance(id),
    };
});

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
    { id: 5, classId: 3, title: 'Final Project Due', date: new Date(new Date().setDate(new Date().getDate() + 14)).toISOString().split('T')[0] },
];