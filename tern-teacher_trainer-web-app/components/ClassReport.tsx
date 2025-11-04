
import React, { useState, useMemo } from 'react';
import { STUDENTS, CLASSES, PERFORMANCE_DATA, ASSESSMENT_DATA, IconDownload } from '../constants';
import StudentPerformanceChart from './StudentPerformanceChart';

const ClassReport: React.FC = () => {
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

    const attendanceStats = useMemo(() => {
        let totalDays = 0;
        let presentDays = 0;
        classStudents.forEach(student => {
            totalDays += student.attendance.length;
            presentDays += student.attendance.filter(a => a.status === 'present').length;
        });
        return totalDays > 0 ? Math.round((presentDays / totalDays) * 100) : 0;
    }, [classStudents]);

    const strugglingStudents = useMemo(() => {
         return classStudents.map(student => {
            const studentAssessments = classAssessments.filter(a => a.studentId === student.id);
            const avgScore = studentAssessments.length > 0
                ? Math.round(studentAssessments.reduce((sum, a) => sum + (a.score / a.maxScore * 100), 0) / studentAssessments.length)
                : 0;
            return { ...student, avgScore };
        }).filter(s => s.avgScore < 70 && s.avgScore > 0).sort((a, b) => a.avgScore - b.avgScore).slice(0, 3);
    }, [classStudents, classAssessments]);

    return (
        <div className="space-y-6 bg-surface p-6 rounded-lg shadow-lg">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <h3 className="text-xl font-bold text-text-primary">Class Performance Report</h3>
                <div className="flex items-center gap-4">
                     <select
                        value={selectedClassId}
                        onChange={(e) => setSelectedClassId(Number(e.target.value))}
                        className="w-full md:w-auto bg-background border border-border rounded-lg px-4 py-2 text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                        {CLASSES.map(c => (
                            <option key={c.id} value={c.id}>{c.name}</option>
                        ))}
                    </select>
                    <button className="flex items-center bg-primary text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors">
                        <IconDownload className="w-5 h-5 mr-2" />
                        Export Report
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-background p-4 rounded-lg border border-border">
                    <p className="text-sm text-text-secondary">Total Students</p>
                    <p className="text-2xl font-bold text-text-primary">{classStudents.length}</p>
                </div>
                 <div className="bg-background p-4 rounded-lg border border-border">
                    <p className="text-sm text-text-secondary">Average Score</p>
                    <p className="text-2xl font-bold text-primary">{classAverageScore}%</p>
                </div>
                 <div className="bg-background p-4 rounded-lg border border-border">
                    <p className="text-sm text-text-secondary">Attendance Rate</p>
                    <p className="text-2xl font-bold text-green-600">{attendanceStats}%</p>
                </div>
            </div>

            <div>
                <h4 className="text-lg font-bold mb-4 text-text-primary">Overall Performance Trend</h4>
                <StudentPerformanceChart data={classPerformanceData} chartType="line" />
            </div>

            <div>
                <h4 className="text-lg font-bold mb-4 text-text-primary">Students Needing Attention</h4>
                {strugglingStudents.length > 0 ? (
                    <div className="space-y-2">
                        {strugglingStudents.map(student => (
                            <div key={student.id} className="flex items-center justify-between bg-background p-3 rounded-md border border-border">
                               <div className="flex items-center">
                                    <img src={student.avatarUrl} alt={student.name} className="w-8 h-8 rounded-full mr-3" />
                                    <p className="font-medium text-sm">{student.name}</p>
                                </div>
                                <div>
                                    <span className="text-sm text-text-secondary">Avg. Score: </span>
                                    <span className="font-bold text-red-500">{student.avgScore}%</span>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-sm text-text-secondary text-center py-4 bg-background rounded-md border border-border">All students are performing well.</p>
                )}
            </div>
        </div>
    );
};

export default ClassReport;
