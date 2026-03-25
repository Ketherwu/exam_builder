import { useState } from 'react';
import { useExamStore } from '../../store/examStore';
import { PenLine, AlertCircle } from 'lucide-react';

interface ShortAnswerQuestionProps {
  questionId: string;
  keywords?: string[];
}

export const ShortAnswerQuestion: React.FC<ShortAnswerQuestionProps> = ({
  questionId,
  keywords,
}) => {
  const { answers, setAnswer } = useExamStore();
  const currentAnswer = answers[questionId] || '';
  const [showHint, setShowHint] = useState(false);

  const handleChange = (value: string) => {
    setAnswer(questionId, value);
  };

  const wordCount = currentAnswer.length;
  const minLength = 20;
  const isTooShort = wordCount < minLength && wordCount > 0;

  return (
    <div className="space-y-4">
      <div className="bg-violet-50 border border-violet-200 rounded-lg px-4 py-2.5 text-violet-700 text-sm flex items-center gap-2">
        <PenLine className="w-4 h-4" />
        <span>简答题，请在下方输入框中作答</span>
      </div>

      <div className="space-y-3">
        <textarea
          value={currentAnswer}
          onChange={(e) => handleChange(e.target.value)}
          placeholder="请在此输入您的答案..."
          className="w-full min-h-[200px] p-4 border-2 border-slate-200 rounded-xl focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none text-slate-700 placeholder:text-slate-400 resize-y transition-all"
        />

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-4">
            <span className={`${wordCount > 0 ? 'text-slate-600' : 'text-slate-400'}`}>
              已输入 {wordCount} 字
            </span>
            {isTooShort && (
              <span className="flex items-center gap-1 text-amber-600">
                <AlertCircle className="w-4 h-4" />
                建议至少 {minLength} 字
              </span>
            )}
          </div>
          
          {keywords && keywords.length > 0 && (
            <button
              onClick={() => setShowHint(!showHint)}
              className="text-brand hover:text-brand-700 transition-colors"
            >
              {showHint ? '隐藏提示' : '显示答题要点'}
            </button>
          )}
        </div>

        {showHint && keywords && (
          <div className="bg-brand/5 border border-brand/20 rounded-lg p-4 animate-fade-in">
            <div className="text-sm text-brand font-medium mb-2">答题要点提示：</div>
            <div className="flex flex-wrap gap-2">
              {keywords.map((keyword, index) => (
                <span
                  key={index}
                  className="bg-white px-3 py-1 rounded-full text-sm text-slate-600 border border-slate-200"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
