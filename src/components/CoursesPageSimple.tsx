import { useState } from 'react';
import { BookOpen, ExternalLink, CheckCircle2, Circle } from 'lucide-react';

export type SimpleCourse = {
  id: string;
  title: string;
  description: string;
  link: string;
  completed: boolean;
  assignment: string;
};

export function CoursesPageSimple() {
  const [courses, setCourses] = useState<SimpleCourse[]>([
    {
      id: '1',
      title: 'مقدمة في تطوير الويب',
      description: 'تعلم أساسيات HTML, CSS, و JavaScript',
      link: 'https://www.youtube.com/watch?v=example1',
      completed: false,
      assignment: 'قم ببناء صفحة ويب بسيطة تحتوي على header و footer وقسم محتوى رئيسي'
    },
    {
      id: '2',
      title: 'React للمبتدئين',
      description: 'دورة شاملة في مكتبة React',
      link: 'https://www.youtube.com/watch?v=example2',
      completed: false,
      assignment: 'أنشئ تطبيق Todo List باستخدام React مع إمكانية إضافة وحذف المهام'
    },
    {
      id: '3',
      title: 'تصميم واجهات المستخدم',
      description: 'تعلم Figma و UI/UX Design',
      link: 'https://www.figma.com/example',
      completed: false,
      assignment: 'صمم واجهة تطبيق جوال بسيط باستخدام Figma'
    },
    {
      id: '4',
      title: 'قواعد البيانات SQL',
      description: 'أساسيات قواعد البيانات وSQL',
      link: 'https://www.youtube.com/watch?v=example4',
      completed: false,
      assignment: 'قم بإنشاء قاعدة بيانات لنظام مكتبة مع جداول الكتب والمستخدمين'
    },
    {
      id: '5',
      title: 'Git و GitHub',
      description: 'إدارة الإصدارات والتعاون في المشاريع',
      link: 'https://www.youtube.com/watch?v=example5',
      completed: false,
      assignment: 'أنشئ مستودع على GitHub وارفع مشروعك مع ملف README شامل'
    }
  ]);

  const toggleComplete = (courseId: string) => {
    setCourses(courses.map(course => 
      course.id === courseId 
        ? { ...course, completed: !course.completed }
        : course
    ));
  };

  const completedCount = courses.filter(c => c.completed).length;
  const totalCount = courses.length;
  const progress = Math.round((completedCount / totalCount) * 100);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-gray-900 mb-2">الكورسات</h1>
        <p className="text-gray-600">تصفح كورساتك وأكمل المهام المطلوبة</p>
      </div>

      {/* Progress Overview */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-gray-900">التقدم الإجمالي</h2>
          <span className="text-primary">{progress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
          <div
            className="bg-primary h-3 rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-gray-600 text-sm">
          {completedCount} من {totalCount} كورس مكتمل
        </p>
      </div>

      {/* Courses List */}
      <div className="space-y-4">
        {courses.map((course) => (
          <div
            key={course.id}
            className={`bg-white rounded-xl shadow-sm border-2 transition-all ${
              course.completed
                ? 'border-primary bg-red-50'
                : 'border-gray-200 hover:border-red-200'
            }`}
          >
            <div className="p-6">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    course.completed ? 'bg-primary' : 'bg-gray-100'
                  }`}>
                    <BookOpen className={`w-6 h-6 ${course.completed ? 'text-white' : 'text-gray-400'}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-gray-900 mb-2">{course.title}</h3>
                    <p className="text-gray-600 text-sm mb-3">{course.description}</p>
                    
                    {/* Link and Done Button */}
                    <div className="flex items-center gap-3 mb-4">
                      <a
                        href={course.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 text-primary border border-primary rounded-lg hover:bg-red-50 transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>رابط الكورس</span>
                      </a>
                      <button
                        onClick={() => toggleComplete(course.id)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                          course.completed
                            ? 'bg-primary text-white hover:bg-red-800'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {course.completed ? (
                          <>
                            <CheckCircle2 className="w-4 h-4" />
                            <span>تم</span>
                          </>
                        ) : (
                          <>
                            <Circle className="w-4 h-4" />
                            <span>تم</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Assignment */}
                    <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                      <div className="flex items-start gap-2 mb-2">
                        <div className="w-6 h-6 bg-primary rounded flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-white text-xs">📝</span>
                        </div>
                        <div>
                          <h4 className="text-gray-900 mb-1">المهمة المطلوبة</h4>
                          <p className="text-gray-600 text-sm">{course.assignment}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="bg-gradient-to-br from-primary to-red-800 rounded-xl p-8 text-center">
        <h2 className="text-white mb-2">واصل التقدم! 💪</h2>
        <p className="text-red-100">
          {completedCount === totalCount
            ? 'أحسنت! لقد أكملت جميع الكورسات'
            : `لديك ${totalCount - completedCount} كورس متبقي`}
        </p>
      </div>
    </div>
  );
}
