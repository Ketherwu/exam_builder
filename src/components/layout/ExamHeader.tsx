import React, { useEffect, useState } from 'react';
import { Clock, AlertTriangle } from 'lucide-react';
import { Logger } from '../../utils/logger';

interface ExamHeaderProps {
  title?: string;
  initialTimeInSeconds?: number;
  totalQuestions?: number;
  answeredCount?: number;
}

export const ExamHeader: React.FC<ExamHeaderProps> = ({ 
  title = '在线考试系统', 
  initialTimeInSeconds = 3600,
  totalQuestions = 0,
  answeredCount = 0,
}) => {
  const [timeLeft, setTimeLeft] = useState(initialTimeInSeconds);

  useEffect(() => {
    if (timeLeft <= 0) {
      Logger.info('Countdown timer reached zero');
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // 计算剩余时间百分比
  const timePercentage = (timeLeft / initialTimeInSeconds) * 100;
  const isWarning = timePercentage < 20;

  return (
    <header className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-50 shadow-sm">
      <div className="h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <h1 className="text-lg sm:text-xl font-bold text-slate-800 tracking-tight truncate">
            {title}
          </h1>
        </div>
        
        <div className="flex items-center gap-3 sm:gap-4">
          {/* 答题进度 */}
          {totalQuestions > 0 && (
            <div className="hidden sm:flex items-center gap-2 text-sm text-slate-600">
              <span>已答</span>
              <span className="font-semibold text-brand">{answeredCount}</span>
              <span>/</span>
              <span>{totalQuestions}</span>
              <span>题</span>
            </div>
          )}
          
          {/* 倒计时 */}
          <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full font-bold shadow-inner ${
            isWarning 
              ? 'text-rose-500 bg-rose-50 animate-pulse' 
              : 'text-rose-500 bg-rose-50'
          }`}>
            {isWarning ? (
              <AlertTriangle className="w-5 h-5" />
            ) : (
              <Clock className="w-5 h-5" />
            )}
            <span className="tabular-nums tracking-wider">{formatTime(timeLeft)}</span>
          </div>
        </div>
      </div>
      
      {/* 时间进度条 */}
      <div className="h-1 bg-slate-100">
        <div 
          className={`h-full transition-all duration-1000 ${
            isWarning ? 'bg-rose-500' : 'bg-brand'
          }`}
          style={{ width: `${timePercentage}%` }}
        />
      </div>
    </header>
  );
};
