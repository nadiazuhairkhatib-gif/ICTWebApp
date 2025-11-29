import { useState } from 'react';
import { User, BookOpen, LayoutDashboard, LogOut, Clock } from 'lucide-react';
import type { User as UserType } from '../App';
import { ProfilePage } from './ProfilePage';
import { CoursesListStudent } from './courses/CoursesListStudent';
import { DashboardHome } from './DashboardHome';

type Page = 'dashboard' | 'profile' | 'courses';

type StudentDashboardProps = {
  user: UserType;
  onLogout: () => void;
};

export function StudentDashboard({ user, onLogout }: StudentDashboardProps) {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');

  const formatLoginTime = (loginTime?: string) => {
    if (!loginTime) return '';
    const date = new Date(loginTime);
    return date.toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-gray-900">{user.email}</p>
                <div className="flex items-center gap-1 text-gray-500 text-xs">
                  <Clock className="w-3 h-3" />
                  <span>دخول: {formatLoginTime(user.loginTime)}</span>
                </div>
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
              onClick={() => setCurrentPage('profile')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                currentPage === 'profile'
                  ? 'bg-red-50 text-primary'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <User className="w-5 h-5" />
              <span>الملف الشخصي</span>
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
              <span>الكورسات</span>
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <div className="max-w-6xl mx-auto">
            {currentPage === 'dashboard' && <DashboardHome user={user} />}
            {currentPage === 'profile' && <ProfilePage />}
            {currentPage === 'courses' && <CoursesListStudent />}
          </div>
        </main>
      </div>
    </div>
  );
}