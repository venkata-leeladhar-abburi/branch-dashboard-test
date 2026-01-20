import { Info, MoreHorizontal, Sparkles } from 'lucide-react';

const categoryData = [
  { category: 'Technical Events', value: 820, color: '#3B82F6' },
  { category: 'Fun Games', value: 645, color: '#10B981' },
  { category: 'Workshops', value: 520, color: '#8B5CF6' },
  { category: 'Hackathons', value: 380, color: '#EF4444' },
  { category: 'Quizzes', value: 290, color: '#F59E0B' },
  { category: 'Project Expo', value: 192, color: '#06B6D4' },
];

export function RevenueBreakdown() {
  const totalRegistrations = categoryData.reduce((sum, cat) => sum + cat.value, 0);
  const maxValue = Math.max(...categoryData.map(d => d.value));

  return (
    <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-semibold text-[#6B7280] tracking-wide">REGISTRATIONS BY CATEGORY</h3>
          <Info className="w-4 h-4 text-[#9CA3AF]" />
        </div>
        <button className="p-1 hover:bg-[#F7F8FA] rounded transition-colors">
          <MoreHorizontal className="w-5 h-5 text-[#6B7280]" />
        </button>
      </div>

      {/* Stats */}
      <div className="mb-4">
        <div className="text-sm text-[#6B7280] mb-1">Category Breakdown</div>
        <div className="text-2xl font-semibold text-[#1A1A1A] mb-1">{totalRegistrations.toLocaleString()}</div>
        <div className="text-xs text-[#9CA3AF]">Jan 1 - Nov 6, 2025</div>
      </div>

      {/* AI Insight Button */}
      <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 mb-6 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] transition-colors">
        <Sparkles className="w-4 h-4" />
        Get AI insight for better analysis
      </button>

      {/* Category List with Bars */}
      <div className="space-y-4">
        {categoryData.map((data) => {
          const percentage = (data.value / maxValue) * 100;
          const totalPercentage = ((data.value / totalRegistrations) * 100).toFixed(1);
          
          return (
            <div key={data.category} className="group cursor-pointer">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-2 h-2 rounded-full" 
                    style={{ backgroundColor: data.color }}
                  ></div>
                  <span className="text-xs font-medium text-[#1A1A1A]">{data.category}</span>
                </div>
                <span className="text-xs font-semibold text-[#1A1A1A]">{data.value}</span>
              </div>
              <div className="relative h-2 bg-[#F3F4F6] rounded-full overflow-hidden">
                <div 
                  className="absolute inset-y-0 left-0 rounded-full transition-all group-hover:opacity-80"
                  style={{ 
                    backgroundColor: data.color,
                    width: `${percentage}%`
                  }}
                ></div>
              </div>
              <div className="text-[10px] text-[#9CA3AF] mt-1">{totalPercentage}% of total</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}