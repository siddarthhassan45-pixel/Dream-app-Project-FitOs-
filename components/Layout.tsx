import React from 'react';

export const Layout: React.FC<{ children: React.ReactNode, className?: string }> = ({ children, className = '' }) => {
  return (
    <div className="min-h-screen bg-background-dark flex justify-center font-display text-white">
      <div className={`w-full max-w-md bg-background-dark flex flex-col h-screen overflow-hidden relative shadow-2xl ${className}`}>
        {children}
      </div>
    </div>
  );
};