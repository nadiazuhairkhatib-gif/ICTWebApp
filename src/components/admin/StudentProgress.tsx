import { useState } from 'react';
import { Search, TrendingUp, TrendingDown, Award, Clock } from 'lucide-react';

type StudentProgress = {
  id: string;
  name: string;
  courseName: string;
  progress: number;
  completedLessons: number;
  totalLessons: number;
  lastActivity: string;
  assignmentsSubmitted: number;
  totalAssignments: number;
  quizAverage: number;
  trend: 'up' | 'down' | 'stable';
};

export function StudentProgress() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  const progressData: StudentProgress[] = [
    {
      id: '1',
      name: 'أحمد محمد',
      courseName: 'تطوير الويب الكامل',
      progress: 85,
      completedLessons: 10,
      totalLessons: 12,
      lastActivity: 'منذ ساعتين',
      assignmentsSubmitted: 4,
      totalAssignments: 5,
      quizAverage: 90,
      trend: 'up'
    },
    {
      id: '2',
      name: 'سارة علي',
      courseName: 'تصميم واجهات المستخدم',
      progress: 60,
      completedLessons: 6,
      totalLessons: 10,
      lastActivity: 'منذ 5 ساعات',
      assignmentsSubmitted: 2,
      totalAssignments: 4,
      quizAverage: 75,
      trend: 'stable'
    },
    {
      id: '3',
      name: 'محمد عبدالله',
      courseName: 'قواعد البيانات',
      progress: 95,
      completedLessons: 7,
      totalLessons: 8,
      lastActivity: 'منذ ساعة',
      assignmentsSubmitted: 5,
      totalAssignments: 5,
      quizAverage: 92,
      trend: 'up'
    },
    {
      id: '4',
      name: 'فاطمة حسن',
      courseName: 'البرمجة بلغة Python',
      progress: 40,
      completedLessons: 6,
      totalLessons: 15,
      lastActivity: 'منذ يومين',
      assignmentsSubmitted: 1,
      totalAssignments: 3,
      quizAverage: 65,
      trend: 'down'
    }
  ];

  const filteredProgress = progressData.filter(item => {
    const matchesSearch = item.name.includes(searchTerm) || item.courseName.includes(searchTerm);
    if (selectedFilter === 'all') return matchesSearch;
    if (selectedFilter === 'high' && item.progress >= 70) return matchesSearch;
    if (selectedFilter === 'medium' && item.progress >= 40 && item.progress < 70) return matchesSearch;
    if (selectedFilter === 'low' && item.progress < 40) return matchesSearch;
    return false;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-gray-900 mb-2">متابعة الإنجاز</h1>
        <p className="text-gray-600">تتبع تقدم المتدربين في الكورسات</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600 text-sm">معدل الإنجاز</span>
            <TrendingUp className="w-5 h-5 text-primary" />
          </div>
          <p className="text-gray-900">70%</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600 text-sm">المتدربين المتفوقين</span>
            <Award className="w-5 h-5 text-red-600" />
          </div>
          <p className="text-gray-900">45</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600 text-sm">متوسط الدرجات</span>
            <TrendingUp className="w-5 h-5 text-primary" />
          </div>
          <p className="text-gray-900">82%</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600 text-sm">يحتاجون دعم</span>
            <TrendingDown className="w-5 h-5 text-red-600" />
          </div>
          <p className="text-gray-900">12</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="البحث عن متدرب أو كورس..."
              className="w-full pr-12 pl-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setSelectedFilter('all')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedFilter === 'all'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              الكل
            </button>
            <button
              onClick={() => setSelectedFilter('high')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedFilter === 'high'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              متميز (&gt;70%)
            </button>
            <button
              onClick={() => setSelectedFilter('medium')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedFilter === 'medium'
                  ? 'bg-yellow-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              جيد (40-70%)
            </button>
            <button
              onClick={() => setSelectedFilter('low')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedFilter === 'low'
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              يحتاج دعم (&lt;40%)
            </button>
          </div>
        </div>
      </div>

      {/* Progress Cards */}
      <div className="space-y-4">
        {filteredProgress.map((item) => (
          <div key={item.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                  <span className="text-primary">{item.name.charAt(0)}</span>
                </div>
                <div>
                  <h3 className="text-gray-900 mb-1">{item.name}</h3>
                  <p className="text-gray-600 text-sm">{item.courseName}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-500 text-xs">{item.lastActivity}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {item.trend === 'up' && <TrendingUp className="w-5 h-5 text-green-600" />}
                {item.trend === 'down' && <TrendingDown className="w-5 h-5 text-red-600" />}
                <span className={`text-2xl ${
                  item.progress >= 70 ? 'text-green-600' :
                  item.progress >= 40 ? 'text-yellow-600' :
                  'text-red-600'
                }`}>
                  {item.progress}%
                </span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-4">
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className={`h-3 rounded-full transition-all ${
                    item.progress >= 70 ? 'bg-primary' :
                    item.progress >= 40 ? 'bg-red-600' :
                    'bg-red-700'
                  }`}
                  style={{ width: `${item.progress}%` }}
                />
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-gray-600 mb-1">الدروس</p>
                <p className="text-gray-900">{item.completedLessons}/{item.totalLessons}</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-gray-600 mb-1">المهمات</p>
                <p className="text-gray-900">{item.assignmentsSubmitted}/{item.totalAssignments}</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-gray-600 mb-1">معدل الاختبارات</p>
                <p className="text-gray-900">{item.quizAverage}%</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}