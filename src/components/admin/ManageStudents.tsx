import { useState } from 'react';
import { Search, UserPlus, Edit2, Trash2, Eye, MoreVertical } from 'lucide-react';

type Student = {
  id: string;
  name: string;
  email: string;
  phone: string;
  enrolledCourses: number;
  completedCourses: number;
  averageProgress: number;
  status: 'active' | 'inactive';
  joinDate: string;
};

export function ManageStudents() {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  const students: Student[] = [
    {
      id: '1',
      name: 'أحمد محمد',
      email: 'ahmad@example.com',
      phone: '+966 50 123 4567',
      enrolledCourses: 5,
      completedCourses: 3,
      averageProgress: 85,
      status: 'active',
      joinDate: '2024-01-15'
    },
    {
      id: '2',
      name: 'سارة علي',
      email: 'sara@example.com',
      phone: '+966 55 234 5678',
      enrolledCourses: 4,
      completedCourses: 2,
      averageProgress: 72,
      status: 'active',
      joinDate: '2024-02-10'
    },
    {
      id: '3',
      name: 'محمد عبدالله',
      email: 'mohammed@example.com',
      phone: '+966 54 345 6789',
      enrolledCourses: 6,
      completedCourses: 4,
      averageProgress: 90,
      status: 'active',
      joinDate: '2023-12-05'
    },
    {
      id: '4',
      name: 'فاطمة حسن',
      email: 'fatima@example.com',
      phone: '+966 56 456 7890',
      enrolledCourses: 3,
      completedCourses: 1,
      averageProgress: 65,
      status: 'inactive',
      joinDate: '2024-03-20'
    }
  ];

  const filteredStudents = students.filter(student =>
    student.name.includes(searchTerm) || student.email.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 mb-2">إدارة المتدربين</h1>
          <p className="text-gray-600">إدارة ومتابعة جميع المتدربين</p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
        >
          <UserPlus className="w-5 h-5" />
          <span>إضافة متدرب</span>
        </button>
      </div>

      {/* Add Student Form */}
      {showAddForm && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-gray-900 mb-4">إضافة متدرب جديد</h2>
          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 mb-2">الاسم الكامل</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="أدخل الاسم الكامل"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">البريد الإلكتروني</label>
                <input
                  type="email"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="example@email.com"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">رقم الهاتف</label>
                <input
                  type="tel"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="+966 5X XXX XXXX"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">كلمة المرور</label>
                <input
                  type="password"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="••••••••"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
              >
                إضافة المتدرب
              </button>
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
              >
                إلغاء
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Search and Filter */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        <div className="flex items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="البحث عن متدرب..."
              className="w-full pr-12 pl-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500">
            <option>جميع الحالات</option>
            <option>نشط</option>
            <option>غير نشط</option>
          </select>
        </div>
      </div>

      {/* Students Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-right text-gray-700">المتدرب</th>
                <th className="px-6 py-3 text-right text-gray-700">معلومات الاتصال</th>
                <th className="px-6 py-3 text-right text-gray-700">الكورسات</th>
                <th className="px-6 py-3 text-right text-gray-700">التقدم</th>
                <th className="px-6 py-3 text-right text-gray-700">الحالة</th>
                <th className="px-6 py-3 text-right text-gray-700">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                        <span className="text-primary">{student.name.charAt(0)}</span>
                      </div>
                      <div>
                        <p className="text-gray-900">{student.name}</p>
                        <p className="text-gray-500 text-sm">انضم: {student.joinDate}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-gray-900 text-sm">{student.email}</p>
                    <p className="text-gray-600 text-sm">{student.phone}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-gray-900">{student.completedCourses}/{student.enrolledCourses}</p>
                    <p className="text-gray-600 text-sm">مكتمل</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[100px]">
                        <div
                          className="bg-primary h-2 rounded-full"
                          style={{ width: `${student.averageProgress}%` }}
                        />
                      </div>
                      <span className="text-gray-900 text-sm">{student.averageProgress}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-3 py-1 rounded-full text-sm ${
                      student.status === 'active'
                        ? 'bg-red-100 text-primary'
                        : 'bg-gray-100 text-gray-700'
                    }`}>
                      {student.status === 'active' ? 'نشط' : 'غير نشط'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="p-2 text-primary hover:bg-red-50 rounded-lg transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-primary hover:bg-red-50 rounded-lg transition-colors">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}