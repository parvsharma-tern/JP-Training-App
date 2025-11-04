import React, { useState, useMemo, useCallback } from 'react';
import type { Student, AttendanceStatus } from '../types';
import { STUDENTS, CLASSES, IconChevronLeft, IconChevronRight, IconCheck, IconMail, IconHelpCircle, IconClock, IconMessageCircle } from '../constants';

// --- Date Helper Functions ---
const getStartOfWeek = (date: Date): Date => {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Adjust when day is Sunday
  return new Date(d.setDate(diff));
};

const addDays = (date: Date, days: number): Date => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};

const formatDate = (date: Date): string => {
  return date.toISOString().split('T')[0]; // YYYY-MM-DD format
};

const isSameDay = (d1: Date, d2: Date): boolean => {
  return d1.getFullYear() === d2.getFullYear() &&
         d1.getMonth() === d2.getMonth() &&
         d1.getDate() === d2.getDate();
};
// --- End Date Helpers ---

const STATUS_CONFIG: Record<AttendanceStatus, { label: string; icon: React.ElementType; activeClass: string; }> = {
    present: { label: 'Present', icon: IconCheck, activeClass: 'bg-green-600 text-white' },
    informed_absence: { label: 'Informed', icon: IconMail, activeClass: 'bg-blue-600 text-white' },
    uninformed_absence: { label: 'Uninformed', icon: IconHelpCircle, activeClass: 'bg-yellow-500 text-gray-900' },
    left_early: { label: 'Left Early', icon: IconClock, activeClass: 'bg-purple-600 text-white' },
};

interface StudentAttendanceRowProps {
    student: Student;
    selectedDate: Date;
    onStatusChange: (studentId: number, status: AttendanceStatus) => void;
    onNoteChange: (studentId: number, note: string) => void;
}

const StudentAttendanceRow: React.FC<StudentAttendanceRowProps> = ({ student, selectedDate, onStatusChange, onNoteChange }) => {
    const dateStr = formatDate(selectedDate);
    const attendanceRecord = student.attendance.find(a => a.date === dateStr);
    const currentStatus = attendanceRecord?.status;
    const isAbsence = currentStatus && currentStatus !== 'present';

    return (
        <div className="bg-surface p-4 rounded-lg border border-border">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center w-full md:w-1/4">
                    <img src={student.avatarUrl} alt={student.name} className="w-10 h-10 rounded-full mr-4" />
                    <span className="font-medium text-text-primary">{student.name}</span>
                </div>
                <div className="flex items-center justify-center gap-2 flex-wrap">
                    {Object.entries(STATUS_CONFIG).map(([status, config]) => (
                        <button
                            key={status}
                            onClick={() => onStatusChange(student.id, status as AttendanceStatus)}
                            title={config.label}
                            className={`flex flex-col items-center justify-center p-2 rounded-lg transition-all w-20 h-20 text-xs
                            ${currentStatus === status
                                ? config.activeClass + ' shadow-lg scale-105'
                                : 'bg-background hover:bg-background/50 text-text-secondary hover:text-text-primary'
                            }`}
                        >
                            <config.icon className="w-8 h-8 mb-1" />
                            <span>{config.label}</span>
                        </button>
                    ))}
                </div>
            </div>
            {isAbsence && (
                <div className="mt-4 flex items-center gap-2 pl-14 md:pl-0">
                    <IconMessageCircle className="w-5 h-5 text-text-secondary flex-shrink-0" />
                    <input
                        type="text"
                        placeholder="Reason for absence..."
                        value={attendanceRecord?.notes || ''}
                        onChange={(e) => onNoteChange(student.id, e.target.value)}
                        className="w-full bg-background border border-border rounded-md px-3 py-1.5 text-sm text-text-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                </div>
            )}
        </div>
    );
};


