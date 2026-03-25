import { useExamStore } from '../../store/examStore';
import { CheckCircle, XCircle } from 'lucide-react';

interface TrueFalseQuestionProps {
  questionId: string;
}

export const TrueFalseQuestion: React.FC<TrueFalseQuestionProps> = ({
  questionId,
}) => {
  const { answers, setAnswer } = useExamStore();
  const selectedAnswer = answers[questionId];

  const handleSelect = (value: boolean) => {
    setAnswer(questionId, value);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={() => handleSelect(true)}
          className={`p-6 rounded-xl border-2 transition-all duration-200 hover:shadow-lg group ${
            selectedAnswer === true
              ? 'border-emerald-500 bg-emerald-50 shadow-md'
              : 'border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/50'
          }`}
        >
          <div className="flex flex-col items-center gap-3">
            <div
              className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${
                selectedAnswer === true
                  ? 'bg-emerald-500 text-white'
                  : 'bg-slate-100 text-slate-400 group-hover:bg-emerald-100 group-hover:text-emerald-500'
              }`}
            >
              <CheckCircle className="w-8 h-8" />
            </div>
            <span
              className={`font-semibold text-lg ${
                selectedAnswer === true ? 'text-emerald-600' : 'text-slate-600'
              }`}
            >
              正确
            </span>
          </div>
        </button>

        <button
          onClick={() => handleSelect(false)}
          className={`p-6 rounded-xl border-2 transition-all duration-200 hover:shadow-lg group ${
            selectedAnswer === false
              ? 'border-rose-500 bg-rose-50 shadow-md'
              : 'border-slate-200 hover:border-rose-300 hover:bg-rose-50/50'
          }`}
        >
          <div className="flex flex-col items-center gap-3">
            <div
              className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${
                selectedAnswer === false
                  ? 'bg-rose-500 text-white'
                  : 'bg-slate-100 text-slate-400 group-hover:bg-rose-100 group-hover:text-rose-500'
              }`}
            >
              <XCircle className="w-8 h-8" />
            </div>
            <span
              className={`font-semibold text-lg ${
                selectedAnswer === false ? 'text-rose-600' : 'text-slate-600'
              }`}
            >
              错误
            </span>
          </div>
        </button>
      </div>
    </div>
  );
};
