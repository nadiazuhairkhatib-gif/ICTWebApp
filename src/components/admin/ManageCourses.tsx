import { useState } from 'react';
import { Search, BookPlus, Edit2, Trash2, Eye, Plus } from 'lucide-react';

type Course = {
  id: string;
  title: string;
  instructor: string;
  enrolledStudents: number;
  totalLessons: number;
  duration: string;
  status: 'active' | 'draft';
  createdDate: string;
};

export function ManageCourses() {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  const courses: Course[] = [
    {
      id: '1',
      title: 'تطوير الويب الكامل',
      instructor: 'أحمد السعيد',
      enrolledStudents: 45,
      totalLessons: 12,
      duration: '24 ساعة',
      status: 'active',
      createdDate: '2024-01-10'
    },
    {
      id: '2',
      title: 'تصميم واجهات المستخدم',
      instructor: 'سارة محمد',
      enrolledStudents: 38,
      totalLessons: 10,
      duration: '18 ساعة',
      status: 'active',
      createdDate: '2024-02-05'
    },
    {
      id: '3',
      title: 'قواعد البيانات',
      instructor: 'خالد عبدالله',
      enrolledStudents: 52,
      totalLessons: 8,
      duration: '16 ساعة',
      status: 'active',
      createdDate: '2023-12-20'
    },
    {
      id: '4',
      title: 'البرمجة بلغة Python',
      instructor: 'محمد علي',
      enrolledStudents: 0,
      totalLessons: 15,
      duration: '30 ساعة',
      status: 'draft',
      createdDate: '2024-03-15'
    }
  ];

  const filteredCourses = courses.filter(course =>
    course.title.includes(searchTerm) || course.instructor.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 mb-2">إدارة الكورسات</h1>
          <p className="text-gray-600">إنشاء وإدارة الكورسات التدريبية</p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
        >
          <BookPlus className="w-5 h-5" />
          <span>إضافة كورس</span>
        </button>
      </div>

      {/* Add Course Form */}
      {showAddForm && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-gray-900 mb-4">إضافة كورس جديد</h2>
          <form className="space-y-6">
            {/* Basic Info */}
            <div className="space-y-4">
              <h3 className="text-gray-900">المعلومات الأساسية</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-2">عنوان الكورس</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="أدخل عنوان الكورس"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">المدرب</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="اسم المدرب"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">المدة الإجمالية</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="مثال: 24 ساعة"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">الحالة</label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500">
                    <option value="draft">مسودة</option>
                    <option value="active">نشط</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-gray-700 mb-2">الوصف</label>
                <textarea
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="وصف تفصيلي عن الكورس"
                />
              </div>
            </div>

            {/* Lessons Section */}
            <div className="space-y-4 pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-gray-900">الدروس</h3>
                <button
                  type="button"
                  className="flex items-center gap-2 px-3 py-2 text-indigo-600 border border-indigo-600 rounded-lg hover:bg-indigo-50 text-sm"
                >
                  <Plus className="w-4 h-4" />
                  <span>إضافة درس</span>
                </button>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg text-center text-gray-600 text-sm">
                لم يتم إضافة دروس بعد
              </div>
            </div>

            {/* Assignments Section */}
            <div className="space-y-4 pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-gray-900">المهمات</h3>
                <button
                  type="button"
                  className="flex items-center gap-2 px-3 py-2 text-indigo-600 border border-indigo-600 rounded-lg hover:bg-indigo-50 text-sm"
                >
                  <Plus className="w-4 h-4" />
                  <span>إضافة مهمة</span>
                </button>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg text-center text-gray-600 text-sm">
                لم يتم إضافة مهمات بعد
              </div>
            </div>

            {/* Quizzes Section */}
            <div className="space-y-4 pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-gray-900">الاختبارات</h3>
                <button
                  type="button"
                  className="flex items-center gap-2 px-3 py-2 text-indigo-600 border border-indigo-600 rounded-lg hover:bg-indigo-50 text-sm"
                >
                  <Plus className="w-4 h-4" />
                  <span>إضافة اختبار</span>
                </button>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg text-center text-gray-600 text-sm">
                لم يتم إضافة اختبارات بعد
              </div>
            </div>

            <div className="flex gap-2 pt-4">
              <button
                type="submit"
                className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-red-800"
              >
                حفظ الكورس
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

      {/* Search */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        <div className="flex items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="البحث عن كورس..."
              className="w-full pr-12 pl-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500">
            <option>جميع الحالات</option>
            <option>نشط</option>
            <option>مسودة</option>
          </select>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map((course) => (
          <div key={course.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="h-32 bg-gradient-to-br from-primary to-red-800" />
            <div className="p-5">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-gray-900 flex-1">{course.title}</h3>
                <span className={`inline-flex px-2 py-1 rounded text-xs ${
                  course.status === 'active'
                    ? 'bg-red-100 text-primary'
                    : 'bg-gray-100 text-gray-700'
                }`}>
                  {course.status === 'active' ? 'نشط' : 'مسودة'}
                </span>
              </div>
              <p className="text-gray-600 text-sm mb-4">المدرب: {course.instructor}</p>
              <div className="space-y-2 text-sm text-gray-600 mb-4">
                <div className="flex items-center justify-between">
                  <span>الطلاب المسجلين</span>
                  <span className="text-gray-900">{course.enrolledStudents}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>عدد الدروس</span>
                  <span className="text-gray-900">{course.totalLessons}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>المدة</span>
                  <span className="text-gray-900">{course.duration}</span>
                </div>
              </div>
              <div className="flex gap-2 pt-4 border-t border-gray-200">
                <button className="flex-1 py-2 text-primary border border-primary rounded-lg hover:bg-red-50 transition-colors flex items-center justify-center gap-2">
                  <Eye className="w-4 h-4" />
                  <span className="text-sm">عرض</span>
                </button>
                <button className="flex-1 py-2 text-primary border border-primary rounded-lg hover:bg-red-50 transition-colors flex items-center justify-center gap-2">
                  <Edit2 className="w-4 h-4" />
                  <span className="text-sm">تعديل</span>
                </button>
                <button className="py-2 px-3 text-red-600 border border-red-600 rounded-lg hover:bg-red-50 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}