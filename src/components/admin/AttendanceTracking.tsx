import { useState } from 'react';
import { Calendar as CalendarIcon, Check, X, Clock, Download } from 'lucide-react';

type AttendanceRecord = {
  id: string;
  studentName: string;
  date: string;
  loginTime: string;
  logoutTime: string;
  duration: number;
  status: 'present' | 'absent' | 'late';
};

export function AttendanceTracking() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().slice(0, 7));

  const attendanceData: AttendanceRecord[] = [
    {
      id: '1',
      studentName: 'أحمد محمد',
      date: '2024-11-24',
      loginTime: '09:05',
      logoutTime: '14:30',
      duration: 325,
      status: 'present'
    },
    {
      id: '2',
      studentName: 'سارة علي',
      date: '2024-11-24',
      loginTime: '09:00',
      logoutTime: '14:00',
      duration: 300,
      status: 'present'
    },
    {
      id: '3',
      studentName: 'محمد عبدالله',
      date: '2024-11-24',
      loginTime: '09:30',
      logoutTime: '15:00',
      duration: 330,
      status: 'late'
    },
    {
      id: '4',
      studentName: 'فاطمة حسن',
      date: '2024-11-24',
      loginTime: '-',
      logoutTime: '-',
      duration: 0,
      status: 'absent'
    }
  ];

  const monthlyStats = {
    totalDays: 20,
    presentDays: 17,
    absentDays: 2,
    lateDays: 1,
    attendanceRate: 85
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}س ${mins}د`;
  };

  const filteredAttendance = attendanceData.filter(record => record.date === selectedDate);

  const stats = [
    { icon: CalendarIcon, label: 'أيام التدريب', value: '20', change: '+12', color: 'bg-primary' },
    { icon: Check, label: 'الحضور', value: '17', change: '+3', color: 'bg-red-700' },
    { icon: X, label: 'الغياب', value: '2', change: '+5%', color: 'bg-red-600' },
    { icon: Clock, label: 'التأخير', value: '1', change: '-2%', color: 'bg-red-800' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-gray-900 mb-2">الحضور والغياب</h1>
        <p className="text-gray-600">متابعة حضور وغياب المتدربين</p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
            <div className="flex items-center gap-2 mb-2">
              <stat.icon className="w-5 h-5 text-blue-600" />
              <span className="text-gray-600 text-sm">{stat.label}</span>
            </div>
            <p className="text-gray-900">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Date Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <label className="block text-gray-700 mb-2 text-sm">اختر اليوم</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
            />
          </div>
          <div className="flex-1">
            <label className="block text-gray-700 mb-2 text-sm">اختر الشهر</label>
            <input
              type="month"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
            />
          </div>
          <div className="flex items-end">
            <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-red-800 transition-colors">
              <Download className="w-4 h-4" />
              <span>تصدير التقرير</span>
            </button>
          </div>
        </div>
      </div>

      {/* Attendance Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-gray-900">سجل الحضور - {selectedDate}</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-right text-gray-700">المتدرب</th>
                <th className="px-6 py-3 text-right text-gray-700">وقت الدخول</th>
                <th className="px-6 py-3 text-right text-gray-700">وقت الخروج</th>
                <th className="px-6 py-3 text-right text-gray-700">مدة الجلسة</th>
                <th className="px-6 py-3 text-right text-gray-700">الحالة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredAttendance.map((record) => (
                <tr key={record.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                        <span className="text-indigo-700">{record.studentName.charAt(0)}</span>
                      </div>
                      <span className="text-gray-900">{record.studentName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-900">{record.loginTime}</td>
                  <td className="px-6 py-4 text-gray-900">{record.logoutTime}</td>
                  <td className="px-6 py-4 text-gray-900">
                    {record.duration > 0 ? formatDuration(record.duration) : '-'}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm ${
                      record.status === 'present' ? 'bg-green-100 text-green-700' :
                      record.status === 'late' ? 'bg-orange-100 text-orange-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {record.status === 'present' && <Check className="w-4 h-4" />}
                      {record.status === 'late' && <Clock className="w-4 h-4" />}
                      {record.status === 'absent' && <X className="w-4 h-4" />}
                      {record.status === 'present' ? 'حاضر' :
                       record.status === 'late' ? 'متأخر' : 'غائب'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Monthly Overview */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-gray-900 mb-4">نظرة عامة على الشهر</h2>
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-700">نسبة الحضور</span>
              <span className="text-primary">{monthlyStats.attendanceRate}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-primary h-3 rounded-full"
                style={{ width: `${monthlyStats.attendanceRate}%` }}
              />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <p className="text-primary mb-1">حضور</p>
              <p className="text-gray-900">{monthlyStats.presentDays} يوم</p>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <p className="text-red-700 mb-1">تأخير</p>
              <p className="text-gray-900">{monthlyStats.lateDays} يوم</p>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <p className="text-red-700 mb-1">غياب</p>
              <p className="text-gray-900">{monthlyStats.absentDays} يوم</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}