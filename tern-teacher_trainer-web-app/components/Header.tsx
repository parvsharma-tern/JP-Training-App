
import React from 'react';
import { IconMenu } from '../constants';

interface HeaderProps {
  title: string;
  onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ title, onMenuClick }) => {
  return (
    <header className="flex items-center justify-between p-4 bg-surface rounded-lg shadow-md mb-6">
      <div className="flex items-center">
        <button className="lg:hidden text-text-secondary mr-4" onClick={onMenuClick}>
            <IconMenu className="w-6 h-6" />
        </button>
        <h2 className="text-2xl font-bold text-text-primary capitalize">{title}</h2>
      </div>
      <div className="flex items-center space-x-4">
        <div className="relative">
          <img
            src="https://picsum.photos/seed/teacher/40/40"
            alt="Trainer"
            className="w-10 h-10 rounded-full cursor-pointer"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
