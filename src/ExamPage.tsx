import React, { useEffect } from 'react';
import { ExamLayout } from './components/layout/ExamLayout';
import { useExamStore } from './store/examStore';
import examData from './mock/exam_data.json';
import { Logger } from './utils/logger';

// 动态题型组件注册映射预留位
// const QuestionComponents: Record<string, React.FC<any>> = {
//   'single_choice': SingleChoiceQuestion,
//   'audio': AudioQuestion,
//   // ...后续将由具体的题型补充
// }

export const ExamPage: React.FC = () => {
  const { currentIndex } = useExamStore();
  
  const questions = examData.questions || [];
  const currentQuestion = questions[currentIndex];

  useEffect(() => {
    Logger.info('ExamPage 渲染', { examId: examData.examId, total: questions.length });
  }, []);

  if (!currentQuestion) {
    Logger.error('题目越界或数据异常', { currentIndex });
    return (
      <ExamLayout>
        <div className="flex flex-col items-center justify-center h-full min-h-[40vh] text-slate-500">
          <p className="text-lg">没有找到该题或试题已结束</p>
        </div>
      </ExamLayout>
    );
  }

  // 极简骨架拦截及渲染
  const renderQuestion = (question: any) => {
    // 渲染时记录当前进入哪一题的日志
    Logger.info('展示题干内容', { questionId: question.id, type: question.type });

    return (
      <div className="animate-fade-in transition-all duration-300">
        <h2 className="text-xl sm:text-2xl font-semibold text-slate-800 mb-8 leading-relaxed">
          <span className="text-brand mr-3 select-none">{currentIndex + 1}.</span> 
          {question.content}
        </h2>
        
        {/* =========================================================
            【插槽区】后续根据 exam_data 里的 type，塞入特定交互模块
            ========================================================= */}
        <div className="p-10 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50 text-slate-500 flex flex-col items-center justify-center min-h-[300px]">
          <span className="text-4xl mb-4">🧩</span>
          <p className="mb-2 font-medium">当前题型: <code className="bg-slate-200 px-2 py-1 rounded text-slate-700">{question.type}</code></p>
          <p className="text-sm">尚未挂载真实交互组件，等待后续生成的 `&#60;QuestionComponent /&#62;` 接入...</p>
        </div>
      </div>
    );
  };

  return (
    <ExamLayout>
      {renderQuestion(currentQuestion)}
    </ExamLayout>
  );
};
