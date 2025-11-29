import { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Circle, FileText, ClipboardList } from 'lucide-react';
import type { Course } from './CoursesPage';

type Lesson = {
  id: string;
  title: string;
  duration: string;
  completed: boolean;
  type: 'video' | 'reading';
};

type Assignment = {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  submitted: boolean;
  grade?: number;
};

type Quiz = {
  id: string;
  title: string;
  questions: number;
  duration: string;
  completed: boolean;
  score?: number;
};

type CourseDetailProps = {
  course: Course;
  onBack: () => void;
};

export function CourseDetail({ course, onBack }: CourseDetailProps) {
  const [activeTab, setActiveTab] = useState<'lessons' | 'assignments' | 'quizzes'>('lessons');

  // بيانات وهمية للدروس
  const lessons: Lesson[] = [
    { id: '1', title: 'مقدمة في الكورس', duration: '10 دقائق', completed: true, type: 'video' },
    { id: '2', title: 'الأساسيات', duration: '25 دقائق', completed: true, type: 'video' },
    { id: '3', title: 'التطبيق العملي الأول', duration: '30 دقائق', completed: true, type: 'video' },
    { id: '4', title: 'مفاهيم متقدمة', duration: '35 دقائق', completed: false, type: 'video' },
    { id: '5', title: 'قراءة: أفضل الممارسات', duration: '15 دقيقة', completed: false, type: 'reading' },
    { id: '6', title: 'مشروع عملي كامل', duration: '45 دقيقة', completed: false, type: 'video' },
  ];

  // بيانات وهمية للمهمات
  const assignments: Assignment[] = [
    {
      id: '1',
      title: 'مهمة: بناء صفحة ويب بسيطة',
      description: 'قم ببناء صفحة ويب بسيطة باستخدام HTML و CSS',
      dueDate: '2024-12-01',
      submitted: true,
      grade: 95
    },
    {
      id: '2',
      title: 'مهمة: تطبيق تفاعلي',
      description: 'أنشئ تطبيق تفاعلي باستخدام JavaScript',
      dueDate: '2024-12-08',
      submitted: false
    },
    {
      id: '3',
      title: 'المشروع النهائي',
      description: 'مشروع شامل يجمع كل ما تعلمته في الكورس',
      dueDate: '2024-12-20',
      submitted: false
    }
  ];

  // بيانات وهمية للاختبارات
  const quizzes: Quiz[] = [
    {
      id: '1',
      title: 'اختبار الوحدة الأولى',
      questions: 10,
      duration: '15 دقيقة',
      completed: true,
      score: 90
    },
    {
      id: '2',
      title: 'اختبار الوحدة الثانية',
      questions: 15,
      duration: '20 دقيقة',
      completed: true,
      score: 85
    },
    {
      id: '3',
      title: 'الاختبار النهائي',
      questions: 25,
      duration: '30 دقيقة',
      completed: false
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-primary hover:text-red-800 mb-4"
        >
          <ArrowRight className="w-5 h-5" />
          <span>العودة للكورسات</span>
        </button>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h1 className="text-gray-900 mb-2">{course.title}</h1>
              <p className="text-gray-600 mb-4">{course.description}</p>
              <p className="text-gray-600 text-sm">المدرب: {course.instructor}</p>
            </div>
            <div className="w-24 h-24 bg-gradient-to-br from-primary to-red-800 rounded-lg flex items-center justify-center">
              <BookOpen className="w-12 h-12 text-white" />
            </div>
          </div>

          {/* Progress */}
          <div className="pt-4 border-t border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-700">التقدم الإجمالي</span>
              <span className="text-primary">{course.progress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-primary h-3 rounded-full transition-all"
                style={{ width: `${course.progress}%` }}
              />
            </div>
            <div className="flex items-center justify-between mt-2 text-sm text-gray-600">
              <span>{course.completedLessons} من {course.totalLessons} درس مكتمل</span>
              <span>المدة: {course.duration}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="border-b border-gray-200">
          <div className="flex gap-1 p-1">
            <button
              onClick={() => setActiveTab('lessons')}
              className={`flex-1 py-3 px-4 rounded-lg transition-colors ${
                activeTab === 'lessons'
                  ? 'bg-red-50 text-primary'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              الدروس
            </button>
            <button
              onClick={() => setActiveTab('assignments')}
              className={`flex-1 py-3 px-4 rounded-lg transition-colors ${
                activeTab === 'assignments'
                  ? 'bg-red-50 text-primary'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              المهمات
            </button>
            <button
              onClick={() => setActiveTab('quizzes')}
              className={`flex-1 py-3 px-4 rounded-lg transition-colors ${
                activeTab === 'quizzes'
                  ? 'bg-red-50 text-primary'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              الاختبارات
            </button>
          </div>
        </div>

        <div className="p-6">
          {/* Lessons Tab */}
          {activeTab === 'lessons' && (
            <div className="space-y-3">
              {lessons.map((lesson, index) => (
                <div
                  key={lesson.id}
                  className={`p-4 border rounded-lg flex items-center justify-between cursor-pointer transition-colors ${
                    lesson.completed
                      ? 'border-red-200 bg-red-50 hover:bg-red-100'
                      : 'border-gray-200 hover:border-red-300'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="flex items-center justify-center w-8 h-8">
                      {lesson.completed ? (
                        <CheckCircle2 className="w-6 h-6 text-primary" />
                      ) : (
                        <Circle className="w-6 h-6 text-gray-400" />
                      )}
                    </div>
                    <div>
                      <h3 className={`${lesson.completed ? 'text-gray-700' : 'text-gray-900'}`}>
                        {index + 1}. {lesson.title}
                      </h3>
                      <p className="text-gray-600 text-sm">{lesson.duration}</p>
                    </div>
                  </div>
                  <button
                    className={`px-4 py-2 rounded-lg transition-colors ${
                      lesson.completed
                        ? 'bg-primary text-white hover:bg-red-800'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {lesson.completed ? 'مراجعة' : 'ابدأ'}
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Assignments Tab */}
          {activeTab === 'assignments' && (
            <div className="space-y-4">
              {assignments.map((assignment) => (
                <div
                  key={assignment.id}
                  className={`p-5 border rounded-lg ${
                    assignment.submitted
                      ? 'border-red-200 bg-red-50'
                      : 'border-gray-200'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start gap-3">
                      <FileText className={`w-6 h-6 mt-1 ${assignment.submitted ? 'text-primary' : 'text-gray-400'}`} />
                      <div>
                        <h3 className="text-gray-900 mb-1">{assignment.title}</h3>
                        <p className="text-gray-600 text-sm mb-2">{assignment.description}</p>
                        <p className="text-gray-500 text-sm">تاريخ التسليم: {assignment.dueDate}</p>
                      </div>
                    </div>
                    {assignment.submitted && assignment.grade && (
                      <div className="text-left">
                        <p className="text-primary">الدرجة</p>
                        <p className="text-gray-900">{assignment.grade}/100</p>
                      </div>
                    )}
                  </div>
                  <button
                    className={`w-full py-2 rounded-lg transition-colors ${
                      assignment.submitted
                        ? 'bg-primary text-white hover:bg-red-800'
                        : 'bg-red-600 text-white hover:bg-red-700'
                    }`}
                  >
                    {assignment.submitted ? 'عرض التفاصيل' : 'تسليم المهمة'}
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Quizzes Tab */}
          {activeTab === 'quizzes' && (
            <div className="space-y-4">
              {quizzes.map((quiz) => (
                <div
                  key={quiz.id}
                  className={`p-5 border rounded-lg ${
                    quiz.completed
                      ? 'border-red-200 bg-red-50'
                      : 'border-gray-200'
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-3">
                      <ClipboardList className={`w-6 h-6 mt-1 ${quiz.completed ? 'text-primary' : 'text-gray-400'}`} />
                      <div>
                        <h3 className="text-gray-900 mb-2">{quiz.title}</h3>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span>{quiz.questions} سؤال</span>
                          <span>•</span>
                          <span>{quiz.duration}</span>
                        </div>
                      </div>
                    </div>
                    {quiz.completed && quiz.score && (
                      <div className="text-left">
                        <p className="text-primary">النتيجة</p>
                        <p className="text-gray-900">{quiz.score}%</p>
                      </div>
                    )}
                  </div>
                  <button
                    className={`w-full py-2 rounded-lg transition-colors ${
                      quiz.completed
                        ? 'bg-primary text-white hover:bg-red-800'
                        : 'bg-red-600 text-white hover:bg-red-700'
                    }`}
                  >
                    {quiz.completed ? 'عرض النتائج' : 'بدء الاختبار'}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}