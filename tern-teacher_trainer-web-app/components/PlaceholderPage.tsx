
import React from 'react';

interface PlaceholderPageProps {
  title: string;
}

const PlaceholderPage: React.FC<PlaceholderPageProps> = ({ title }) => {
  return (
    <div className="bg-surface p-10 rounded-lg shadow-lg flex flex-col items-center justify-center h-96">
      <h2 className="text-3xl font-bold text-text-primary capitalize mb-4">{title}</h2>
      <p className="text-text-secondary">This feature is currently under construction.</p>
      <div className="mt-8 text-6xl text-primary/30">
        🚧
      </div>
    </div>
  );
};

export default PlaceholderPage;
