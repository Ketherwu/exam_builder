import { useExamStore } from '../../store/examStore';
import { CheckSquare, Square } from 'lucide-react';

interface Option {
  id: string;
  text: string;
}

interface MultipleChoiceQuestionProps {
  questionId: string;
  options: Option[];
}

export const MultipleChoiceQuestion: React.FC<MultipleChoiceQuestionProps> = ({
  questionId,
  options,
}) => {
  const { answers, setAnswer } = useExamStore();
  const selectedAnswers: string[] = answers[questionId] || [];

  const handleToggle = (optionId: string) => {
    const newAnswers = selectedAnswers.includes(optionId)
      ? selectedAnswers.filter((id) => id !== optionId)
      : [...selectedAnswers, optionId];
    setAnswer(questionId, newAnswers);
  };

  return (
    <div className="space-y-4">
      <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-2.5 text-amber-700 text-sm flex items-center gap-2">
        <CheckSquare className="w-4 h-4" />
        <span>这是多选题，请选择所有正确的选项</span>
      </div>
      
      <div className="grid gap-3">
        {options.map((option) => {
          const isSelected = selectedAnswers.includes(option.id);
          return (
            <button
              key={option.id}
              onClick={() => handleToggle(option.id)}
              className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 hover:shadow-md group ${
                isSelected
                  ? 'border-brand bg-brand/5 shadow-sm'
                  : 'border-slate-200 hover:border-brand/50 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center font-semibold text-sm transition-all ${
                    isSelected
                      ? 'bg-brand text-white'
                      : 'bg-slate-100 text-slate-600 group-hover:bg-brand/10 group-hover:text-brand'
                  }`}
                >
                  {isSelected ? (
                    <CheckSquare className="w-5 h-5" />
                  ) : (
                    <Square className="w-5 h-5" />
                  )}
                </div>
                <div className="flex-1 pt-1">
                  <span className="text-slate-700 leading-relaxed">{option.text}</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
      
      {selectedAnswers.length > 0 && (
        <div className="text-sm text-slate-500 flex items-center gap-2">
          <span>已选择：</span>
          <div className="flex gap-1">
            {selectedAnswers.sort().map((id) => (
              <span
                key={id}
                className="bg-brand text-white px-2 py-0.5 rounded text-xs font-medium"
              >
                {id}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
