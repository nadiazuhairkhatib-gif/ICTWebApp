import { useState } from 'react';
import { CheckCircle2, XCircle, Eye, MessageSquare } from 'lucide-react';

type TaskSubmission = {
  studentId: string;
  studentName: string;
  completed: boolean;
  answer?: string;
  grade?: number;
  feedback?: string;
};

type TasksMonitoringProps = {
  courseId: string;
};

export function TasksMonitoring({ courseId }: TasksMonitoringProps) {
  const [selectedSession, setSelectedSession] = useState('1');
  const [selectedTask, setSelectedTask] = useState<TaskSubmission | null>(null);

  const [submissions, setSubmissions] = useState<TaskSubmission[]>([
    {
      studentId: '1',
      studentName: 'فاطمة أحمد',
      completed: true,
      answer: 'https://github.com/student1/react-project',
      grade: 95,
      feedback: 'عمل ممتاز! التطبيق يعمل بشكل مثالي'
    },
    {
      studentId: '2',
      studentName: 'سارة محمد',
      completed: true,
      answer: 'تم إنشاء المكون بنجاح وإضافة الـ styling',
      grade: 90
    },
    {
      studentId: '3',
      studentName: 'نور علي',
      completed: false
    },
    {
      studentId: '4',
      studentName: 'ريم خالد',
      completed: true,
      answer: 'https://codepen.io/student4/react-counter',
      grade: 85
    },
    {
      studentId: '5',
      studentName: 'مريم حسن',
      completed: false
    }
  ]);

  const sessions = Array.from({ length: 12 }, (_, i) => ({
    id: String(i + 1),
    number: i + 1,
    title: `مهمة الجلسة ${i + 1}`
  }));

  const completedCount = submissions.filter(s => s.completed).length;
  const pendingCount = submissions.filter(s => !s.completed).length;

  const handleGradeSave = (studentId: string, grade: number, feedback: string) => {
    setSubmissions(submissions.map(s =>
      s.studentId === studentId ? { ...s, grade, feedback } : s
    ));
    setSelectedTask(null);
    alert('تم حفظ التقييم بنجاح');
  };

  return (
    <div className="space-y-6">
      {/* Session Selector */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-gray-900 mb-2">اختر الجلسة</h3>
          <select
            value={selectedSession}
            onChange={(e) => setSelectedSession(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            {sessions.map((session) => (
              <option key={session.id} value={session.id}>
                {session.title}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-center px-4 py-2 bg-green-50 rounded-lg">
            <p className="text-green-700">مكتمل: {completedCount}</p>
          </div>
          <div className="text-center px-4 py-2 bg-orange-50 rounded-lg">
            <p className="text-orange-700">معلق: {pendingCount}</p>
          </div>
        </div>
      </div>

      {/* Submissions Table */}
      <div className="bg-gray-50 rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-right text-gray-700">المتدربة</th>
              <th className="px-6 py-3 text-center text-gray-700">الحالة</th>
              <th className="px-6 py-3 text-center text-gray-700">الدرجة</th>
              <th className="px-6 py-3 text-center text-gray-700">الإجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {submissions.map((submission) => (
              <tr key={submission.studentId} className="bg-white hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                      <span className="text-primary">{submission.studentName.charAt(0)}</span>
                    </div>
                    <span className="text-gray-900">{submission.studentName}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-center">
                  {submission.completed ? (
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                      <CheckCircle2 className="w-4 h-4" />
                      مكتمل
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm">
                      <XCircle className="w-4 h-4" />
                      لم يتم
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 text-center">
                  {submission.grade ? (
                    <span className="text-primary">{submission.grade}/100</span>
                  ) : (
                    <span className="text-gray-400">-</span>
                  )}
                </td>
                <td className="px-6 py-4 text-center">
                  {submission.completed && (
                    <button
                      onClick={() => setSelectedTask(submission)}
                      className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-red-800 transition-colors mx-auto"
                    >
                      <Eye className="w-4 h-4" />
                      <span>عرض</span>
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Task Review Modal */}
      {selectedTask && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-gray-900">مراجعة المهمة - {selectedTask.studentName}</h3>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <h4 className="text-gray-900 mb-2">الإجابة:</h4>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-gray-700">{selectedTask.answer}</p>
                </div>
              </div>

              <div>
                <label className="block text-gray-900 mb-2">الدرجة (من 100)</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  defaultValue={selectedTask.grade || ''}
                  id="grade-input"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-gray-900 mb-2">التعليق</label>
                <textarea
                  defaultValue={selectedTask.feedback || ''}
                  id="feedback-input"
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
                  placeholder="أضف تعليقك للمتدربة..."
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => {
                    const grade = parseInt((document.getElementById('grade-input') as HTMLInputElement).value);
                    const feedback = (document.getElementById('feedback-input') as HTMLTextAreaElement).value;
                    handleGradeSave(selectedTask.studentId, grade, feedback);
                  }}
                  className="flex-1 px-6 py-3 bg-primary text-white rounded-lg hover:bg-red-800"
                >
                  حفظ التقييم
                </button>
                <button
                  onClick={() => setSelectedTask(null)}
                  className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                >
                  إلغاء
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
