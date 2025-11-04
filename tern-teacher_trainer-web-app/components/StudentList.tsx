
import React, { useState } from 'react';
import type { Student } from '../types';
import { STUDENTS, CLASSES, IconChevronRight } from '../constants';

interface StudentListProps {
  onSelectStudent: (studentId: number) => void;
}

const StudentList: React.FC<StudentListProps> = ({ onSelectStudent }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClass, setSelectedClass] = useState<number | 'all'>('all');

  const filteredStudents = STUDENTS.filter(student => {
    const nameMatch = student.name.toLowerCase().includes(searchTerm.toLowerCase());
    const classMatch = selectedClass === 'all' || student.classId === selectedClass;
    return nameMatch && classMatch;
  });

  return (
    <div className="bg-surface p-6 rounded-lg shadow-lg">
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <input
          type="text"
          placeholder="Search students..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full md:w-1/3 bg-background border border-border rounded-lg px-4 py-2 text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <select
          value={selectedClass}
          onChange={(e) => setSelectedClass(e.target.value === 'all' ? 'all' : Number(e.target.value))}
          className="w-full md:w-1/3 bg-background border border-border rounded-lg px-4 py-2 text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="all">All Classes</option>
          {CLASSES.map(c => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="border-b border-border text-text-secondary uppercase text-sm">
            <tr>
              <th className="p-4">Name</th>
              <th className="p-4 hidden md:table-cell">Class</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map(student => (
              <tr key={student.id} className="border-b border-border hover:bg-background/50">
                <td className="p-4">
                  <div className="flex items-center">
                    <img src={student.avatarUrl} alt={student.name} className="w-10 h-10 rounded-full mr-4" />
                    <span className="font-medium text-text-primary">{student.name}</span>
                  </div>
                </td>
                <td className="p-4 text-text-secondary hidden md:table-cell">
                  {CLASSES.find(c => c.id === student.classId)?.name || 'N/A'}
                </td>
                <td className="p-4 text-right">
                  <button onClick={() => onSelectStudent(student.id)} className="text-primary hover:text-blue-400 font-semibold flex items-center justify-end w-full">
                    View Profile
                    <IconChevronRight className="w-4 h-4 ml-1" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
        {filteredStudents.length === 0 && (
            <div className="text-center py-10 text-text-secondary">
                <p>No students found matching your criteria.</p>
            </div>
        )}
    </div>
  );
};

export default StudentList;
