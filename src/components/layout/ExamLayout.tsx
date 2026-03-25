import React from 'react';
import { ExamHeader } from './ExamHeader';
import { ExamFooter } from './ExamFooter';

interface ExamLayoutProps {
  children: React.ReactNode;
}

export const ExamLayout: React.FC<ExamLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <ExamHeader />
      
      {/* 中间的空白区域，留给具体的题目注入 */}
      <main className="flex-1 pt-24 pb-28 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full flex flex-col transition-all">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 sm:p-10 flex-1 relative overflow-hidden backdrop-blur-3xl">
          {children}
        </div>
      </main>

      <ExamFooter />
    </div>
  );
};
