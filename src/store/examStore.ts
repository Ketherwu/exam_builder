import { create } from 'zustand';
import { Logger } from '../utils/logger';

interface ExamState {
  currentIndex: number;
  answers: Record<string, any>;
  setAnswer: (questionId: string, data: any) => void;
  nextQuestion: () => void;
  prevQuestion: () => void;
}

// 模块级变量维护防抖计时器
const debounceTimers: Record<string, ReturnType<typeof setTimeout>> = {};

export const useExamStore = create<ExamState>((set) => ({
  currentIndex: 0,
  answers: {},
  setAnswer: (questionId, data) => {
    // 记录调用日志
    Logger.info('Triggered setAnswer', { questionId, data });

    if (debounceTimers[questionId]) {
      clearTimeout(debounceTimers[questionId]);
    }

    // 设置 500ms 防抖
    debounceTimers[questionId] = setTimeout(() => {
      set((state) => ({
        answers: {
          ...state.answers,
          [questionId]: data,
        },
      }));
      Logger.info('Saved answer to examStore (Debounced)', { questionId, data });
    }, 500);
  },
  nextQuestion: () => {
    set((state) => {
      const nextIndex = state.currentIndex + 1;
      Logger.info('nextQuestion: moved to next index', { from: state.currentIndex, to: nextIndex });
      return { currentIndex: nextIndex };
    });
  },
  prevQuestion: () => {
    set((state) => {
      const prevIndex = Math.max(0, state.currentIndex - 1);
      Logger.info('prevQuestion: moved to prev index', { from: state.currentIndex, to: prevIndex });
      return { currentIndex: prevIndex };
    });
  },
}));
