import { useState } from 'react';
import { User, Briefcase, Link as LinkIcon, DollarSign, Plus, Edit2, Trash2 } from 'lucide-react';

type WorkExperience = {
  id: string;
  jobTitle: string;
  company: string;
  startDate: string;
  endDate: string;
  description: string;
  salary: string;
  salaryType: 'monthly' | 'weekly' | 'project';
};

type PlatformLink = {
  id: string;
  name: string;
  url: string;
};

export function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  
  // معلومات شخصية
  const [fullName, setFullName] = useState('أحمد محمد');
  const [email, setEmail] = useState('ahmad@example.com');
  const [phone, setPhone] = useState('+966 50 123 4567');
  const [bio, setBio] = useState('مطور ويب متحمس ومهتم بتعلم التقنيات الحديثة');

  // خبرات العمل
  const [workExperiences, setWorkExperiences] = useState<WorkExperience[]>([
    {
      id: '1',
      jobTitle: 'مطور ويب',
      company: 'شركة التقنية',
      startDate: '2023-01',
      endDate: '2024-01',
      description: 'تطوير تطبيقات ويب باستخدام React و Node.js',
      salary: '5000',
      salaryType: 'monthly'
    }
  ]);

  // روابط المنصات
  const [platformLinks, setPlatformLinks] = useState<PlatformLink[]>([
    { id: '1', name: 'GitHub', url: 'https://github.com/username' },
    { id: '2', name: 'LinkedIn', url: 'https://linkedin.com/in/username' }
  ]);

  const [showAddWork, setShowAddWork] = useState(false);
  const [showAddPlatform, setShowAddPlatform] = useState(false);

  const addWorkExperience = (work: Omit<WorkExperience, 'id'>) => {
    setWorkExperiences([...workExperiences, { ...work, id: Date.now().toString() }]);
    setShowAddWork(false);
  };

  const deleteWorkExperience = (id: string) => {
    setWorkExperiences(workExperiences.filter(w => w.id !== id));
  };

  const addPlatformLink = (platform: Omit<PlatformLink, 'id'>) => {
    setPlatformLinks([...platformLinks, { ...platform, id: Date.now().toString() }]);
    setShowAddPlatform(false);
  };

  const deletePlatformLink = (id: string) => {
    setPlatformLinks(platformLinks.filter(p => p.id !== id));
  };

  const getSalaryTypeLabel = (type: string) => {
    switch (type) {
      case 'monthly': return 'شهري';
      case 'weekly': return 'أسبوعي';
      case 'project': return 'لكل مشروع';
      default: return '';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-gray-900">الملف الشخصي</h1>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-red-800 transition-colors"
        >
          <Edit2 className="w-4 h-4" />
          <span>{isEditing ? 'حفظ' : 'تعديل'}</span>
        </button>
      </div>

      {/* Personal Information */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <User className="w-5 h-5 text-green-600" />
          <h2 className="text-gray-900">المعلومات الشخصية</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-gray-700 mb-2">الاسم الكامل</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              disabled={!isEditing}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent disabled:bg-gray-50"
            />
          </div>
          
          <div>
            <label className="block text-gray-700 mb-2">البريد الإلكتروني</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={!isEditing}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent disabled:bg-gray-50"
            />
          </div>
          
          <div>
            <label className="block text-gray-700 mb-2">رقم الهاتف</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              disabled={!isEditing}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent disabled:bg-gray-50"
            />
          </div>
          
          <div className="md:col-span-2">
            <label className="block text-gray-700 mb-2">نبذة عني</label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              disabled={!isEditing}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent disabled:bg-gray-50"
            />
          </div>
        </div>
      </div>

      {/* Work Experience */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Briefcase className="w-5 h-5 text-primary" />
            <h2 className="text-gray-900">خبرات العمل</h2>
          </div>
          <button
            onClick={() => setShowAddWork(true)}
            className="flex items-center gap-2 px-4 py-2 text-primary border border-primary rounded-lg hover:bg-red-50 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>إضافة خبرة</span>
          </button>
        </div>

        <div className="space-y-4">
          {workExperiences.map((work) => (
            <div key={work.id} className="p-4 border border-gray-200 rounded-lg">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="text-gray-900">{work.jobTitle}</h3>
                  <p className="text-gray-600 text-sm">{work.company}</p>
                </div>
                <button
                  onClick={() => deleteWorkExperience(work.id)}
                  className="text-red-600 hover:bg-red-50 p-2 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <p className="text-gray-600 text-sm mb-2">{work.description}</p>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span>{work.startDate} - {work.endDate}</span>
                <span className="flex items-center gap-1">
                  <DollarSign className="w-4 h-4" />
                  {work.salary} ريال ({getSalaryTypeLabel(work.salaryType)})
                </span>
              </div>
            </div>
          ))}
        </div>

        {showAddWork && (
          <AddWorkForm onAdd={addWorkExperience} onCancel={() => setShowAddWork(false)} />
        )}
      </div>

      {/* Platform Links */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <LinkIcon className="w-5 h-5 text-green-600" />
            <h2 className="text-gray-900">روابط المنصات</h2>
          </div>
          <button
            onClick={() => setShowAddPlatform(true)}
            className="flex items-center gap-2 px-4 py-2 text-green-600 border border-green-600 rounded-lg hover:bg-green-50 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>إضافة رابط</span>
          </button>
        </div>

        <div className="space-y-3">
          {platformLinks.map((platform) => (
            <div key={platform.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div>
                <h3 className="text-gray-900">{platform.name}</h3>
                <a href={platform.url} target="_blank" rel="noopener noreferrer" className="text-primary text-sm hover:underline">
                  {platform.url}
                </a>
              </div>
              <button
                onClick={() => deletePlatformLink(platform.id)}
                className="text-red-600 hover:bg-red-50 p-2 rounded-lg transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {showAddPlatform && (
          <AddPlatformForm onAdd={addPlatformLink} onCancel={() => setShowAddPlatform(false)} />
        )}
      </div>
    </div>
  );
}

// Form Components
function AddWorkForm({ onAdd, onCancel }: { onAdd: (work: Omit<WorkExperience, 'id'>) => void; onCancel: () => void }) {
  const [formData, setFormData] = useState({
    jobTitle: '',
    company: '',
    startDate: '',
    endDate: '',
    description: '',
    salary: '',
    salaryType: 'monthly' as const
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4 p-4 bg-gray-50 rounded-lg space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          type="text"
          placeholder="المسمى الوظيفي"
          value={formData.jobTitle}
          onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
          required
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
        />
        <input
          type="text"
          placeholder="اسم الشركة"
          value={formData.company}
          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
          required
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
        />
        <input
          type="month"
          placeholder="تاريخ البداية"
          value={formData.startDate}
          onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
          required
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
        />
        <input
          type="month"
          placeholder="تاريخ النهاية"
          value={formData.endDate}
          onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
          required
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
        />
        <input
          type="number"
          placeholder="الراتب"
          value={formData.salary}
          onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
          required
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
        />
        <select
          value={formData.salaryType}
          onChange={(e) => setFormData({ ...formData, salaryType: e.target.value as any })}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
        >
          <option value="monthly">شهري</option>
          <option value="weekly">أسبوعي</option>
          <option value="project">لكل مشروع</option>
        </select>
      </div>
      <textarea
        placeholder="وصف المهام"
        value={formData.description}
        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        required
        rows={3}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
      />
      <div className="flex gap-2">
        <button type="submit" className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-red-800">
          إضافة
        </button>
        <button type="button" onClick={onCancel} className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300">
          إلغاء
        </button>
      </div>
    </form>
  );
}

function AddPlatformForm({ onAdd, onCancel }: { onAdd: (platform: Omit<PlatformLink, 'id'>) => void; onCancel: () => void }) {
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd({ name, url });
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4 p-4 bg-gray-50 rounded-lg space-y-4">
      <input
        type="text"
        placeholder="اسم المنصة (مثال: GitHub)"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
      />
      <input
        type="url"
        placeholder="رابط الملف الشخصي"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        required
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
      />
      <div className="flex gap-2">
        <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
          إضافة
        </button>
        <button type="button" onClick={onCancel} className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300">
          إلغاء
        </button>
      </div>
    </form>
  );
}