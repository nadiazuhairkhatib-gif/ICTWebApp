import { useState } from 'react';
import { CheckCircle2, XCircle, Save, MessageSquare } from 'lucide-react';

type Student = {
  id: string;
  name: string;
  attended: boolean | null;
  note: string;
};

type AttendanceManagementProps = {
  courseId: string;
};

export function AttendanceManagement({ courseId }: AttendanceManagementProps) {
  const [selectedSession, setSelectedSession] = useState('1');
  const [students, setStudents] = useState<Student[]>([
    { id: '1', name: 'فاطمة أحمد', attended: true, note: '' },
    { id: '2', name: 'سارة محمد', attended: true, note: '' },
    { id: '3', name: 'نور علي', attended: false, note: 'عذر مرضي' },
    { id: '4', name: 'ريم خالد', attended: true, note: '' },
    { id: '5', name: 'مريم حسن', attended: null, note: '' }
  ]);

  const sessions = Array.from({ length: 12 }, (_, i) => ({
    id: String(i + 1),
    number: i + 1,
    date: `2024-11-${20 + i}`
  }));

  const toggleAttendance = (studentId: string, status: boolean) => {
    setStudents(students.map(s =>
      s.id === studentId ? { ...s, attended: status } : s
    ));
  };

  const updateNote = (studentId: string, note: string) => {
    setStudents(students.map(s =>
      s.id === studentId ? { ...s, note } : s
    ));
  };

  const handleSave = () => {
    alert('تم حفظ بيانات الحضور بنجاح');
  };

  const attendedCount = students.filter(s => s.attended === true).length;
  const absentCount = students.filter(s => s.attended === false).length;

  return (
    <div className="space-y-6">
      {/* Session Selector */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-gray-900 mb-2">اختر الجلسة</h3>
          <select
            value={selectedSession}
            onChange={(e) => setSelectedSession(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            {sessions.map((session) => (
              <option key={session.id} value={session.id}>
                الجلسة {session.number} - {session.date}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-center px-4 py-2 bg-green-50 rounded-lg">
            <p className="text-green-700">حضر: {attendedCount}</p>
          </div>
          <div className="text-center px-4 py-2 bg-red-50 rounded-lg">
            <p className="text-red-700">غائب: {absentCount}</p>
          </div>
        </div>
      </div>

      {/* Students Table */}
      <div className="bg-gray-50 rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-right text-gray-700">المتدربة</th>
              <th className="px-6 py-3 text-center text-gray-700">الحضور</th>
              <th className="px-6 py-3 text-right text-gray-700">ملاحظات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {students.map((student) => (
              <tr key={student.id} className="bg-white hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                      <span className="text-primary">{student.name.charAt(0)}</span>
                    </div>
                    <span className="text-gray-900">{student.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-center gap-2">
                    <button
                      onClick={() => toggleAttendance(student.id, true)}
                      className={`p-2 rounded-lg transition-colors ${
                        student.attended === true
                          ? 'bg-green-100 text-green-700'
                          : 'bg-gray-100 text-gray-400 hover:bg-green-50'
                      }`}
                    >
                      <CheckCircle2 className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => toggleAttendance(student.id, false)}
                      className={`p-2 rounded-lg transition-colors ${
                        student.attended === false
                          ? 'bg-red-100 text-red-700'
                          : 'bg-gray-100 text-gray-400 hover:bg-red-50'
                      }`}
                    >
                      <XCircle className="w-5 h-5" />
                    </button>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={student.note}
                      onChange={(e) => updateNote(student.id, e.target.value)}
                      placeholder="أضف ملاحظة..."
                      className="flex-1 px-3 py-1 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-red-800 transition-colors"
        >
          <Save className="w-5 h-5" />
          <span>حفظ الحضور</span>
        </button>
      </div>
    </div>
  );
}
