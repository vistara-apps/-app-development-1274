import React from 'react';

const AppFrame = ({ children, collapsed = false }) => {
  return (
    <div className={`w-full max-w-2xl mx-auto px-5 ${collapsed ? 'max-w-xl' : ''}`}>
      <div className="min-h-screen bg-surface rounded-none md:rounded-lg md:my-4 md:shadow-overlay border-0 md:border border-slate-700 overflow-hidden flex flex-col">
        {children}
      </div>
    </div>
  );
};

export default AppFrame;