import { useExamStore } from '../../store/examStore';
import { HelpCircle } from 'lucide-react';

interface Blank {
  id: number;
  answer: string;
  acceptableAnswers?: string[];
}

interface FillBlankQuestionProps {
  questionId: string;
  content: string;
  blanks: Blank[];
}

export const FillBlankQuestion: React.FC<FillBlankQuestionProps> = ({
  questionId,
  content,
  blanks,
}) => {
  const { answers, setAnswer } = useExamStore();
  const currentAnswers: Record<number, string> = answers[questionId] || {};

  const handleChange = (blankId: number, value: string) => {
    const newAnswers = { ...currentAnswers, [blankId]: value };
    setAnswer(questionId, newAnswers);
  };

  // 解析题目内容，将 ____ 替换为输入框
  const renderContent = () => {
    const parts = content.split('____');
    const elements: React.ReactNode[] = [];

    parts.forEach((part, index) => {
      elements.push(
        <span key={`text-${index}`} className="text-slate-700">
          {part}
        </span>
      );

      if (index < blanks.length) {
        const blank = blanks[index];
        const value = currentAnswers[blank.id] || '';
        elements.push(
          <span key={`blank-${blank.id}`} className="inline-flex items-center mx-1">
            <input
              type="text"
              value={value}
              onChange={(e) => handleChange(blank.id, e.target.value)}
              placeholder={`填空${blank.id}`}
              className="w-32 sm:w-40 px-3 py-1.5 border-2 border-brand/30 rounded-lg focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none text-center font-medium text-slate-700 placeholder:text-slate-400 transition-all"
            />
          </span>
        );
      }
    });

    return elements;
  };

  return (
    <div className="space-y-4">
      <div className="bg-sky-50 border border-sky-200 rounded-lg px-4 py-2.5 text-sky-700 text-sm flex items-center gap-2">
        <HelpCircle className="w-4 h-4" />
        <span>请在空白处填写答案，共 {blanks.length} 个空</span>
      </div>

      <div className="p-6 bg-slate-50 rounded-xl border border-slate-200">
        <div className="text-lg leading-relaxed flex flex-wrap items-center gap-1">
          {renderContent()}
        </div>
      </div>

      {blanks.length > 1 && (
        <div className="text-sm text-slate-500 mt-2">
          已填写 {Object.keys(currentAnswers).filter(k => currentAnswers[Number(k)]?.trim()).length} / {blanks.length} 个空
        </div>
      )}
    </div>
  );
};
