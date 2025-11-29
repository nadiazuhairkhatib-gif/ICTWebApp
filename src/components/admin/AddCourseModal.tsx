import { useState } from 'react';
import { X, Plus } from 'lucide-react';

type AddCourseModalProps = {
  onAdd: (course: {
    name: string;
    instructor: string;
    totalSessions: number;
    description: string;
  }) => void;
  onClose: () => void;
};

export function AddCourseModal({ onAdd, onClose }: AddCourseModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    instructor: '',
    totalSessions: '',
    description: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.instructor && formData.totalSessions && formData.description) {
      onAdd({
        name: formData.name,
        instructor: formData.instructor,
        totalSessions: parseInt(formData.totalSessions),
        description: formData.description
      });
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 sticky top-0 bg-white">
          <div>
            <h2 className="text-gray-900">إضافة كورس جديد</h2>
            <p className="text-gray-600 text-sm">أدخل معلومات الكورس</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Course Name */}
          <div>
            <label className="block text-gray-900 mb-2">
              اسم الكورس <span className="text-primary">*</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="مثال: تطوير تطبيقات الويب الحديثة"
              required
            />
          </div>

          {/* Instructor */}
          <div>
            <label className="block text-gray-900 mb-2">
              اسم المدربة <span className="text-primary">*</span>
            </label>
            <input
              type="text"
              value={formData.instructor}
              onChange={(e) => setFormData({ ...formData, instructor: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="مثال: سارة محمد"
              required
            />
          </div>

          {/* Total Sessions */}
          <div>
            <label className="block text-gray-900 mb-2">
              عدد الجلسات <span className="text-primary">*</span>
            </label>
            <input
              type="number"
              min="1"
              value={formData.totalSessions}
              onChange={(e) => setFormData({ ...formData, totalSessions: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="مثال: 12"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-gray-900 mb-2">
              وصف الكورس <span className="text-primary">*</span>
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              rows={4}
              placeholder="وصف مختصر عن محتوى الكورس وأهدافه..."
              required
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4 border-t border-gray-200">
            <button
              type="submit"
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-red-800 transition-colors"
            >
              <Plus className="w-5 h-5" />
              <span>إضافة الكورس</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
            >
              إلغاء
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
