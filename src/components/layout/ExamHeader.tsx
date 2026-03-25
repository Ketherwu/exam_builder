import React, { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';
import { Logger } from '../../utils/logger';

interface ExamHeaderProps {
  title?: string;
  initialTimeInSeconds?: number;
}

export const ExamHeader: React.FC<ExamHeaderProps> = ({ 
  title = '在线考试系统', 
  initialTimeInSeconds = 3600 // 默认 1 小时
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

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-200 z-50 flex items-center justify-between px-6 shadow-sm">
      <div className="flex items-center gap-3">
        <h1 className="text-xl font-bold text-slate-800 tracking-tight">{title}</h1>
      </div>
      <div className="flex items-center gap-2 text-rose-500 bg-rose-50 px-4 py-1.5 rounded-full font-bold shadow-inner">
        <Clock className="w-5 h-5" />
        <span className="tabular-nums tracking-wider">{formatTime(timeLeft)}</span>
      </div>
    </header>
  );
};
