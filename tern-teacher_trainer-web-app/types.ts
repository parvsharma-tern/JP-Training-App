export type Page = 'dashboard' | 'students' | 'attendance' | 'content' | 'reports';

export type AttendanceStatus = 'present' | 'informed_absence' | 'uninformed_absence' | 'left_early';

export interface AttendanceRecord {
    date: string; // YYYY-MM-DD
    status: AttendanceStatus;
    notes?: string;
}

export interface Student {
    id: number;
    name: string;
    classId: number;
    avatarUrl: string;
    attendance: AttendanceRecord[];
}

export interface Class {
    id: number;
    name: string;
}

export interface PerformanceData {
    id: number;
    studentId: number;
    date: string; // YYYY-MM-DD
    category: 'script' | 'vocab' | 'quizzes' | 'voice';
    score: number; // 0-100
}

export interface AssessmentData {
    id: number;
    studentId: number;
    contentName: string;
    type: 'quiz' | 'test';
    date: string; // YYYY-MM-DD
    score: number;
    maxScore: number;
}

export interface UpcomingEvent {
    id: number;
    classId: number;
    title: string;
    date: string; // YYYY-MM-DD
}

export interface Recommendation {
    weakness: string;
    suggestion: string;
    rationale: string;
}

export interface AiAnalysis {
    summary: string;
    recommendations: Recommendation[];
}

export interface AssignmentPayload {
    contentType: 'practice' | 'test' | 'reading' | 'homework';
    dueDate: string;
    notes: string;
}
