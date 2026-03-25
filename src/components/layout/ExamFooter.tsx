import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Send, AlertTriangle } from 'lucide-react';
import { useExamStore } from '../../store/examStore';
import { Logger } from '../../utils/logger';
import { submitExam } from '../../mock/mockApi';

interface ExamFooterProps {
  totalQuestions?: number;
}

export const ExamFooter: React.FC<ExamFooterProps> = ({ totalQuestions = 0 }) => {
  const { currentIndex, nextQuestion, prevQuestion, answers } = useExamStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const isLastQuestion = currentIndex >= totalQuestions - 1;
  const unansweredCount = totalQuestions - answeredCount;

  const handleSubmit = async () => {
    if (!showConfirm) {
      setShowConfirm(true);
      return;
    }

    setIsSubmitting(true);
    Logger.info('User clicked submit exam form', { currentIndex, answeredCount });
    
    try {
      const success = await submitExam(answers);
      if (success) {
        alert('交卷成功！答题数据已提交。');
        setShowConfirm(false);
      }
    } catch (error) {
      alert('提交失败，请重试。');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    setShowConfirm(false);
  };

  return (
    <footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 shadow-[0_-4px_20px_rgba(0,0,0,0.03)]">
      <div className="h-20 flex items-center justify-between px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* 上一题按钮 */}
        <button 
          onClick={prevQuestion}
          disabled={currentIndex === 0}
          className="flex items-center gap-2 px-4 sm:px-6 py-2.5 rounded-xl border border-gray-200 text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-4 focus:ring-brand-100 disabled:opacity-40 disabled:cursor-not-allowed transition-all font-medium"
        >
          <ChevronLeft className="w-5 h-5" />
          <span className="hidden sm:inline">上一题</span>
        </button>

        {/* 中间区域 - 显示确认交卷对话框或答题状态 */}
        <div className="flex-1 flex justify-center items-center px-4">
          {showConfirm ? (
            <div className="flex items-center gap-3 animate-fade-in">
              {unansweredCount > 0 && (
                <div className="flex items-center gap-2 text-amber-600 text-sm">
                  <AlertTriangle className="w-4 h-4" />
                  <span>还有 {unansweredCount} 题未答</span>
                </div>
              )}
              <button
                onClick={handleCancel}
                className="px-4 py-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-all text-sm"
              >
                继续答题
              </button>
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="flex items-center gap-2 px-6 py-2 rounded-lg bg-rose-500 hover:bg-rose-600 text-white transition-all text-sm font-medium disabled:opacity-50"
              >
                {isSubmitting ? '提交中...' : '确认交卷'}
              </button>
            </div>
          ) : (
            <div className="text-sm text-slate-500">
              {answeredCount > 0 ? (
                <span>已答 <strong className="text-emerald-600">{answeredCount}</strong> / {totalQuestions} 题</span>
              ) : (
                <span>共 {totalQuestions} 题</span>
              )}
            </div>
          )}
        </div>

        {/* 下一题/交卷按钮 */}
        {isLastQuestion ? (
          <button 
            onClick={handleSubmit}
            className="flex items-center gap-2 px-6 sm:px-10 py-3 rounded-xl bg-gradient-to-r from-rose-500 to-red-500 hover:from-rose-600 hover:to-red-600 text-white focus:outline-none focus:ring-4 focus:ring-red-100 shadow-md shadow-red-500/20 transition-all font-semibold text-base hover:-translate-y-0.5"
          >
            <Send className="w-5 h-5" />
            <span className="hidden sm:inline">交卷</span>
          </button>
        ) : (
          <button 
            onClick={nextQuestion}
            className="flex items-center gap-2 px-4 sm:px-6 py-2.5 rounded-xl bg-brand hover:bg-brand-700 text-white focus:outline-none focus:ring-4 focus:ring-brand-200 transition-all font-medium shadow-md shadow-brand/20"
          >
            <span className="hidden sm:inline">下一题</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>
    </footer>
  );
};
