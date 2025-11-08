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

// Content Push System Types
export type PushItemType = 
    | 'flashcard' 
    | 'quiz' 
    | 'homework' 
    | 'listening' 
    | 'speaking' 
    | 'reading' 
    | 'kanji' 
    | 'caregiving' 
    | 'announcement';

export type PushState = 'draft' | 'scheduled' | 'live' | 'closed' | 'archived';

export type TargetType = 'class' | 'cohort' | 'group' | 'individual';

export type QuizQuestionType = 'mcq' | 'fitb' | 'match';

export interface QuizQuestion {
    id: string;
    type: QuizQuestionType;
    question: string;
    options?: string[]; // For MCQ
    correctAnswer: string | string[];
    points: number;
}

export interface PushItem {
    id: string;
    type: PushItemType;
    title: string;
    content: string;
    mediaUrl?: string; // audio/video/image
    questions?: QuizQuestion[]; // For quizzes/listening/reading
    kanjiData?: {
        character: string;
        strokeOrder: string; // SVG path or animation data
        examples: string[];
    };
    estimatedTime: number; // minutes
    difficulty: 'beginner' | 'intermediate' | 'advanced';
    tags: string[]; // JLPT/SSW tags
}

export interface PushTarget {
    type: TargetType;
    classIds?: number[];
    cohortIds?: number[];
    groupIds?: number[];
    studentIds?: number[];
}

export interface Push {
    id: number;
    title: string;
    description: string;
    items: PushItem[];
    target: PushTarget;
    state: PushState;
    scheduledAt?: string; // ISO datetime
    expiresAt?: string; // ISO datetime
    deadline?: string; // ISO datetime
    prerequisites?: string[]; // e.g., "Complete Lesson 5"
    createdAt: string;
    createdBy: number; // teacher ID
    lessonTags: string[];
    skillTags: string[];
    showModelAnswers: boolean;
    allowRetries: boolean;
    maxAttempts: number;
}

export type SubmissionStatus = 'pending' | 'in_progress' | 'completed' | 'late';

export interface Submission {
    id: number;
    pushId: number;
    studentId: number;
    status: SubmissionStatus;
    startedAt?: string;
    completedAt?: string;
    answers: Record<string, any>; // itemId -> answer data
    autoScore?: number; // 0-100, for auto-graded items
    manualScore?: number; // 0-100, for manually graded items
    rubricScores?: Record<string, number>; // For speaking/listening
    attempts: number;
    isLate: boolean;
}

export interface PushAnalytics {
    pushId: number;
    sent: number;
    opened: number;
    started: number;
    completed: number;
    avgScore: number;
    avgTimeToComplete: number; // minutes
    completionRate: number; // percentage
    perStudent: {
        studentId: number;
        opened: boolean;
        started: boolean;
        completed: boolean;
        score?: number;
        timeToComplete?: number;
        attempts: number;
    }[];
}

export interface ReviewItem {
    submissionId: number;
    pushId: number;
    pushTitle: string;
    studentId: number;
    studentName: string;
    itemId: string;
    itemType: PushItemType;
    submission: any; // audio/text response
    submittedAt: string;
    rubric?: {
        criteria: string[];
        scores: number[];
        feedback?: string;
    };
}
