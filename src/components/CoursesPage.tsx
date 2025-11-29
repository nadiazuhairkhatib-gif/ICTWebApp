import { useState } from 'react';
import { BookOpen, Clock, CheckCircle2, PlayCircle } from 'lucide-react';
import { CourseDetail } from './CourseDetail';

export type Course = {
  id: string;
  title: string;
  description: string;
  progress: number;
  totalLessons: number;
  completedLessons: number;
  duration: string;
  instructor: string;
};

export function CoursesPage() {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const courses: Course[] = [
    {
      id: '1',
      title: 'تطوير الويب الكامل',
      description: 'تعلم تطوير تطبيقات الويب من الصفر باستخدام React و Node.js',
      progress: 75,
      totalLessons: 12,
      completedLessons: 9,
      duration: '24 ساعة',
      instructor: 'أحمد السعيد'
    },
    {
      id: '2',
      title: 'تصميم واجهات المستخدم',
      description: 'أساسيات تصميم واجهات المستخدم باستخدام Figma و CSS',
      progress: 45,
      totalLessons: 10,
      completedLessons: 4,
      duration: '18 ساعة',
      instructor: 'سارة محمد'
    },
    {
      id: '3',
      title: 'قواعد البيانات',
      description: 'تعلم SQL و MongoDB من البداية حتى الاحتراف',
      progress: 90,
      totalLessons: 8,
      completedLessons: 7,
      duration: '16 ساعة',
      instructor: 'خالد عبدالله'
    },
    {
      id: '4',
      title: 'البرمجة بلغة Python',
      description: 'دورة شاملة في البرمجة بلغة Python للمبتدئين',
      progress: 30,
      totalLessons: 15,
      completedLessons: 4,
      duration: '30 ساعة',
      instructor: 'محمد علي'
    },
    {
      id: '5',
      title: 'الأمن السيبراني',
      description: 'أساسيات الأمن السيبراني وحماية التطبيقات',
      progress: 0,
      totalLessons: 20,
      completedLessons: 0,
      duration: '40 ساعة',
      instructor: 'فاطمة حسن'
    }
  ];

  if (selectedCourse) {
    return <CourseDetail course={selectedCourse} onBack={() => setSelectedCourse(null)} />;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-gray-900 mb-2">الكورسات</h1>
        <p className="text-gray-600">تصفح كورساتك وتابع تقدمك</p>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <div
            key={course.id}
            className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => setSelectedCourse(course)}
          >
            {/* Course Header */}
            <div className="h-32 bg-gradient-to-br from-primary to-red-800 flex items-center justify-center">
              <BookOpen className="w-12 h-12 text-white" />
            </div>

            {/* Course Content */}
            <div className="p-5">
              <h3 className="text-gray-900 mb-2">{course.title}</h3>
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{course.description}</p>

              <div className="space-y-3">
                {/* Progress Bar */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-gray-600 text-sm">التقدم</span>
                    <span className="text-green-600">{course.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-600 h-2 rounded-full transition-all"
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                </div>

                {/* Course Info */}
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <PlayCircle className="w-4 h-4" />
                    <span>{course.completedLessons}/{course.totalLessons} درس</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{course.duration}</span>
                  </div>
                </div>

                {/* Instructor */}
                <div className="pt-3 border-t border-gray-200">
                  <p className="text-gray-600 text-sm">المدرب: {course.instructor}</p>
                </div>

                {/* Action Button */}
                <button className="w-full py-2 bg-primary text-white rounded-lg hover:bg-red-800 transition-colors flex items-center justify-center gap-2">
                  {course.progress === 0 ? (
                    <>
                      <PlayCircle className="w-4 h-4" />
                      <span>ابدأ الآن</span>
                    </>
                  ) : course.progress === 100 ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>مكتمل</span>
                    </>
                  ) : (
                    <>
                      <PlayCircle className="w-4 h-4" />
                      <span>متابعة</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}