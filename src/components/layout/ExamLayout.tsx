import React from 'react';
import { ExamHeader } from './ExamHeader';
import { ExamFooter } from './ExamFooter';
import { useExamStore } from '../../store/examStore';
import examData from '../../mock/exam_data.json';

interface ExamLayoutProps {
  children: React.ReactNode;
}

export const ExamLayout: React.FC<ExamLayoutProps> = ({ children }) => {
  const { answers } = useExamStore();
  const totalQuestions = examData.questions.length;
  const answeredCount = Object.keys(answers).length;

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <ExamHeader 
        title={examData.title}
        initialTimeInSeconds={examData.duration}
        totalQuestions={totalQuestions}
        answeredCount={answeredCount}
      />
      
      {/* 中间的空白区域，留给具体的题目注入 */}
      <main className="flex-1 pt-24 pb-28 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full flex flex-col transition-all">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8 lg:p-10 flex-1 relative overflow-hidden backdrop-blur-3xl">
          {children}
        </div>
      </main>

      <ExamFooter totalQuestions={totalQuestions} />
    </div>
  );
};
