import { Users, BookOpen, CheckCircle2, AlertCircle, TrendingUp, DollarSign } from 'lucide-react';

export function AdminHome() {
  const stats = [
    { icon: Users, label: 'إجمالي المتدربين', value: '156', change: '+12', color: 'bg-blue-500' },
    { icon: BookOpen, label: 'الكورسات النشطة', value: '24', change: '+3', color: 'bg-green-500' },
    { icon: CheckCircle2, label: 'معدل الإكمال', value: '68%', change: '+5%', color: 'bg-purple-500' },
    { icon: AlertCircle, label: 'معدل الحضور', value: '85%', change: '-2%', color: 'bg-orange-500' },
  ];

  const recentActivities = [
    { id: 1, student: 'أحمد محمد', action: 'أكمل كورس تطوير الويب', time: 'منذ ساعتين', type: 'success' },
    { id: 2, student: 'سارة علي', action: 'سجلت في كورس جديد', time: 'منذ 3 ساعات', type: 'info' },
    { id: 3, student: 'محمد عبدالله', action: 'غياب عن الجلسة', time: 'منذ 5 ساعات', type: 'warning' },
    { id: 4, student: 'فاطمة حسن', action: 'حصلت على درجة عالية في الاختبار', time: 'منذ يوم', type: 'success' },
  ];

  const topStudents = [
    { id: 1, name: 'أحمد محمد', courses: 5, progress: 92, avatar: 'AM' },
    { id: 2, name: 'سارة علي', courses: 4, progress: 88, avatar: 'SA' },
    { id: 3, name: 'محمد عبدالله', courses: 6, progress: 85, avatar: 'MA' },
    { id: 4, name: 'فاطمة حسن', courses: 3, progress: 82, avatar: 'FH' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-gray-900 mb-2">لوحة التحكم</h1>
        <p className="text-gray-600">نظرة شاملة على النظام التعليمي</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <span className={`text-sm ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                {stat.change}
              </span>
            </div>
            <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
            <p className="text-gray-900">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activities */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-gray-900 mb-4">النشاطات الأخيرة</h2>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3 pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  activity.type === 'success' ? 'bg-primary' :
                  activity.type === 'warning' ? 'bg-red-600' :
                  'bg-red-400'
                }`} />
                <div className="flex-1">
                  <p className="text-gray-900 text-sm">{activity.student}</p>
                  <p className="text-gray-600 text-sm">{activity.action}</p>
                  <p className="text-gray-400 text-xs mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Students */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-gray-900 mb-4">أفضل المتدربين</h2>
          <div className="space-y-4">
            {topStudents.map((student, index) => (
              <div key={student.id} className="flex items-center gap-4">
                <div className="flex items-center gap-3 flex-1">
                  <span className="text-gray-900 w-6">{index + 1}</span>
                  <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                    <span className="text-indigo-700 text-sm">{student.avatar}</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-900 text-sm">{student.name}</p>
                    <p className="text-gray-600 text-xs">{student.courses} كورسات</p>
                  </div>
                </div>
                <div className="text-left">
                  <p className="text-primary">{student.progress}%</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-gray-900 mb-4">إجراءات سريعة</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-primary hover:bg-red-50 transition-all text-right">
            <Users className="w-6 h-6 text-primary mb-2" />
            <h3 className="text-gray-900 mb-1">إضافة متدرب</h3>
            <p className="text-gray-600 text-sm">إضافة متد��ب جديد للنظام</p>
          </button>
          <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-primary hover:bg-red-50 transition-all text-right">
            <BookOpen className="w-6 h-6 text-primary mb-2" />
            <h3 className="text-gray-900 mb-1">إضافة كورس</h3>
            <p className="text-gray-600 text-sm">إنشاء كورس تدريبي جديد</p>
          </button>
          <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-primary hover:bg-red-50 transition-all text-right">
            <TrendingUp className="w-6 h-6 text-primary mb-2" />
            <h3 className="text-gray-900 mb-1">عرض التقارير</h3>
            <p className="text-gray-600 text-sm">تقارير شاملة عن الأداء</p>
          </button>
        </div>
      </div>
    </div>
  );
}