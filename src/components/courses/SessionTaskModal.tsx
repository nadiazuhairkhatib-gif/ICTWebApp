import { useState } from 'react';
import { X, Send } from 'lucide-react';
import type { Session } from './StudentCourseView';

type SessionTaskModalProps = {
  session: Session;
  onComplete: (sessionId: string, answer: string) => void;
  onClose: () => void;
};

export function SessionTaskModal({ session, onComplete, onClose }: SessionTaskModalProps) {
  const [answer, setAnswer] = useState('');

  const handleSubmit = () => {
    if (answer.trim()) {
      onComplete(session.id, answer);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 sticky top-0 bg-white">
          <div>
            <h2 className="text-gray-900">مهمة الجلسة {session.number}</h2>
            <p className="text-gray-600 text-sm">{session.title}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Task Description */}
          <div className="bg-red-50 border border-primary rounded-lg p-4">
            <h3 className="text-gray-900 mb-2">المهمة المطلوبة:</h3>
            <p className="text-gray-700">{session.task.title}</p>
          </div>

          {/* Answer Input */}
          <div>
            <label className="block text-gray-900 mb-2">إجابتك:</label>
            <textarea
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              rows={8}
              placeholder="اكتب إجابتك هنا أو ضع رابط المشروع..."
            />
            <p className="text-gray-500 text-sm mt-2">
              يمكنك كتابة الإجابة أو وضع رابط GitHub/CodePen/Figma
            </p>
          </div>

          {/* Submit Button */}
          <div className="flex gap-3">
            <button
              onClick={handleSubmit}
              disabled={!answer.trim()}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-red-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Send className="w-5 h-5" />
              <span>إرسال الإجابة</span>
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
