import React, { useState, useMemo } from 'react';
import { STUDENTS, PERFORMANCE_DATA, ASSESSMENT_DATA, CLASSES, IconDownload } from '../constants';
import StudentPerformanceChart from './StudentPerformanceChart';
import AiRecommendations from './AiRecommendations';
import type { AttendanceStatus } from '../types';

const StudentReport: React.FC = () => {
    const [selectedClassId, setSelectedClassId] = useState<number>(CLASSES[0].id);

    const studentsInClass = useMemo(() => {
        return STUDENTS.filter(s => s.classId === selectedClassId);
    }, [selectedClassId]);

    const [selectedStudentId, setSelectedStudentId] = useState<number | null>(studentsInClass[0]?.id ?? null);

    const handleClassChange = (classId: number) => {
        setSelectedClassId(classId);
        const firstStudentInNewClass = STUDENTS.find(s => s.classId === classId);
        setSelectedStudentId(firstStudentInNewClass?.id ?? null);
    };

    const selectedStudent = useMemo(() => {
        return STUDENTS.find(s => s.id === selectedStudentId);
    }, [selectedStudentId]);

    const studentPerformance = useMemo(() => {
        if (!selectedStudentId) return [];
        return PERFORMANCE_DATA.filter(p => p.studentId === selectedStudentId);
    }, [selectedStudentId]);
    
    const studentAssessments = useMemo(() => {
        if (!selectedStudentId) return [];
        return ASSESSMENT_DATA.filter(a => a.studentId === selectedStudentId);
    }, [selectedStudentId]);
    
    const attendanceSummary = useMemo(() => {
        const summary: Record<AttendanceStatus, number> = {
            present: 0,
            informed_absence: 0,
            uninformed_absence: 0,
            left_early: 0,
        };
        if (selectedStudent) {
            selectedStudent.attendance.forEach(record => {
                summary[record.status]++;
            });
        }
        return summary;
    }, [selectedStudent]);

    return (
        <div className="space-y-6 bg-surface p-6 rounded-lg shadow-lg">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 border-b border-border pb-4">
                 <div className="flex flex-col md:flex-row w-full md:w-2/3 gap-4">
                    <div className="w-full md:w-1/2">
                        <label htmlFor="class-select" className="block text-sm font-medium text-text-secondary mb-1">Class</label>
                        <select
                            id="class-select"
                            value={selectedClassId}
                            onChange={(e) => handleClassChange(Number(e.target.value))}
                            className="w-full bg-background border border-border rounded-lg px-4 py-2 text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                        >
                            {CLASSES.map(c => (
                                <option key={c.id} value={c.id}>{c.name}</option>
                            ))}
                        </select>
                    </div>
                     <div className="w-full md:w-1/2">
                        <label htmlFor="student-select" className="block text-sm font-medium text-text-secondary mb-1">Student</label>
                        <select
                            id="student-select"
                            value={selectedStudentId ?? ''}
                            onChange={(e) => setSelectedStudentId(Number(e.target.value))}
                            className="w-full bg-background border border-border rounded-lg px-4 py-2 text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                            disabled={studentsInClass.length === 0}
                        >
                            {studentsInClass.map(s => (
                                <option key={s.id} value={s.id}>{s.name}</option>
                            ))}
                        </select>
                    </div>
                </div>
                 <div className="w-full md:w-auto self-end">
                     <button className="w-full md:w-auto flex items-center justify-center bg-primary text-white font-semibold py-2 px-4 rounded-lg hover:bg-secondary transition-colors">
                        <IconDownload className="w-5 h-5 mr-2" />
                        Export Report
                    </button>
                 </div>
            </div>
            
            {!selectedStudent ? (
                 <div className="text-center py-10 text-text-secondary">
                    <p>No students in this class to display.</p>
                </div>
            ) : (
             <>
                <div className="flex items-center gap-6 p-4 bg-background rounded-lg border border-border">
                    <img src={selectedStudent.avatarUrl} alt={selectedStudent.name} className="w-20 h-20 rounded-full" />
                    <div>
                        <h2 className="text-2xl font-bold text-text-primary">{selectedStudent.name}</h2>
                        <p className="text-text-secondary">{CLASSES.find(c => c.id === selectedStudent.classId)?.name}</p>
                    </div>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                     <div>
                        <h4 className="text-lg font-bold mb-4 text-text-primary">Attendance Summary (last 30 days)</h4>
                        <div className="grid grid-cols-2 gap-4">
                           <div className="bg-background p-3 rounded-md border border-border"><span className="font-semibold text-text-primary">{attendanceSummary.present}</span> Present</div>
                           <div className="bg-background p-3 rounded-md border border-border"><span className="font-semibold text-text-primary">{attendanceSummary.informed_absence}</span> Informed Absence</div>
                           <div className="bg-background p-3 rounded-md border border-border"><span className="font-semibold text-text-primary">{attendanceSummary.uninformed_absence}</span> Uninformed Absence</div>
                           <div className="bg-background p-3 rounded-md border border-border"><span className="font-semibold text-text-primary">{attendanceSummary.left_early}</span> Left Early</div>
                        </div>
                     </div>
                     <div>
                        <h4 className="text-lg font-bold mb-4 text-text-primary">Recent Assessments</h4>
                        <div className="space-y-2">
                            {studentAssessments.slice(0, 3).map(assessment => (
                                 <div key={assessment.id} className="flex justify-between items-center bg-background p-3 rounded-md border border-border">
                                    <div>
                                        <p className="font-medium text-sm text-text-primary">{assessment.contentName}</p>
                                        <p className="text-xs text-text-secondary capitalize">{assessment.type} &middot; {assessment.date}</p>
                                    </div>
                                    <p className="font-bold text-primary">{Math.round(assessment.score / assessment.maxScore * 100)}%</p>
                                 </div>
                            ))}
                             {studentAssessments.length === 0 && <p className="text-sm text-center py-2 text-text-secondary">No assessment data available.</p>}
                        </div>
                     </div>
                </div>

                <div>
                    <h4 className="text-lg font-bold mb-4 text-text-primary">Performance Details</h4>
                    <StudentPerformanceChart data={studentPerformance} chartType="bar" />
                </div>

                 <div>
                    <AiRecommendations student={selectedStudent} performanceData={studentPerformance} />
                </div>
            </>
            )}
        </div>
    );
};

export default StudentReport;