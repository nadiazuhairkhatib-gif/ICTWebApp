import { useState, useEffect } from 'react';
import { LoginForm } from './components/LoginForm';
import { StudentDashboard } from './components/StudentDashboard';
import { AdminDashboard } from './components/AdminDashboard';

export type User = {
  id: string;
  email: string;
  role: 'admin' | 'student';
  loginTime?: string;
};

export default function App() {
  const [user, setUser] = useState<User | null>(null);

  const handleLogin = (userData: User) => {
    const userWithLoginTime = {
      ...userData,
      loginTime: new Date().toISOString()
    };
    setUser(userWithLoginTime);
    localStorage.setItem('user', JSON.stringify(userWithLoginTime));
  };

  const handleLogout = () => {
    const logoutTime = new Date().toISOString();
    const loginTime = user?.loginTime;
    
    if (loginTime) {
      const duration = Math.floor((new Date(logoutTime).getTime() - new Date(loginTime).getTime()) / 1000 / 60);
      alert(`تم تسجيل خروجك بنجاح\nمدة الجلسة: ${duration} دقيقة`);
    }
    
    setUser(null);
    localStorage.removeItem('user');
  };

  // تحميل بيانات المستخدم عند بدء التطبيق
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // تسجيل الخروج التلقائي عند إغلاق النافذة
  useEffect(() => {
    const handleBeforeUnload = () => {
      if (user) {
        const logoutTime = new Date().toISOString();
        // يمكن حفظ بيانات الخروج في قاعدة البيانات هنا
        console.log('تسجيل خروج تلقائي:', logoutTime);
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [user]);

  // عرض صفحة تسجيل الدخول
  if (!user) {
    return <LoginForm onLogin={handleLogin} />;
  }

  if (user.role === 'student') {
    return <StudentDashboard user={user} onLogout={handleLogout} />;
  }

  if (user.role === 'admin') {
    return <AdminDashboard user={user} onLogout={handleLogout} />;
  }

  return null;
}