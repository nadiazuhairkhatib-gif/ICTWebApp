import { useState } from 'react';
import { DollarSign, TrendingUp, Briefcase, Search, Eye } from 'lucide-react';

type StudentEconomicData = {
  id: string;
  name: string;
  currentJob: string;
  company: string;
  salary: number;
  salaryType: 'monthly' | 'weekly' | 'project';
  totalExperience: number;
  previousJobs: number;
  status: 'employed' | 'unemployed' | 'freelance';
  lastUpdate: string;
};

export function EconomicStatus() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<'all' | 'employed' | 'unemployed' | 'freelance'>('all');

  const economicData: StudentEconomicData[] = [
    {
      id: '1',
      name: 'أحمد محمد',
      currentJob: 'مطور ويب',
      company: 'شركة التقنية',
      salary: 8000,
      salaryType: 'monthly',
      totalExperience: 2,
      previousJobs: 2,
      status: 'employed',
      lastUpdate: '2024-11-20'
    },
    {
      id: '2',
      name: 'سارة علي',
      currentJob: 'مصممة UI/UX',
      company: 'استوديو التصميم',
      salary: 7500,
      salaryType: 'monthly',
      totalExperience: 1.5,
      previousJobs: 1,
      status: 'employed',
      lastUpdate: '2024-11-15'
    },
    {
      id: '3',
      name: 'محمد عبدالله',
      currentJob: 'مطور مستقل',
      company: 'عمل حر',
      salary: 3000,
      salaryType: 'project',
      totalExperience: 3,
      previousJobs: 5,
      status: 'freelance',
      lastUpdate: '2024-11-22'
    },
    {
      id: '4',
      name: 'فاطمة حسن',
      currentJob: '-',
      company: '-',
      salary: 0,
      salaryType: 'monthly',
      totalExperience: 0,
      previousJobs: 0,
      status: 'unemployed',
      lastUpdate: '2024-11-10'
    }
  ];

  const getSalaryTypeLabel = (type: string) => {
    switch (type) {
      case 'monthly': return 'شهري';
      case 'weekly': return 'أسبوعي';
      case 'project': return 'لكل مشروع';
      default: return '';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'employed': return 'موظف';
      case 'unemployed': return 'يبحث عن عمل';
      case 'freelance': return 'عمل حر';
      default: return '';
    }
  };

  const filteredData = economicData.filter(item => {
    const matchesSearch = item.name.includes(searchTerm) || item.currentJob.includes(searchTerm);
    if (selectedStatus === 'all') return matchesSearch;
    return matchesSearch && item.status === selectedStatus;
  });

  // Statistics
  const stats = {
    employed: economicData.filter(s => s.status === 'employed').length,
    unemployed: economicData.filter(s => s.status === 'unemployed').length,
    freelance: economicData.filter(s => s.status === 'freelance').length,
    averageSalary: Math.round(
      economicData.filter(s => s.status === 'employed')
        .reduce((sum, s) => sum + s.salary, 0) / 
      economicData.filter(s => s.status === 'employed').length
    )
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-gray-900 mb-2">الوضع الاقتصادي</h1>
        <p className="text-gray-600">متابعة الوضع الوظيفي والاقتصادي للمتدربين</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center gap-2 mb-2">
            <Briefcase className="w-5 h-5 text-primary" />
            <span className="text-gray-600 text-sm">موظفون</span>
          </div>
          <p className="text-gray-900 mb-1">{stats.employed}</p>
          <p className="text-gray-500 text-xs">من إجمالي المتدربين</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            <span className="text-gray-600 text-sm">عمل حر</span>
          </div>
          <p className="text-gray-900 mb-1">{stats.freelance}</p>
          <p className="text-gray-500 text-xs">مستقلون</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center gap-2 mb-2">
            <Search className="w-5 h-5 text-red-600" />
            <span className="text-gray-600 text-sm">يبحثون عن عمل</span>
          </div>
          <p className="text-gray-900 mb-1">{stats.unemployed}</p>
          <p className="text-gray-500 text-xs">بدون وظيفة حالياً</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="w-5 h-5 text-primary" />
            <span className="text-gray-600 text-sm">متوسط الراتب</span>
          </div>
          <p className="text-gray-900 mb-1">{stats.averageSalary.toLocaleString()} ريال</p>
          <p className="text-gray-500 text-xs">شهرياً</p>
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
              placeholder="البحث عن متدرب..."
              className="w-full pr-12 pl-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setSelectedStatus('all')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedStatus === 'all'
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              الكل
            </button>
            <button
              onClick={() => setSelectedStatus('employed')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedStatus === 'employed'
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              موظفون
            </button>
            <button
              onClick={() => setSelectedStatus('freelance')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedStatus === 'freelance'
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              عمل حر
            </button>
            <button
              onClick={() => setSelectedStatus('unemployed')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedStatus === 'unemployed'
                  ? 'bg-red-700 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              يبحثون
            </button>
          </div>
        </div>
      </div>

      {/* Economic Data Cards */}
      <div className="space-y-4">
        {filteredData.map((student) => (
          <div key={student.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                  <span className="text-primary">{student.name.charAt(0)}</span>
                </div>
                <div>
                  <h3 className="text-gray-900 mb-1">{student.name}</h3>
                  <span className={`inline-flex px-3 py-1 rounded-full text-sm ${
                    student.status === 'employed' ? 'bg-red-100 text-primary' :
                    student.status === 'freelance' ? 'bg-red-100 text-red-700' :
                    'bg-red-100 text-red-600'
                  }`}>
                    {getStatusLabel(student.status)}
                  </span>
                </div>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 text-primary border border-primary rounded-lg hover:bg-red-50 transition-colors">
                <Eye className="w-4 h-4" />
                <span>عرض التفاصيل</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-gray-600 text-sm mb-1">الوظيفة الحالية</p>
                <p className="text-gray-900">{student.currentJob || '-'}</p>
                <p className="text-gray-600 text-sm mt-1">{student.company || '-'}</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-gray-600 text-sm mb-1">الراتب</p>
                <p className="text-gray-900">
                  {student.salary > 0 ? `${student.salary.toLocaleString()} ريال` : '-'}
                </p>
                <p className="text-gray-600 text-sm mt-1">
                  {student.salary > 0 ? getSalaryTypeLabel(student.salaryType) : '-'}
                </p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-gray-600 text-sm mb-1">سنوات الخبرة</p>
                <p className="text-gray-900">{student.totalExperience} سنة</p>
                <p className="text-gray-600 text-sm mt-1">{student.previousJobs} وظائف سابقة</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-gray-600 text-sm mb-1">آخر تحديث</p>
                <p className="text-gray-900">{student.lastUpdate}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}