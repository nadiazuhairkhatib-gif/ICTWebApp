import { useState } from 'react';
import { Download, Eye, Search } from 'lucide-react';

type StudentReport = {
  id: string;
  name: string;
  attendanceRate: number;
  tasksRate: number;
  evaluationRate: number;
  overallProgress: number;
  notes: string[];
};

type StudentReportsProps = {
  courseId: string;
};

export function StudentReports({ courseId }: StudentReportsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<StudentReport | null>(null);

  const reports: StudentReport[] = [
    {
      id: '1',
      name: 'فاطمة أحمد',
      attendanceRate: 100,
      tasksRate: 95,
      evaluationRate: 100,
      overallProgress: 98,
      notes: ['أداء ممتاز', 'ملتزمة بالحضور', 'تفاعل جيد']
    },
    {
      id: '2',
      name: 'سارة محمد',
      attendanceRate: 90,
      tasksRate: 85,
      evaluationRate: 90,
      overallProgress: 88,
      notes: ['أداء جيد', 'تحتاج تحسين في المهام']
    },
    {
      id: '3',
      name: 'نور علي',
      attendanceRate: 70,
      tasksRate: 60,
      evaluationRate: 65,
      overallProgress: 65,
      notes: ['تحتاج دعم إضافي', 'غيابات متكررة']
    },
    {
      id: '4',
      name: 'ريم خالد',
      attendanceRate: 85,
      tasksRate: 80,
      evaluationRate: 85,
      overallProgress: 83,
      notes: ['أداء جيد', 'ملتزمة']
    },
    {
      id: '5',
      name: 'مريم حسن',
      attendanceRate: 75,
      tasksRate: 70,
      evaluationRate: 70,
      overallProgress: 72,
      notes: ['تحتاج تحفيز', 'أداء متوسط']
    }
  ];

  const filteredReports = reports.filter(r =>
    r.name.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      {/* Search */}
      <div className="relative">
        <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="البحث عن متدربة..."
          className="w-full pr-12 pl-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
        />
      </div>

      {/* Reports Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-right text-gray-700">المتدربة</th>
              <th className="px-6 py-3 text-center text-gray-700">الحضور</th>
              <th className="px-6 py-3 text-center text-gray-700">المهام</th>
              <th className="px-6 py-3 text-center text-gray-700">التقييم</th>
              <th className="px-6 py-3 text-center text-gray-700">التقدم الكلي</th>
              <th className="px-6 py-3 text-center text-gray-700">الإجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredReports.map((report) => (
              <tr key={report.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                      <span className="text-primary">{report.name.charAt(0)}</span>
                    </div>
                    <span className="text-gray-900">{report.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-center">
                  <span className={`${report.attendanceRate >= 80 ? 'text-green-600' : 'text-orange-600'}`}>
                    {report.attendanceRate}%
                  </span>
                </td>
                <td className="px-6 py-4 text-center">
                  <span className={`${report.tasksRate >= 80 ? 'text-green-600' : 'text-orange-600'}`}>
                    {report.tasksRate}%
                  </span>
                </td>
                <td className="px-6 py-4 text-center">
                  <span className={`${report.evaluationRate >= 80 ? 'text-green-600' : 'text-orange-600'}`}>
                    {report.evaluationRate}%
                  </span>
                </td>
                <td className="px-6 py-4 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-16 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full"
                        style={{ width: `${report.overallProgress}%` }}
                      />
                    </div>
                    <span className="text-primary">{report.overallProgress}%</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-center gap-2">
                    <button
                      onClick={() => setSelectedStudent(report)}
                      className="p-2 text-primary hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-primary hover:bg-red-50 rounded-lg transition-colors">
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Student Detail Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-gray-900">تقرير تفصيلي - {selectedStudent.name}</h3>
            </div>
            <div className="p-6 space-y-6">
              {/* Progress Bars */}
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <p className="text-gray-600 text-sm mb-2">الحضور</p>
                  <p className="text-2xl text-primary">{selectedStudent.attendanceRate}%</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <p className="text-gray-600 text-sm mb-2">المهام</p>
                  <p className="text-2xl text-primary">{selectedStudent.tasksRate}%</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <p className="text-gray-600 text-sm mb-2">التقييم</p>
                  <p className="text-2xl text-primary">{selectedStudent.evaluationRate}%</p>
                </div>
              </div>

              {/* Overall Progress */}
              <div>
                <h4 className="text-gray-900 mb-3">التقدم الكلي</h4>
                <div className="flex items-center gap-3">
                  <div className="flex-1 bg-gray-200 rounded-full h-4">
                    <div
                      className="bg-primary h-4 rounded-full"
                      style={{ width: `${selectedStudent.overallProgress}%` }}
                    />
                  </div>
                  <span className="text-primary">{selectedStudent.overallProgress}%</span>
                </div>
              </div>

              {/* Notes */}
              <div>
                <h4 className="text-gray-900 mb-3">الملاحظات</h4>
                <div className="space-y-2">
                  {selectedStudent.notes.map((note, index) => (
                    <div key={index} className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <p className="text-gray-700 text-sm">{note}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-4 border-t border-gray-200">
                <button className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-red-800">
                  <Download className="w-4 h-4" />
                  <span>تصدير PDF</span>
                </button>
                <button
                  onClick={() => setSelectedStudent(null)}
                  className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                >
                  إغلاق
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
