import { useState } from 'react';
import { UserCircle2, GraduationCap, Mail, Lock, LogIn } from 'lucide-react';
import type { User } from '../App';

type UserRole = 'admin' | 'student' | null;

type LoginFormProps = {
  onLogin: (user: User) => void;
};

export function LoginForm({ onLogin }: LoginFormProps) {
  const [selectedRole, setSelectedRole] = useState<UserRole>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // محاكاة عملية تسجيل الدخول
    setTimeout(() => {
      if (selectedRole) {
        onLogin({
          id: Math.random().toString(36).substr(2, 9),
          email,
          role: selectedRole
        });
      }
      setIsLoading(false);
    }, 1000);
  };

  const resetForm = () => {
    setSelectedRole(null);
    setEmail('');
    setPassword('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100 flex items-center justify-center p-4" dir="rtl">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-full mb-4">
            <GraduationCap className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-primary mb-2">البوابة الإلكترونية الخاصة بحاضنة تكنولوجيا المعلومات  </h1>
          <p className="text-gray-600">قم بتسجيل الدخول للوصول إلى حسابك</p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {!selectedRole ? (
            // Role Selection
            <div className="space-y-4">
              <h2 className="text-gray-900 mb-6 text-center">اختر نوع الحساب</h2>
              
              <button
                onClick={() => setSelectedRole('admin')}
                className="w-full p-6 border-2 border-gray-200 rounded-xl hover:border-primary hover:bg-red-50 transition-all duration-200 group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center group-hover:bg-red-200 transition-colors">
                    <UserCircle2 className="w-7 h-7 text-primary" />
                  </div>
                  <div className="text-right flex-1">
                    <h3 className="text-gray-900 mb-1">أدمن</h3>
                    <p className="text-gray-500 text-sm">إدارة النظام والمستخدمين</p>
                  </div>
                </div>
              </button>

              <button
                onClick={() => setSelectedRole('student')}
                className="w-full p-6 border-2 border-gray-200 rounded-xl hover:border-primary hover:bg-red-50 transition-all duration-200 group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center group-hover:bg-red-200 transition-colors">
                    <GraduationCap className="w-7 h-7 text-primary" />
                  </div>
                  <div className="text-right flex-1">
                    <h3 className="text-gray-900 mb-1">متدرب</h3>
                    <p className="text-gray-500 text-sm">الوصول إلى الدورات </p>
                  </div>
                </div>
              </button>
            </div>
          ) : (
            // Login Form
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-gray-900">
                  تسجيل الدخول كـ {selectedRole === 'admin' ? 'أدمن' : 'متدرب'}
                </h2>
                <button
                  onClick={resetForm}
                  className="text-primary hover:text-red-800 text-sm"
                >
                  تغيير
                </button>
              </div>

              <form onSubmit={handleLogin} className="space-y-5">
                {/* Email Input */}
                <div>
                  <label htmlFor="email" className="block text-gray-700 mb-2">
                    البريد الإلكتروني
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      id="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                      placeholder="example@email.com"
                    />
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  </div>
                </div>

                {/* Password Input */}
                <div>
                  <label htmlFor="password" className="block text-gray-700 mb-2">
                    كلمة المرور
                  </label>
                  <div className="relative">
                    <input
                      type="password"
                      id="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                      placeholder="••••••••"
                    />
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  </div>
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                    />
                    <span className="text-gray-700 text-sm">تذكرني</span>
                  </label>
                  <a href="#" className="text-primary hover:text-red-800 text-sm">
                    نسيت كلمة المرور؟
                  </a>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className={`w-full py-3 px-4 rounded-lg text-white transition-all duration-200 flex items-center justify-center gap-2 bg-primary hover:bg-red-800 ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
                >
                  {isLoading ? (
                    <span>جاري تسجيل الدخول...</span>
                  ) : (
                    <>
                      <span>تسجيل الدخول</span>
                      <LogIn className="w-5 h-5" />
                    </>
                  )}
                </button>
              </form>

              {/* Sign Up Link */}
              <div className="mt-6 text-center">
                <span className="text-gray-600 text-sm">ليس لديك حساب؟ </span>
                <a href="#" className="text-primary hover:text-red-800 text-sm">
                  إنشاء حساب جديد
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-6">
          <p className="text-gray-600 text-sm">
            © 2025 منصة التعليم. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </div>
  );
}