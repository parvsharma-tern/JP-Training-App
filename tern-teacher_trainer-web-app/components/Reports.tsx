
import React, { useState } from 'react';
import ClassReport from './ClassReport';
import StudentReport from './StudentReport';

type ReportType = 'class' | 'student';

const Reports: React.FC = () => {
    const [activeReport, setActiveReport] = useState<ReportType>('class');

    const renderReport = () => {
        switch (activeReport) {
            case 'class':
                return <ClassReport />;
            case 'student':
                return <StudentReport />;
            default:
                return <ClassReport />;
        }
    };

    return (
        <div className="space-y-6">
            <div className="bg-surface p-4 rounded-lg shadow-md">
                <div className="flex border-b border-border">
                    <button
                        onClick={() => setActiveReport('class')}
                        className={`px-4 py-2 text-sm font-medium transition-colors ${
                            activeReport === 'class'
                                ? 'border-b-2 border-primary text-primary'
                                : 'text-text-secondary hover:text-text-primary'
                        }`}
                    >
                        Class Reports
                    </button>
                    <button
                        onClick={() => setActiveReport('student')}
                        className={`px-4 py-2 text-sm font-medium transition-colors ${
                            activeReport === 'student'
                                ? 'border-b-2 border-primary text-primary'
                                : 'text-text-secondary hover:text-text-primary'
                        }`}
                    >
                        Student Reports
                    </button>
                </div>
            </div>
            <div>{renderReport()}</div>
        </div>
    );
};

export default Reports;
