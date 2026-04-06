import React from 'react';
interface CardProps { children: React.ReactNode; }
export const Card: React.FC<CardProps> = ({ children }) => {
  return (
    <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl shadow-lg border border-gray-200 dark:border-gray-700 transition-all hover:shadow-xl">
      {children}
    </div>
  );
};
