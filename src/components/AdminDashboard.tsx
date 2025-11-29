import { useState } from 'react';
import { Users, BookOpen, TrendingUp, Calendar, DollarSign, LogOut, LayoutDashboard, UserPlus, BookPlus } from 'lucide-react';
import type { User } from '../App';
import { AdminHome } from './admin/AdminHome';
import { ManageStudents } from './admin/ManageStudents';
import { CourseManagement } from './admin/CourseManagement';
import { StudentProgress } from './admin/StudentProgress';
import { AttendanceTracking } from './admin/AttendanceTracking';
import { EconomicStatus } from './admin/EconomicStatus';

type Page = 'dashboard' | 'students' | 'courses' | 'progress' | 'attendance' | 'economic';

type AdminDashboardProps = {
  user: User;
  onLogout: () => void;
};

export function AdminDashboard({ user, onLogout }: AdminDashboardProps) {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-gray-900">{user.email}</p>
                <p className="text-gray-500 text-xs">أدمن النظام</p>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span>تسجيل الخروج</span>
            </button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white min-h-[calc(100vh-4rem)] border-l border-gray-200 sticky top-16">
          <nav className="p-4 space-y-2">
            <button
              onClick={() => setCurrentPage('dashboard')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                currentPage === 'dashboard'
                  ? 'bg-red-50 text-primary'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <LayoutDashboard className="w-5 h-5" />
              <span>الرئيسية</span>
            </button>
            <button
              onClick={() => setCurrentPage('students')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                currentPage === 'students'
                  ? 'bg-red-50 text-primary'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Users className="w-5 h-5" />
              <span>إدارة المتدربين</span>
            </button>
            <button
              onClick={() => setCurrentPage('courses')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                currentPage === 'courses'
                  ? 'bg-red-50 text-primary'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <BookOpen className="w-5 h-5" />
              <span>إدارة الكورسات</span>
            </button>
            <button
              onClick={() => setCurrentPage('progress')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                currentPage === 'progress'
                  ? 'bg-red-50 text-primary'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <TrendingUp className="w-5 h-5" />
              <span>متابعة الإنجاز</span>
            </button>
            <button
              onClick={() => setCurrentPage('attendance')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                currentPage === 'attendance'
                  ? 'bg-red-50 text-primary'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Calendar className="w-5 h-5" />
              <span>الحضور والغياب</span>
            </button>
            <button
              onClick={() => setCurrentPage('economic')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                currentPage === 'economic'
                  ? 'bg-red-50 text-primary'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <DollarSign className="w-5 h-5" />
              <span>الوضع الاقتصادي</span>
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            {currentPage === 'dashboard' && <AdminHome />}
            {currentPage === 'students' && <ManageStudents />}
            {currentPage === 'courses' && <CourseManagement />}
            {currentPage === 'progress' && <StudentProgress />}
            {currentPage === 'attendance' && <AttendanceTracking />}
            {currentPage === 'economic' && <EconomicStatus />}
          </div>
        </main>
      </div>
    </div>
  );
}