import React from 'react';
import { ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';
import { useExamStore } from '../../store/examStore';
import { Logger } from '../../utils/logger';

import { submitExam } from '../../mock/mockApi';

export const ExamFooter: React.FC = () => {
  const { currentIndex, nextQuestion, prevQuestion, answers } = useExamStore();

  const handleSubmit = async () => {
    Logger.info('User clicked submit exam form', { currentIndex, answeredCount: Object.keys(answers).length });
    
    // 强制调用假函数进行数据提交模拟
    const success = await submitExam(answers);
    if (success) {
      alert('交卷成功！答题数据已交由模拟层处理，详情请导出日志查看。');
    }
  };

  return (
    <footer className="fixed bottom-0 left-0 right-0 h-20 bg-white border-t border-gray-200 z-50 flex items-center justify-between px-8 shadow-[0_-4px_20px_rgba(0,0,0,0.03)] backdrop-blur-md bg-white/90">
      <button 
        onClick={prevQuestion}
        disabled={currentIndex === 0}
        className="flex items-center gap-2 px-6 py-2.5 rounded-xl border border-gray-200 text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-4 focus:ring-brand-100 disabled:opacity-40 disabled:cursor-not-allowed transition-all font-medium"
      >
        <ChevronLeft className="w-5 h-5" />
        上一题
      </button>

      <button 
        onClick={handleSubmit}
        className="flex items-center gap-2 px-10 py-3 rounded-xl bg-gradient-to-r from-rose-500 to-red-500 hover:from-rose-600 hover:to-red-600 text-white focus:outline-none focus:ring-4 focus:ring-red-100 shadow-md shadow-red-500/20 transition-all font-semibold text-lg hover:-translate-y-0.5"
      >
        <CheckCircle className="w-5 h-5" />
        交卷
      </button>

      <button 
        onClick={nextQuestion}
        className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-brand hover:bg-brand-700 text-white focus:outline-none focus:ring-4 focus:ring-brand-200 transition-all font-medium shadow-md shadow-brand/20"
      >
        下一题
        <ChevronRight className="w-5 h-5" />
      </button>
    </footer>
  );
};
