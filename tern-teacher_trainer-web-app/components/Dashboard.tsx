import React, { useState, useMemo } from 'react';
import { STUDENTS, CLASSES, PERFORMANCE_DATA, ASSESSMENT_DATA, UPCOMING_EVENTS, IconCalendar, IconUsers } from '../constants';
import StudentPerformanceChart from './StudentPerformanceChart';
import type { PerformanceData } from '../types';

const StatCard: React.FC<{ label: string; value: string | number; }> = ({ label, value }) => (
    <div className="bg-surface p-4 rounded-lg shadow-md">
        <p className="text-sm text-text-secondary">{label}</p>
        <p className="text-2xl font-bold text-text-primary">{value}</p>
    </div>
);

interface DashboardProps {
    onSelectStudent?: (studentId: number) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onSelectStudent }) => {
    const [selectedClassId, setSelectedClassId] = useState<number>(CLASSES[0].id);

    const classStudents = useMemo(() => {
        return STUDENTS.filter(s => s.classId === selectedClassId);
    }, [selectedClassId]);

    const classPerformanceData = useMemo(() => {
        const studentIds = classStudents.map(s => s.id);
        return PERFORMANCE_DATA.filter(p => studentIds.includes(p.studentId));
    }, [classStudents]);

    const classAssessments = useMemo(() => {
        const studentIds = classStudents.map(s => s.id);
        return ASSESSMENT_DATA.filter(a => studentIds.includes(a.studentId));
    }, [classStudents]);

    const classAverageScore = useMemo(() => {
        if (classAssessments.length === 0) return 0;
        const totalPercentage = classAssessments.reduce((sum, item) => sum + (item.score / item.maxScore * 100), 0);
        return Math.round(totalPercentage / classAssessments.length);
    }, [classAssessments]);

    const topStudents = useMemo(() => {
        return classStudents.map(student => {
            const studentAssessments = classAssessments.filter(a => a.studentId === student.id && a.type === 'test');
            const avgScore = studentAssessments.length > 0
                ? Math.round(studentAssessments.reduce((sum, a) => sum + (a.score / a.maxScore * 100), 0) / studentAssessments.length)
                : 0;
            return { ...student, avgScore };
        }).sort((a, b) => b.avgScore - a.avgScore).slice(0, 5);
    }, [classStudents, classAssessments]);

    const upcomingEvents = useMemo(() => {
        return UPCOMING_EVENTS
            .filter(e => e.classId === selectedClassId)
            .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    }, [selectedClassId]);

    return (
        <div className="space-y-6">
            <div className="bg-surface p-4 rounded-lg shadow-md flex flex-col md:flex-row justify-between items-center gap-4">
                <h3 className="text-xl font-bold text-text-primary">Batch</h3>
                <select
                    value={selectedClassId}
                    onChange={(e) => setSelectedClassId(Number(e.target.value))}
                    className="w-full md:w-auto bg-background border border-border rounded-lg px-4 py-2 text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                >
                    {CLASSES.map(c => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard label="Students in Class" value={classStudents.length} />
                <StatCard label="Class Average" value={`${classAverageScore}%`} />
                <StatCard label="Upcoming Events" value={upcomingEvents.length} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-surface p-6 rounded-lg shadow-md">
                    <h3 className="text-xl font-bold mb-4 text-text-primary">Class Performance Trend</h3>
                    <p className="text-text-secondary mb-4 text-sm">Average scores by category over the last 4 weeks.</p>
                    <StudentPerformanceChart data={classPerformanceData} chartType="line" />
                </div>

                <div className="space-y-6">
                     <div className="bg-surface p-6 rounded-lg shadow-md">
                        <h3 className="text-xl font-bold mb-4 text-text-primary flex items-center">
                            <IconUsers className="w-6 h-6 mr-2 text-primary" />
                            Top Performing Students
                        </h3>
                        <div className="space-y-3">
                            {topStudents.map(student => (
                                <div key={student.id} className="flex items-center justify-between">
                                    <div 
                                        className={`flex items-center ${onSelectStudent ? 'cursor-pointer hover:opacity-80 transition-opacity' : ''}`}
                                        onClick={() => onSelectStudent?.(student.id)}
                                    >
                                        <img src={student.avatarUrl} alt={student.name} className="w-9 h-9 rounded-full mr-3" />
                                        <p className="font-medium text-sm text-text-primary hover:text-primary transition-colors">{student.name}</p>
                                    </div>
                                    <p className="font-bold text-primary">{student.avgScore}%</p>
                                </div>
                            ))}
                        </div>
                    </div>
                     <div className="bg-surface p-6 rounded-lg shadow-md">
                        <h3 className="text-xl font-bold mb-4 text-text-primary flex items-center">
                            <IconCalendar className="w-6 h-6 mr-2 text-primary" />
                            Upcoming Events
                        </h3>
                        <div className="space-y-3">
                            {upcomingEvents.slice(0, 3).map(event => (
                                <div key={event.id} className="flex items-start">
                                    <div className="text-center mr-4 flex-shrink-0">
                                        <p className="font-bold text-primary text-sm">{new Date(event.date).toLocaleDateString('en-US', { month: 'short' })}</p>
                                        <p className="text-xl font-bold text-text-primary">{new Date(event.date).getDate()}</p>
                                    </div>
                                    <div>
                                        <p className="font-semibold text-text-primary text-sm">{event.title}</p>
                                        <p className="text-xs text-text-secondary">{CLASSES.find(c=>c.id === event.classId)?.name}</p>
                                    </div>
                                </div>
                            ))}
                             {upcomingEvents.length === 0 && (
                                <p className="text-sm text-text-secondary text-center py-4">No upcoming events for this class.</p>
                             )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;