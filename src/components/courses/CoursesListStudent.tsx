import { useState } from 'react';
import { BookOpen, PlayCircle } from 'lucide-react';
import { StudentCourseView } from './StudentCourseView';

type CourseCard = {
  id: string;
  name: string;
  instructor: string;
  totalSessions: number;
  description: string;
  progress: number;
};

export function CoursesListStudent() {
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);

  const courses: CourseCard[] = [
    {
      id: '1',
      name: 'تطوير تطبيقات الويب الحديثة',
      instructor: 'سارة محمد',
      totalSessions: 12,
      description: 'دورة شاملة في تطوير تطبيقات الويب باستخدام React و Node.js',
      progress: 45
    },
    {
      id: '2',
      name: 'تصميم واجهات المستخدم',
      instructor: 'فاطمة أحمد',
      totalSessions: 10,
      description: 'تعلم أساسيات تصميم UI/UX وأدوات Figma',
      progress: 70
    },
    {
      id: '3',
      name: 'قواعد البيانات والبرمجة الخلفية',
      instructor: 'نور علي',
      totalSessions: 15,
      description: 'دورة متقدمة في SQL و MongoDB و Node.js',
      progress: 20
    }
  ];

  if (selectedCourse) {
    return <StudentCourseView onBack={() => setSelectedCourse(null)} />;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-gray-900 mb-2">كورساتي</h1>
        <p className="text-gray-600">تابع تقدمك في الكورسات المسجلة</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <div
            key={course.id}
            className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
          >
            <div className="h-32 bg-gradient-to-br from-primary to-red-800 flex items-center justify-center">
              <BookOpen className="w-12 h-12 text-white" />
            </div>

            <div className="p-5">
              <h3 className="text-gray-900 mb-2">{course.name}</h3>
              <p className="text-gray-600 text-sm mb-3">{course.description}</p>

              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>المدربة: {course.instructor}</span>
                  <span>{course.totalSessions} جلسة</span>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-gray-600 text-sm">التقدم</span>
                    <span className="text-primary">{course.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all"
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                </div>
              </div>

              <button
                onClick={() => setSelectedCourse(course.id)}
                className="w-full py-2 bg-primary text-white rounded-lg hover:bg-red-800 transition-colors flex items-center justify-center gap-2"
              >
                <PlayCircle className="w-4 h-4" />
                <span>متابعة الكورس</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
