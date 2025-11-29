import { useState } from 'react';
import { ArrowRight, Users, Calendar, FileText, TrendingUp, Download } from 'lucide-react';
import { AttendanceManagement } from './AttendanceManagement';
import { TasksMonitoring } from './TasksMonitoring';
import { WeeklyInsights } from './WeeklyInsights';
import { StudentReports } from './StudentReports';

type Tab = 'attendance' | 'tasks' | 'evaluation' | 'reports';

type CourseDetailsProps = {
  courseId: string;
  onBack: () => void;
};

export function CourseDetails({ courseId, onBack }: CourseDetailsProps) {
  const [activeTab, setActiveTab] = useState<Tab>('attendance');

  const course = {
    id: courseId,
    name: 'تطوير تطبيقات الويب الحديثة',
    totalSessions: 12,
    totalStudents: 25,
    overallProgress: 45
  };

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-primary hover:text-red-800"
      >
        <ArrowRight className="w-5 h-5" />
        <span>العودة للكورسات</span>
      </button>

      {/* Course Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-gray-900 mb-2">{course.name}</h1>
            <div className="flex items-center gap-6 text-gray-600">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                <span>{course.totalStudents} متدربة</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{course.totalSessions} جلسة</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                <span>التقدم: {course.overallProgress}%</span>
              </div>
            </div>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-red-800 transition-colors">
            <Download className="w-4 h-4" />
            <span>تصدير التقرير</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="border-b border-gray-200">
          <div className="flex gap-1 p-1">
            <button
              onClick={() => setActiveTab('attendance')}
              className={`flex-1 py-3 px-4 rounded-lg transition-colors ${
                activeTab === 'attendance'
                  ? 'bg-red-50 text-primary'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              إدارة الحضور
            </button>
            <button
              onClick={() => setActiveTab('tasks')}
              className={`flex-1 py-3 px-4 rounded-lg transition-colors ${
                activeTab === 'tasks'
                  ? 'bg-red-50 text-primary'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              متابعة المهام
            </button>
            <button
              onClick={() => setActiveTab('evaluation')}
              className={`flex-1 py-3 px-4 rounded-lg transition-colors ${
                activeTab === 'evaluation'
                  ? 'bg-red-50 text-primary'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              التقييم الأسبوعي
            </button>
            <button
              onClick={() => setActiveTab('reports')}
              className={`flex-1 py-3 px-4 rounded-lg transition-colors ${
                activeTab === 'reports'
                  ? 'bg-red-50 text-primary'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              تقارير المتدربات
            </button>
          </div>
        </div>

        <div className="p-6">
          {activeTab === 'attendance' && <AttendanceManagement courseId={courseId} />}
          {activeTab === 'tasks' && <TasksMonitoring courseId={courseId} />}
          {activeTab === 'evaluation' && <WeeklyInsights courseId={courseId} />}
          {activeTab === 'reports' && <StudentReports courseId={courseId} />}
        </div>
      </div>
    </div>
  );
}
