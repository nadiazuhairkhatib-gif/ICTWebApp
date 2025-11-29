import { useState } from 'react';
import { BookOpen, Users, TrendingUp, ArrowRight, Plus } from 'lucide-react';
import { CourseDetails } from './CourseDetails';
import { AddCourseModal } from './AddCourseModal';

type CourseOverview = {
  id: string;
  name: string;
  instructor: string;
  description: string;
  totalSessions: number;
  totalStudents: number;
  overallProgress: number;
  attendanceRate: number;
  tasksRate: number;
  evaluationRate: number;
};

export function CourseManagement() {
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const [courses, setCourses] = useState<CourseOverview[]>([
    {
      id: '1',
      name: 'تطوير تطبيقات الويب الحديثة',
      instructor: 'سارة محمد',
      description: 'دورة شاملة في تطوير تطبيقات الويب باستخدام React و Node.js',
      totalSessions: 12,
      totalStudents: 25,
      overallProgress: 45,
      attendanceRate: 85,
      tasksRate: 70,
      evaluationRate: 80
    },
    {
      id: '2',
      name: 'تصميم واجهات المستخدم',
      instructor: 'فاطمة أحمد',
      description: 'تعلم أساسيات تصميم UI/UX وأدوات Figma',
      totalSessions: 10,
      totalStudents: 20,
      overallProgress: 60,
      attendanceRate: 90,
      tasksRate: 75,
      evaluationRate: 85
    },
    {
      id: '3',
      name: 'قواعد البيانات والبرمجة الخلفية',
      instructor: 'نور علي',
      description: 'دورة متقدمة في SQL و MongoDB و Node.js',
      totalSessions: 15,
      totalStudents: 18,
      overallProgress: 30,
      attendanceRate: 80,
      tasksRate: 65,
      evaluationRate: 70
    }
  ]);

  const handleAddCourse = (newCourse: {
    name: string;
    instructor: string;
    totalSessions: number;
    description: string;
  }) => {
    const course: CourseOverview = {
      id: String(courses.length + 1),
      name: newCourse.name,
      instructor: newCourse.instructor,
      description: newCourse.description,
      totalSessions: newCourse.totalSessions,
      totalStudents: 0,
      overallProgress: 0,
      attendanceRate: 0,
      tasksRate: 0,
      evaluationRate: 0
    };
    setCourses([...courses, course]);
    setShowAddModal(false);
    alert('تم إضافة الكورس بنجاح!');
  };

  if (selectedCourse) {
    return <CourseDetails courseId={selectedCourse} onBack={() => setSelectedCourse(null)} />;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 mb-2">إدارة الكورسات</h1>
          <p className="text-gray-600">متابعة وإدارة جميع الكورسات والمتدربات</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-red-800 transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span>إضافة كورس</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {courses.map((course) => (
          <div
            key={course.id}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-start gap-4 flex-1">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-red-800 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h2 className="text-gray-900 mb-2">{course.name}</h2>
                  <div className="flex items-center gap-6 text-gray-600 text-sm">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      <span>{course.totalStudents} متدربة</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4" />
                      <span>{course.totalSessions} جلسة</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4" />
                      <span>التقدم: {course.overallProgress}%</span>
                    </div>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setSelectedCourse(course.id)}
                className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-red-800 transition-colors"
              >
                <span>إدارة الكورس</span>
                <ArrowRight className="w-4 h-4 rotate-180" />
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600 text-sm">نسبة الحضور</span>
                  <span className="text-primary">{course.attendanceRate}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full"
                    style={{ width: `${course.attendanceRate}%` }}
                  />
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600 text-sm">المهام المنجزة</span>
                  <span className="text-primary">{course.tasksRate}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full"
                    style={{ width: `${course.tasksRate}%` }}
                  />
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600 text-sm">التقييم الأسبوعي</span>
                  <span className="text-primary">{course.evaluationRate}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full"
                    style={{ width: `${course.evaluationRate}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Course Modal */}
      {showAddModal && (
        <AddCourseModal
          onAdd={handleAddCourse}
          onClose={() => setShowAddModal(false)}
        />
      )}
    </div>
  );
}
