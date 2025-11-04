
import React from 'react';
import type { Student } from '../types';
import { STUDENTS, PERFORMANCE_DATA, CLASSES, IconChevronLeft } from '../constants';
import StudentPerformanceChart from './StudentPerformanceChart';
import AiRecommendations from './AiRecommendations';

interface StudentDetailProps {
  studentId: number;
  onBack: () => void;
}

const StudentDetail: React.FC<StudentDetailProps> = ({ studentId, onBack }) => {
  const student = STUDENTS.find(s => s.id === studentId);
  const studentPerformance = PERFORMANCE_DATA.filter(p => p.studentId === studentId);
  const studentClass = CLASSES.find(c => c.id === student?.classId);

  if (!student) {
    return <div>Student not found.</div>;
  }
  
  const overallScore = studentPerformance.length > 0
    ? Math.round(studentPerformance.reduce((sum, item) => sum + item.score, 0) / studentPerformance.length)
    : 0;

  return (
    <div className="space-y-6">
       <button onClick={onBack} className="flex items-center text-primary hover:text-blue-400 font-semibold mb-2">
         <IconChevronLeft className="w-5 h-5 mr-1" />
         Back to Student List
       </button>
      
      <div className="bg-surface p-6 rounded-lg shadow-lg flex flex-col md:flex-row items-center gap-6">
        <img src={student.avatarUrl} alt={student.name} className="w-24 h-24 rounded-full border-4 border-primary" />
        <div className="text-center md:text-left">
          <h2 className="text-3xl font-bold text-text-primary">{student.name}</h2>
          <p className="text-text-secondary">{studentClass?.name}</p>
        </div>
        <div className="md:ml-auto text-center md:text-right">
          <p className="text-sm text-text-secondary">Overall Average</p>
          <p className="text-4xl font-bold text-primary">{overallScore}%</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-surface p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-bold mb-4 text-text-primary">Performance Overview</h3>
          <StudentPerformanceChart data={studentPerformance} chartType="bar" />
        </div>
        <AiRecommendations student={student} performanceData={studentPerformance} />
      </div>

    </div>
  );
};

export default StudentDetail;
