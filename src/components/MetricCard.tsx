import { TrendingUp, TrendingDown } from 'lucide-react';

interface MetricCardProps {
  label: string;
  value: string;
  suffix?: string;
  change: string;
  changeLabel: string;
  trend: 'up' | 'down';
  breakdown?: Array<{ label: string; value: number | string; color: string }>;
}

export function MetricCard({ label, value, suffix, change, changeLabel, trend, breakdown }: MetricCardProps) {
  return (
    <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="text-xs font-semibold text-[#6B7280] tracking-wide">
          {label}
        </div>
        <div className="w-12 h-8 bg-[#F7F8FA] rounded flex items-center justify-center">
          <div className="flex gap-0.5">
            <div className="w-0.5 h-4 bg-[#E5E7EB]"></div>
            <div className="w-0.5 h-3 bg-[#E5E7EB]"></div>
            <div className="w-0.5 h-5 bg-[#E5E7EB]"></div>
            <div className="w-0.5 h-2 bg-[#E5E7EB]"></div>
          </div>
        </div>
      </div>
      
      <div className="flex items-baseline gap-2 mb-3">
        <div className="text-[32px] font-semibold text-[#1A1A1A] leading-none">
          {value}
        </div>
        {suffix && (
          <div className="text-sm text-[#6B7280]">{suffix}</div>
        )}
      </div>
      
      <div className="flex items-center gap-1.5 mb-4">
        <div className={`flex items-center gap-1 ${trend === 'up' ? 'text-[#10B981]' : 'text-[#EF4444]'}`}>
          {trend === 'up' ? (
            <TrendingUp className="w-3 h-3" />
          ) : (
            <TrendingDown className="w-3 h-3" />
          )}
          <span className="text-xs font-semibold">{change}</span>
        </div>
        <span className="text-xs text-[#6B7280]">{changeLabel}</span>
      </div>

      {/* Breakdown Section */}
      {breakdown && breakdown.length > 0 && (
        <div className="pt-4 border-t border-[#E5E7EB]">
          <div className="space-y-2">
            {breakdown.map((item, index) => (
              <div key={index} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-2 h-2 rounded-full" 
                    style={{ backgroundColor: item.color }}
                  ></div>
                  <span className="text-[#6B7280]">{item.label}</span>
                </div>
                <span className="font-semibold text-[#1A1A1A]">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}