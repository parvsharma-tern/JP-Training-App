import React from 'react';
import type { Page } from '../types';
import { IconDashboard, IconUsers, IconContent, IconReports, IconAttendance, TernLogo } from '../constants';

interface SidebarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const NavItem: React.FC<{
  page: Page;
  label: string;
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  icon: React.ElementType;
}> = ({ page, label, currentPage, setCurrentPage, icon: Icon }) => {
  const isActive = currentPage === page;
  return (
    <button
      onClick={() => setCurrentPage(page)}
      className={`flex items-center w-full px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
        isActive
          ? 'bg-primary text-white'
          : 'text-text-secondary hover:bg-gray-100 hover:text-text-primary'
      }`}
    >
      <Icon className="w-5 h-5 mr-3" />
      <span>{label}</span>
    </button>
  );
};

const Sidebar: React.FC<SidebarProps> = ({ currentPage, setCurrentPage, isOpen, setIsOpen }) => {
  const navItems: { page: Page; label: string; icon: React.ElementType }[] = [
    { page: 'dashboard', label: 'Dashboard', icon: IconDashboard },
    { page: 'students', label: 'Students', icon: IconUsers },
    { page: 'attendance', label: 'Attendance', icon: IconAttendance },
    { page: 'content', label: 'Content', icon: IconContent },
    { page: 'reports', label: 'Reports', icon: IconReports },
  ];

  return (
    <>
        {/* Overlay for mobile */}
        <div 
            className={`fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
            onClick={() => setIsOpen(false)}
        ></div>
        
        <aside className={`fixed top-0 left-0 h-full bg-surface w-64 p-4 z-40 transform transition-transform lg:relative lg:translate-x-0 lg:border-r lg:border-border ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center mb-8 px-2 h-8">
             <TernLogo className="h-full w-auto" />
        </div>
        <nav className="space-y-2">
            {navItems.map(item => (
            <NavItem
                key={item.page}
                page={item.page}
                label={item.label}
                currentPage={currentPage}
                setCurrentPage={(page) => {
                    setCurrentPage(page);
                    setIsOpen(false); // Close sidebar on mobile after navigation
                }}
                icon={item.icon}
            />
            ))}
        </nav>
        </aside>
    </>
  );
};

export default Sidebar;