const AttendanceTracker: React.FC = () => {
    const [studentsData, setStudentsData] = useState<Student[]>(() => JSON.parse(JSON.stringify(STUDENTS)));
    const [selectedClassId, setSelectedClassId] = useState<number>(CLASSES[0]?.id || 0);
    const [selectedDate, setSelectedDate] = useState(new Date());

    const startOfWeek = getStartOfWeek(selectedDate);
    const weekDates = Array.from({ length: 5 }, (_, i) => addDays(startOfWeek, i));

    const handleDateChange = (date: Date) => {
        setSelectedDate(date);
    };

    const changeWeek = (direction: 'prev' | 'next') => {
        const amount = direction === 'prev' ? -7 : 7;
        setSelectedDate(prevDate => addDays(prevDate, amount));
    };

    const filteredStudents = useMemo(() => {
        return studentsData.filter(student => student.classId === selectedClassId);
    }, [selectedClassId, studentsData]);
    
    const handleAttendanceChange = useCallback((studentId: number, status: AttendanceStatus) => {
        setStudentsData(prev => {
            const newStudents = JSON.parse(JSON.stringify(prev));
            const student = newStudents.find((s: Student) => s.id === studentId);
            if (!student) return prev;

            const dateStr = formatDate(selectedDate);
            let attendance = student.attendance.find((a: any) => a.date === dateStr);

            if (attendance) {
                if(attendance.status === status) { // Deselect if clicking the same status
                     student.attendance = student.attendance.filter((a: any) => a.date !== dateStr);
                } else {
                     attendance.status = status;
                     if(status === 'present') delete attendance.notes;
                }
            } else {
                student.attendance.push({ date: dateStr, status });
            }
            return newStudents;
        });
    }, [selectedDate]);
    
    const handleNoteChange = useCallback((studentId: number, note: string) => {
         setStudentsData(prev => {
            const newStudents = JSON.parse(JSON.stringify(prev));
            const student = newStudents.find((s: Student) => s.id === studentId);
            if (!student) return prev;

            const dateStr = formatDate(selectedDate);
            const attendance = student.attendance.find((a: any) => a.date === dateStr);
             
            if (attendance) {
                attendance.notes = note;
            }
            return newStudents;
        });
    }, [selectedDate]);


    return (
        <div className="space-y-6">
            <div className="bg-surface p-4 rounded-lg shadow-lg flex flex-col md:flex-row justify-between items-center gap-4">
                 <select
                    value={selectedClassId}
                    onChange={(e) => setSelectedClassId(Number(e.target.value))}
                    className="w-full md:w-auto bg-background border border-border rounded-lg px-4 py-2 text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                >
                    {CLASSES.map(c => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                </select>

                <div className="flex items-center justify-center gap-2">
                    <button onClick={() => changeWeek('prev')} className="p-2 rounded-md hover:bg-background"><IconChevronLeft /></button>
                    <span className="font-semibold text-text-primary w-48 text-center">{startOfWeek.toLocaleDateString('en-US', { month: 'long', year: 'numeric'})}</span>
                    <button onClick={() => changeWeek('next')} className="p-2 rounded-md hover:bg-background"><IconChevronRight /></button>
                </div>
            </div>

            <div className="grid grid-cols-5 gap-2 text-center text-sm">
                {weekDates.map(date => (
                    <button
                        key={date.toString()}
                        onClick={() => handleDateChange(date)}
                        className={`p-3 rounded-lg transition ${
                            isSameDay(date, selectedDate)
                                ? 'bg-primary text-white font-bold'
                                : 'bg-surface hover:bg-surface/80'
                        }`}
                    >
                        <p className="font-semibold">{date.toLocaleDateString('en-US', { weekday: 'short' })}</p>
                        <p className="text-2xl">{date.getDate()}</p>
                    </button>
                ))}
            </div>

            <div className="space-y-4">
                <h3 className="text-xl font-bold text-text-primary">
                    Attendance for {selectedDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </h3>
                {filteredStudents.length > 0 ? (
                    filteredStudents.map(student => (
                        <StudentAttendanceRow 
                            key={student.id} 
                            student={student} 
                            selectedDate={selectedDate} 
                            onStatusChange={handleAttendanceChange}
                            onNoteChange={handleNoteChange}
                        />
                    ))
                ) : (
                    <div className="text-center py-10 bg-surface rounded-lg text-text-secondary">
                        <p>No students in this class.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AttendanceTracker;