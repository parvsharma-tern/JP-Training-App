import React, { useState } from 'react';
import type { Student, Recommendation, AssignmentPayload } from '../types';
import { IconX } from '../constants';

interface AssignContentModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAssign: (payload: AssignmentPayload) => void;
    student: Student;
    recommendation: Recommendation;
}

const AssignContentModal: React.FC<AssignContentModalProps> = ({ isOpen, onClose, onAssign, student, recommendation }) => {
    const [contentType, setContentType] = useState<'practice' | 'test' | 'reading' | 'homework'>('practice');
    const [dueDate, setDueDate] = useState('');
    const [notes, setNotes] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onAssign({ contentType, dueDate, notes });
    };

    if (!isOpen) return null;

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4"
            onClick={onClose}
        >
            <div 
                className="bg-surface rounded-lg shadow-2xl w-full max-w-md p-6 relative animate-fade-in-up"
                onClick={(e) => e.stopPropagation()} // Prevent closing modal when clicking inside
            >
                <button 
                    onClick={onClose} 
                    className="absolute top-4 right-4 text-text-secondary hover:text-text-primary transition-colors"
                    aria-label="Close modal"
                >
                    <IconX className="w-6 h-6" />
                </button>

                <h2 className="text-2xl font-bold text-text-primary mb-2">Assign Content</h2>
                <p className="text-sm text-text-secondary mb-1">To: <span className="font-semibold text-primary">{student.name}</span></p>
                <p className="text-sm text-text-secondary mb-6">
                    Suggestion: <span className="font-semibold text-primary italic">"{recommendation.suggestion}"</span>
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="contentType" className="block text-sm font-medium text-text-primary mb-1">Content Type</label>
                        <select
                            id="contentType"
                            value={contentType}
                            onChange={(e) => setContentType(e.target.value as any)}
                            className="w-full bg-background border border-border rounded-lg px-3 py-2 text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                        >
                            <option value="practice">Practice Questions</option>
                            <option value="test">Test</option>
                            <option value="reading">Reading Material</option>
                            <option value="homework">Homework</option>
                        </select>
                    </div>

                    <div>
                        <label htmlFor="dueDate" className="block text-sm font-medium text-text-primary mb-1">Due Date (Optional)</label>
                        <input
                            type="date"
                            id="dueDate"
                            value={dueDate}
                            onChange={(e) => setDueDate(e.target.value)}
                            className="w-full bg-background border border-border rounded-lg px-3 py-2 text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                    </div>

                    <div>
                        <label htmlFor="notes" className="block text-sm font-medium text-text-primary mb-1">Notes for Student (Optional)</label>
                        <textarea
                            id="notes"
                            rows={3}
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder={`e.g., "Please complete this by Friday's class."`}
                            className="w-full bg-background border border-border rounded-lg px-3 py-2 text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                        ></textarea>
                    </div>

                    <div className="flex justify-end gap-3 pt-4">
                        <button 
                            type="button" 
                            onClick={onClose}
                            className="px-4 py-2 text-sm font-semibold text-text-secondary bg-background rounded-lg hover:bg-border transition-colors"
                        >
                            Cancel
                        </button>
                        <button 
                            type="submit"
                            className="px-4 py-2 text-sm font-semibold text-white bg-primary rounded-lg hover:bg-secondary transition-colors"
                        >
                            Assign
                        </button>
                    </div>
                </form>
            </div>
            <style>{`
                @keyframes fade-in-up {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in-up {
                    animation: fade-in-up 0.3s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

export default AssignContentModal;
