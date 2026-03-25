import { useExamStore } from '../../store/examStore';
import { CheckCircle2 } from 'lucide-react';

interface Option {
  id: string;
  text: string;
}

interface SingleChoiceQuestionProps {
  questionId: string;
  options: Option[];
}

export const SingleChoiceQuestion: React.FC<SingleChoiceQuestionProps> = ({
  questionId,
  options,
}) => {
  const { answers, setAnswer } = useExamStore();
  const selectedAnswer = answers[questionId] || '';

  const handleSelect = (optionId: string) => {
    setAnswer(questionId, optionId);
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-3">
        {options.map((option) => {
          const isSelected = selectedAnswer === option.id;
          return (
            <button
              key={option.id}
              onClick={() => handleSelect(option.id)}
              className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 hover:shadow-md group ${
                isSelected
                  ? 'border-brand bg-brand/5 shadow-sm'
                  : 'border-slate-200 hover:border-brand/50 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm transition-all ${
                    isSelected
                      ? 'bg-brand text-white'
                      : 'bg-slate-100 text-slate-600 group-hover:bg-brand/10 group-hover:text-brand'
                  }`}
                >
                  {option.id}
                </div>
                <div className="flex-1 pt-1">
                  <span className="text-slate-700 leading-relaxed">{option.text}</span>
                </div>
                {isSelected && (
                  <CheckCircle2 className="flex-shrink-0 w-5 h-5 text-brand mt-1.5" />
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
