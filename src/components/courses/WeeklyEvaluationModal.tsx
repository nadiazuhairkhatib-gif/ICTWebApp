import { useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';

type WeeklyEvaluationModalProps = {
  week: number;
  onComplete: () => void;
  onClose: () => void;
};

const questions = [
  {
    id: 'q1',
    question: 'ما مدى فهمك للمواضيع المطروحة هذا الأسبوع؟',
    type: 'rating' as const
  },
  {
    id: 'q2',
    question: 'هل تمكنت من تطبيق ما تعلمته في المهام العملية؟',
    type: 'rating' as const
  },
  {
    id: 'q3',
    question: 'ما هو أكثر شيء استفدت منه هذا الأسبوع؟',
    type: 'text' as const
  },
  {
    id: 'q4',
    question: 'هل تواجه أي صعوبات أو تحديات؟',
    type: 'text' as const
  },
  {
    id: 'q5',
    question: 'ما الذي تود تعلمه أكثر في الأسبوع القادم؟',
    type: 'text' as const
  }
];

export function WeeklyEvaluationModal({ week, onComplete, onClose }: WeeklyEvaluationModalProps) {
  const [answers, setAnswers] = useState<Record<string, string | number>>({});

  const handleRatingChange = (questionId: string, rating: number) => {
    setAnswers({ ...answers, [questionId]: rating });
  };

  const handleTextChange = (questionId: string, text: string) => {
    setAnswers({ ...answers, [questionId]: text });
  };

  const handleSubmit = () => {
    const allAnswered = questions.every(q => answers[q.id]);
    if (allAnswered) {
      onComplete();
    } else {
      alert('يرجى الإجابة على جميع الأسئلة');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 sticky top-0 bg-white">
          <div>
            <h2 className="text-gray-900">التقييم الأسبوعي - الأسبوع {week}</h2>
            <p className="text-gray-600 text-sm">ساعدينا في تحسين تجربتك التعليمية</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Questions */}
        <div className="p-6 space-y-6">
          {questions.map((question, index) => (
            <div key={question.id} className="space-y-3">
              <h3 className="text-gray-900">
                {index + 1}. {question.question}
              </h3>

              {question.type === 'rating' && (
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <button
                      key={rating}
                      onClick={() => handleRatingChange(question.id, rating)}
                      className={`w-12 h-12 rounded-lg border-2 transition-all ${
                        answers[question.id] === rating
                          ? 'border-primary bg-primary text-white'
                          : 'border-gray-300 hover:border-primary'
                      }`}
                    >
                      {rating}
                    </button>
                  ))}
                </div>
              )}

              {question.type === 'text' && (
                <textarea
                  value={(answers[question.id] as string) || ''}
                  onChange={(e) => handleTextChange(question.id, e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  rows={3}
                  placeholder="اكتب إجابتك هنا..."
                />
              )}
            </div>
          ))}

          {/* Submit Button */}
          <div className="flex gap-3 pt-4 border-t border-gray-200">
            <button
              onClick={handleSubmit}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-red-800 transition-colors"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>إرسال التقييم</span>
            </button>
            <button
              onClick={onClose}
              className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
            >
              إلغاء
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
