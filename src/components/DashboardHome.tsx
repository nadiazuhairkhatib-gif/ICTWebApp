import { BookOpen, CheckCircle2, Clock, TrendingUp } from 'lucide-react';
import type { User } from '../App';

type DashboardHomeProps = {
  user: User;
};

export function DashboardHome({ user }: DashboardHomeProps) {
  // بيانات وهمية للعرض
  const stats = [
    { icon: BookOpen, label: 'الكورسات المسجلة', value: '5', color: 'bg-primary' },
    { icon: CheckCircle2, label: 'الكورسات المكتملة', value: '2', color: 'bg-red-700' },
    { icon: Clock, label: 'ساعات التعلم', value: '45', color: 'bg-red-600' },
    { icon: TrendingUp, label: 'نسبة الإنجاز', value: '68%', color: 'bg-red-800' },
  ];

  const recentCourses = [
    { id: 1, title: 'تطوير الويب الكامل', progress: 75, lessons: 12, completed: 9 },
    { id: 2, title: 'تصميم واجهات المستخدم', progress: 45, lessons: 10, completed: 4 },
    { id: 3, title: 'قواعد البيانات', progress: 90, lessons: 8, completed: 7 },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-gray-900 mb-2">مرحباً بك 👋</h1>
        <p className="text-gray-600">استمر في التعلم وحقق أهدافك</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
                <p className="text-gray-900">{stat.value}</p>
              </div>
              <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Courses */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-gray-900 mb-4">الكورسات الحالية</h2>
        <div className="space-y-4">
          {recentCourses.map((course) => (
            <div key={course.id} className="p-4 border border-gray-200 rounded-lg hover:border-green-300 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-gray-900">{course.title}</h3>
                <span className="text-green-600">{course.progress}%</span>
              </div>
              <div className="mb-2">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full transition-all"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
              </div>
              <p className="text-gray-600 text-sm">
                {course.completed} من {course.lessons} درس مكتمل
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}