import { TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';

type WeeklyInsightsProps = {
  courseId: string;
};

export function WeeklyInsights({ courseId }: WeeklyInsightsProps) {
  const weeks = [
    {
      week: 1,
      completionRate: 85,
      averageScore: 82,
      trend: 'up',
      needsSupport: ['نور علي', 'مريم حسن']
    },
    {
      week: 2,
      completionRate: 70,
      averageScore: 75,
      trend: 'down',
      needsSupport: ['نور علي', 'مريم حسن', 'ريم خالد']
    }
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-primary to-red-800 rounded-xl p-6 text-white">
          <h3 className="text-white mb-2">معدل الإكمال</h3>
          <p className="text-3xl mb-1">{weeks[weeks.length - 1].completionRate}%</p>
          <div className="flex items-center gap-2 text-red-100 text-sm">
            <TrendingDown className="w-4 h-4" />
            <span>-15% عن الأسبوع الماضي</span>
          </div>
        </div>

        <div className="bg-white border-2 border-primary rounded-xl p-6">
          <h3 className="text-gray-900 mb-2">متوسط الدرجات</h3>
          <p className="text-3xl text-primary mb-1">{weeks[weeks.length - 1].averageScore}%</p>
          <p className="text-gray-600 text-sm">من 100</p>
        </div>

        <div className="bg-red-50 border border-primary rounded-xl p-6">
          <h3 className="text-gray-900 mb-2">تحتاج دعم</h3>
          <p className="text-3xl text-primary mb-1">{weeks[weeks.length - 1].needsSupport.length}</p>
          <p className="text-gray-600 text-sm">متدربات</p>
        </div>
      </div>

      {/* Weekly Analysis */}
      <div className="space-y-4">
        <h3 className="text-gray-900">التحليل الأسبوعي</h3>
        {weeks.map((week) => (
          <div key={week.week} className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-gray-900">الأسبوع {week.week}</h4>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  {week.trend === 'up' ? (
                    <TrendingUp className="w-5 h-5 text-green-600" />
                  ) : (
                    <TrendingDown className="w-5 h-5 text-red-600" />
                  )}
                  <span className="text-gray-600">معدل الإكمال: {week.completionRate}%</span>
                </div>
                <div className="text-gray-600">
                  متوسط الدرجات: <span className="text-primary">{week.averageScore}%</span>
                </div>
              </div>
            </div>

            {week.needsSupport.length > 0 && (
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-5 h-5 text-orange-600 mt-0.5" />
                  <div className="flex-1">
                    <h5 className="text-gray-900 mb-2">متدربات تحتاج دعم:</h5>
                    <div className="flex flex-wrap gap-2">
                      {week.needsSupport.map((name, index) => (
                        <span key={index} className="px-3 py-1 bg-white rounded-full text-sm text-gray-700">
                          {name}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Recommendations */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
        <h3 className="text-gray-900 mb-3">التوصيات</h3>
        <ul className="space-y-2 text-gray-700">
          <li className="flex items-start gap-2">
            <span className="text-primary">•</span>
            <span>يُنصح بجلسة دعم إضافية للمتدربات اللواتي يحتجن مساعدة</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary">•</span>
            <span>التركيز على المواضيع التي حصلت على درجات أقل</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary">•</span>
            <span>تحفيز المتدربات على إكمال التقييمات الأسبوعية</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
