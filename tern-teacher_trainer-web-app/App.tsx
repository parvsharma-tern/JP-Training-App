import React, { useState } from 'react';
import type { Page } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import StudentList from './components/StudentList';
import StudentDetail from './components/StudentDetail';
import PlaceholderPage from './components/PlaceholderPage';
import AttendanceTracker from './components/AttendanceTracker';
import Reports from './components/Reports';
import ContentManagement from './components/ContentManagement';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [selectedStudentId, setSelectedStudentId] = useState<number | null>(null);
  const [isSidebarOpen, setSidebarOpen] = useState(false);


  const handleSelectStudent = (studentId: number) => {
    setSelectedStudentId(studentId);
  };
  
  const handleBackToStudentList = () => {
    setSelectedStudentId(null);
  }

  const renderContent = () => {
    if (selectedStudentId) {
      return <StudentDetail studentId={selectedStudentId} onBack={handleBackToStudentList} />;
    }
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onSelectStudent={handleSelectStudent} />;
      case 'students':
        return <StudentList onSelectStudent={handleSelectStudent} />;
      case 'content':
        return <ContentManagement />;
      case 'reports':
        return <Reports />;
      case 'attendance':
        return <AttendanceTracker />;
      default:
        return <Dashboard />;
    }
  };

  const getPageTitle = () => {
    if (selectedStudentId !== null) {
        return "Student Profile";
    }
    return currentPage;
  }

  return (
    <div className="flex h-screen bg-background text-text-primary">
      <Sidebar 
        currentPage={currentPage} 
        setCurrentPage={(page) => {
            setSelectedStudentId(null);
            setCurrentPage(page);
        }}
        isOpen={isSidebarOpen}
        setIsOpen={setSidebarOpen}
      />
      <main className="flex-1 p-4 lg:p-6 overflow-y-auto">
        <Header title={getPageTitle()} onMenuClick={() => setSidebarOpen(true)} />
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
