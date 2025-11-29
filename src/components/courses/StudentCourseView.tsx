import { useState } from 'react';
import { ArrowRight, CheckCircle2, XCircle, BookOpen, Calendar, FileText, MessageSquare } from 'lucide-react';
import { SessionTaskModal } from './SessionTaskModal';
import { WeeklyEvaluationModal } from './WeeklyEvaluationModal';

export type Session = {
  id: string;
  number: number;
  date: string;
  title: string;
  attended: boolean | null;
  task: {
    title: string;
    completed: boolean;
    answer?: string;
  };
  note?: string;
};

export type Course = {
  id: string;
  name: string;
  instructor: string;
  totalSessions: number;
  description: string;
  sessions: Session[];
  weeklyEvaluations: {
    week: number;
    completed: boolean;
    score?: number;
  }[];
};

type StudentCourseViewProps = {
  onBack: () => void;
};

export function StudentCourseView({ onBack }: StudentCourseViewProps) {
  const [selectedTask, setSelectedTask] = useState<Session | null>(null);
  const [showWeeklyEval, setShowWeeklyEval] = useState(false);
  const [selectedSessionNote, setSelectedSessionNote] = useState<string | null>(null);

  const [course, setCourse] = useState<Course>({
    id: '1',
    name: 'تطوير تطبيقات الويب الحديثة',
    instructor: 'سارة محمد',
    totalSessions: 12,
    description: 'دورة شاملة في تطوير تطبيقات الويب باستخدام React و Node.js',
    sessions: [
      {
        id: 's1',
        number: 1,
        date: '2024-11-20',
        title: 'مقدمة في React',
        attended: true,
        task: {
          title: 'أنشئ مكون React بسيط',
          completed: true,
          answer: 'تم إنشاء المكون بنجاح'
        },
        note: 'جلسة ممتعة ومفيدة'
      },
      {
        id: 's2',
        number: 2,
        date: '2024-11-22',
        title: 'State و Props',
        attended: true,
        task: {
          title: 'بناء Counter Component مع State',
          completed: true
        }
      },
      {
        id: 's3',
        number: 3,
        date: '2024-11-25',
        title: 'Hooks في React',
        attended: true,
        task: {
          title: 'استخدم useState و useEffect',
          completed: false
        }
      },
      {
        id: 's4',
        number: 4,
        date: '2024-11-27',
        title: 'Forms و Event Handling',
        attended: false,
        task: {
          title: 'بناء نموذج تسجيل',
          completed: false
        }
      },
      {
        id: 's5',
        number: 5,
        date: '2024-11-29',
        title: 'API Integration',
        attended: null,
        task: {
          title: 'ربط التطبيق بـ API',
          completed: false
        }
      }
    ],
    weeklyEvaluations: [
      { week: 1, completed: true, score: 85 },
      { week: 2, completed: false }
    ]
  });

  const attendanceRate = Math.round(
    (course.sessions.filter(s => s.attended === true).length / course.sessions.length) * 100
  );

  const tasksRate = Math.round(
    (course.sessions.filter(s => s.task.completed).length / course.sessions.length) * 100
  );

  const evaluationRate = Math.round(
    (course.weeklyEvaluations.filter(e => e.completed).length / course.weeklyEvaluations.length) * 100
  );

  const handleTaskComplete = (sessionId: string, answer: string) => {
    setCourse({
      ...course,
      sessions: course.sessions.map(s =>
        s.id === sessionId
          ? { ...s, task: { ...s.task, completed: true, answer } }
          : s
      )
    });
    setSelectedTask(null);
  };

  const handleAddNote = (sessionId: string, note: string) => {
    setCourse({
      ...course,
      sessions: course.sessions.map(s =>
        s.id === sessionId ? { ...s, note } : s
      )
    });
    setSelectedSessionNote(null);
  };

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-primary hover:text-red-800 mb-4"
      >
        <ArrowRight className="w-5 h-5" />
        <span>العودة للكورسات</span>
      </button>

      {/* Course Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h1 className="text-gray-900 mb-2">{course.name}</h1>
            <div className="flex items-center gap-4 text-gray-600 mb-3">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                <span>المدربة: {course.instructor}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{course.totalSessions} جلسة</span>
              </div>
            </div>
            <p className="text-gray-600 text-sm">{course.description}</p>
          </div>
          <div className="w-20 h-20 bg-gradient-to-br from-primary to-red-800 rounded-lg flex items-center justify-center">
            <BookOpen className="w-10 h-10 text-white" />
          </div>
        </div>
      </div>

      {/* Progress Bars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-gray-900">نسبة الحضور</h3>
            <span className="text-primary">{attendanceRate}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all"
              style={{ width: `${attendanceRate}%` }}
            />
          </div>
          <p className="text-gray-600 text-sm mt-2">
            {course.sessions.filter(s => s.attended === true).length} من {course.sessions.length}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-gray-900">المهام المنجزة</h3>
            <span className="text-primary">{tasksRate}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all"
              style={{ width: `${tasksRate}%` }}
            />
          </div>
          <p className="text-gray-600 text-sm mt-2">
            {course.sessions.filter(s => s.task.completed).length} من {course.sessions.length}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-gray-900">التقييم الأسبوعي</h3>
            <span className="text-primary">{evaluationRate}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all"
              style={{ width: `${evaluationRate}%` }}
            />
          </div>
          <p className="text-gray-600 text-sm mt-2">
            {course.weeklyEvaluations.filter(e => e.completed).length} من {course.weeklyEvaluations.length}
          </p>
        </div>
      </div>

      {/* Weekly Evaluation Alert */}
      {course.weeklyEvaluations.some(e => !e.completed) && (
        <div className="bg-red-50 border border-primary rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-primary" />
              <div>
                <h3 className="text-gray-900">التقييم الأسبوعي متاح!</h3>
                <p className="text-gray-600 text-sm">قم بإكمال التقييم الأسبوعي لتحسين نسبة التقدم</p>
              </div>
            </div>
            <button
              onClick={() => setShowWeeklyEval(true)}
              className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-red-800 transition-colors"
            >
              ابدأ التقييم
            </button>
          </div>
        </div>
      )}

      {/* Sessions List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-gray-900 mb-4">الجلسات</h2>
        <div className="space-y-3">
          {course.sessions.map((session) => (
            <div
              key={session.id}
              className="border border-gray-200 rounded-lg p-4 hover:border-red-200 transition-colors"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-primary">الجلسة {session.number}</span>
                    <span className="text-gray-500 text-sm">{session.date}</span>
                  </div>
                  <h3 className="text-gray-900 mb-1">{session.title}</h3>
                </div>
                <div className="flex items-center gap-2">
                  {session.attended === true && (
                    <div className="flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>حاضر</span>
                    </div>
                  )}
                  {session.attended === false && (
                    <div className="flex items-center gap-1 px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm">
                      <XCircle className="w-4 h-4" />
                      <span>غائب</span>
                    </div>
                  )}
                  {session.attended === null && (
                    <div className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm">
                      لم تبدأ
                    </div>
                  )}
                </div>
              </div>

              {/* Task */}
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg mb-2">
                <div className="flex items-center gap-3 flex-1">
                  <FileText className="w-5 h-5 text-gray-400" />
                  <div className="flex-1">
                    <p className="text-gray-900 text-sm">{session.task.title}</p>
                    {session.task.completed && session.task.answer && (
                      <p className="text-gray-600 text-xs mt-1">الإجابة: {session.task.answer}</p>
                    )}
                  </div>
                </div>
                {session.task.completed ? (
                  <div className="flex items-center gap-2 px-3 py-1 bg-green-100 text-green-700 rounded-lg text-sm">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>تم</span>
                  </div>
                ) : (
                  <button
                    onClick={() => setSelectedTask(session)}
                    className="px-4 py-1 bg-primary text-white rounded-lg hover:bg-red-800 transition-colors text-sm"
                  >
                    حل المهمة
                  </button>
                )}
              </div>

              {/* Note */}
              {session.note ? (
                <div className="flex items-start gap-2 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <MessageSquare className="w-4 h-4 text-yellow-600 mt-0.5" />
                  <p className="text-gray-700 text-sm flex-1">{session.note}</p>
                  <button
                    onClick={() => setSelectedSessionNote(session.id)}
                    className="text-primary hover:text-red-800 text-sm"
                  >
                    تعديل
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setSelectedSessionNote(session.id)}
                  className="text-primary hover:text-red-800 text-sm flex items-center gap-1"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>إضافة ملاحظة</span>
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Modals */}
      {selectedTask && (
        <SessionTaskModal
          session={selectedTask}
          onComplete={handleTaskComplete}
          onClose={() => setSelectedTask(null)}
        />
      )}

      {showWeeklyEval && (
        <WeeklyEvaluationModal
          week={course.weeklyEvaluations.find(e => !e.completed)?.week || 1}
          onComplete={() => {
            setCourse({
              ...course,
              weeklyEvaluations: course.weeklyEvaluations.map(e =>
                !e.completed ? { ...e, completed: true, score: 80 } : e
              )
            });
            setShowWeeklyEval(false);
          }}
          onClose={() => setShowWeeklyEval(false)}
        />
      )}

      {/* Note Modal */}
      {selectedSessionNote && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 max-w-md w-full">
            <h3 className="text-gray-900 mb-4">إضافة ملاحظة</h3>
            <textarea
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              rows={4}
              placeholder="اكتب ملاحظتك هنا..."
              defaultValue={course.sessions.find(s => s.id === selectedSessionNote)?.note || ''}
              id="note-input"
            />
            <div className="flex gap-2 mt-4">
              <button
                onClick={() => {
                  const note = (document.getElementById('note-input') as HTMLTextAreaElement).value;
                  handleAddNote(selectedSessionNote, note);
                }}
                className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-red-800"
              >
                حفظ
              </button>
              <button
                onClick={() => setSelectedSessionNote(null)}
                className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
