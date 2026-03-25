import React, { useEffect } from 'react';
import { ExamLayout } from './components/layout/ExamLayout';
import { useExamStore } from './store/examStore';
import examData from './mock/exam_data.json';
import { Logger } from './utils/logger';

// 题型组件导入
import { SingleChoiceQuestion } from './components/questions/SingleChoiceQuestion';
import { MultipleChoiceQuestion } from './components/questions/MultipleChoiceQuestion';
import { TrueFalseQuestion } from './components/questions/TrueFalseQuestion';
import { FillBlankQuestion } from './components/questions/FillBlankQuestion';
import { ShortAnswerQuestion } from './components/questions/ShortAnswerQuestion';

// 题型组件注册映射
const QuestionComponents: Record<string, React.FC<any>> = {
  'single_choice': SingleChoiceQuestion,
  'multiple_choice': MultipleChoiceQuestion,
  'true_false': TrueFalseQuestion,
  'fill_blank': FillBlankQuestion,
  'short_answer': ShortAnswerQuestion,
};

// 题型中文名称映射
const QuestionTypeNames: Record<string, string> = {
  'single_choice': '单选题',
  'multiple_choice': '多选题',
  'true_false': '判断题',
  'fill_blank': '填空题',
  'short_answer': '简答题',
};

export const ExamPage: React.FC = () => {
  const { currentIndex, answers } = useExamStore();
  
  const questions = examData.questions || [];
  const currentQuestion = questions[currentIndex];
  const totalQuestions = questions.length;

  useEffect(() => {
    Logger.info('ExamPage 渲染', { examId: examData.examId, total: questions.length });
  }, []);

  // 计算答题进度
  const answeredCount = Object.keys(answers).length;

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

  // 渲染具体题型组件
  const renderQuestion = (question: typeof currentQuestion) => {
    const QuestionComponent = QuestionComponents[question.type];

    Logger.info('展示题干内容', { questionId: question.id, type: question.type });

    if (!QuestionComponent) {
      return (
        <div className="p-10 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50 text-slate-500 flex flex-col items-center justify-center min-h-[300px]">
          <span className="text-4xl mb-4">🧩</span>
          <p className="mb-2 font-medium">未知题型: <code className="bg-slate-200 px-2 py-1 rounded text-slate-700">{question.type}</code></p>
          <p className="text-sm">请检查题库数据格式</p>
        </div>
      );
    }

    return (
      <QuestionComponent
        questionId={question.id}
        content={question.content}
        options={question.options}
        blanks={question.blanks}
        keywords={question.keywords}
        referenceAnswer={question.referenceAnswer}
      />
    );
  };

  return (
    <ExamLayout>
      {/* 题目进度指示器 */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="bg-brand text-white text-sm px-3 py-1 rounded-full font-medium">
            {QuestionTypeNames[currentQuestion.type]}
          </span>
        </div>
        <div className="text-sm text-slate-500">
          第 <span className="font-semibold text-slate-700">{currentIndex + 1}</span> / {totalQuestions} 题
          {answeredCount > 0 && (
            <span className="ml-3 text-emerald-600">
              已答 {answeredCount} 题
            </span>
          )}
        </div>
      </div>

      {/* 题目内容 */}
      <div className="animate-fade-in transition-all duration-300">
        <h2 className="text-xl sm:text-2xl font-semibold text-slate-800 mb-8 leading-relaxed">
          <span className="text-brand mr-3 select-none">{currentIndex + 1}.</span> 
          {currentQuestion.content}
        </h2>
        
        {/* 题型交互组件 */}
        {renderQuestion(currentQuestion)}
      </div>
    </ExamLayout>
  );
};
