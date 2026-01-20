'use client';

import { useState } from 'react';
import { Info, MoreHorizontal } from 'lucide-react';

const monthlyData = [
  { month: 'JAN', newRegistrations: 145, returningParticipants: 85, total: 230, categories: { technical: 90, funGames: 70, workshops: 50, other: 20 } },
  { month: 'FEB', newRegistrations: 152, returningParticipants: 98, total: 250, categories: { technical: 100, funGames: 75, workshops: 55, other: 20 } },
  { month: 'MAR', newRegistrations: 188, returningParticipants: 112, total: 300, categories: { technical: 120, funGames: 90, workshops: 65, other: 25 } },
  { month: 'APR', newRegistrations: 138, returningParticipants: 92, total: 230, categories: { technical: 95, funGames: 70, workshops: 50, other: 15 } },
  { month: 'MAY', newRegistrations: 198, returningParticipants: 152, total: 350, categories: { technical: 140, funGames: 105, workshops: 75, other: 30 } },
  { month: 'JUN', newRegistrations: 262, returningParticipants: 138, total: 400, categories: { technical: 160, funGames: 120, workshops: 85, other: 35 } },
  { month: 'JUL', newRegistrations: 195, returningParticipants: 105, total: 300, categories: { technical: 115, funGames: 90, workshops: 70, other: 25 } },
  { month: 'AUG', newRegistrations: 225, returningParticipants: 125, total: 350, categories: { technical: 135, funGames: 105, workshops: 80, other: 30 } },
  { month: 'SEP', newRegistrations: 210, returningParticipants: 120, total: 330, categories: { technical: 128, funGames: 98, workshops: 75, other: 29 } },
  { month: 'OCT', newRegistrations: 238, returningParticipants: 132, total: 370, categories: { technical: 145, funGames: 110, workshops: 82, other: 33 } },
  { month: 'NOV', newRegistrations: 222, returningParticipants: 128, total: 350, categories: { technical: 138, funGames: 105, workshops: 78, other: 29 } },
  { month: 'DEC', newRegistrations: 198, returningParticipants: 112, total: 310, categories: { technical: 122, funGames: 92, workshops: 70, other: 26 } },
];

export function SalesTrendChart() {
  const [view, setView] = useState<'Daily' | 'Weekly' | 'Monthly'>('Monthly');
  const [hoveredMonth, setHoveredMonth] = useState<number | null>(null);

  const maxValue = Math.max(...monthlyData.map(d => d.total));

  return (
    <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-semibold text-[#6B7280] tracking-wide">EVENT PERFORMANCE TREND</h3>
          <Info className="w-4 h-4 text-[#9CA3AF]" />
        </div>
        <button className="p-1 hover:bg-[#F7F8FA] rounded transition-colors">
          <MoreHorizontal className="w-5 h-5 text-[#6B7280]" />
        </button>
      </div>

      {/* Stats and Filters */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-baseline gap-3">
          <div className="text-sm text-[#6B7280]">Total Registrations:</div>
          <div className="text-2xl font-semibold text-[#1A1A1A]">3,920</div>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-[#E5E7EB] rounded-sm"></div>
            <span className="text-xs text-[#6B7280]">NEW REGISTRATIONS</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-[#1A1A1A] rounded-sm"></div>
            <span className="text-xs text-[#6B7280]">RETURNING PARTICIPANTS</span>
          </div>

          <div className="flex gap-2 ml-4">
            <button
              onClick={() => setView('Daily')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${view === 'Daily'
                  ? 'bg-[#F7F8FA] text-[#1A1A1A]'
                  : 'text-[#6B7280] hover:bg-[#F7F8FA]'
                }`}
            >
              Daily
            </button>
            <button
              onClick={() => setView('Weekly')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${view === 'Weekly'
                  ? 'bg-[#F7F8FA] text-[#1A1A1A]'
                  : 'text-[#6B7280] hover:bg-[#F7F8FA]'
                }`}
            >
              Weekly
            </button>
            <button
              onClick={() => setView('Monthly')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${view === 'Monthly'
                  ? 'bg-[#F7F8FA] text-[#1A1A1A]'
                  : 'text-[#6B7280] hover:bg-[#F7F8FA]'
                }`}
            >
              Monthly
            </button>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="relative h-[320px]">
        {/* Y-axis labels */}
        <div className="absolute left-0 top-0 bottom-6 flex flex-col justify-between text-xs text-[#9CA3AF] w-8">
          <span>400</span>
          <span>350</span>
          <span>300</span>
          <span>250</span>
          <span>200</span>
          <span>150</span>
          <span>0</span>
        </div>

        {/* Grid lines */}
        <div className="absolute left-8 right-0 top-0 bottom-6 flex flex-col justify-between">
          {[...Array(7)].map((_, i) => (
            <div key={i} className="border-t border-[#F3F4F6]"></div>
          ))}
        </div>

        {/* Bars */}
        <div className="absolute left-8 right-0 top-0 bottom-6 flex items-end justify-between px-2">
          {monthlyData.map((data, index) => {
            const heightPercentage = (data.total / maxValue) * 100;
            const newRegistrationsPercentage = (data.newRegistrations / data.total) * 100;
            const isHovered = hoveredMonth === index;
            const isJune = data.month === 'JUN';

            return (
              <div
                key={data.month}
                className="flex-1 flex flex-col items-center relative"
                onMouseEnter={() => setHoveredMonth(index)}
                onMouseLeave={() => setHoveredMonth(null)}
              >
                {/* Tooltip */}
                {isHovered && (
                  <div className="absolute bottom-full mb-4 bg-[#1A1A1A] text-white px-3 py-2 rounded-lg text-xs whitespace-nowrap z-10">
                    <div className="font-semibold mb-1">{data.month} 2025</div>
                    <div className="text-[#9CA3AF]">New Registrations: <span className="text-white font-semibold">{data.newRegistrations}</span></div>
                    <div className="text-[#9CA3AF]">Returning: <span className="text-white font-semibold">{data.returningParticipants}</span></div>
                    <div className="text-[#9CA3AF] mt-1 pt-1 border-t border-[#4B5563]">Total: <span className="text-white font-semibold">{data.total}</span></div>
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-full w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-[#1A1A1A]"></div>
                  </div>
                )}

                {/* Bar Container */}
                <div
                  className="w-full flex flex-col justify-end"
                  style={{ height: `${heightPercentage}%` }}
                >
                  <PixelBar
                    height={heightPercentage}
                    newUserPercentage={newRegistrationsPercentage}
                    highlighted={isJune}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* X-axis labels */}
        <div className="absolute left-8 right-0 bottom-0 flex justify-between px-2">
          {monthlyData.map((data) => (
            <div
              key={data.month}
              className={`flex-1 text-center text-xs ${data.month === 'JUN' ? 'text-[#1A1A1A] font-semibold' : 'text-[#9CA3AF]'
                }`}
            >
              {data.month}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PixelBar({
  height,
  newUserPercentage,
  highlighted
}: {
  height: number;
  newUserPercentage: number;
  highlighted?: boolean;
}) {
  const rows = Math.ceil(height / 5); // Each row represents ~5% of max height
  const blocks = [];

  for (let i = 0; i < rows; i++) {
    const rowPercentage = ((i + 1) / rows) * 100;
    const isNewUser = rowPercentage <= newUserPercentage;

    blocks.push(
      <div
        key={i}
        className={`w-full h-[3px] mb-[2px] ${highlighted
            ? (isNewUser ? 'bg-[#E5E7EB]' : 'bg-[#1A1A1A]')
            : 'bg-[#E5E7EB]'
          }`}
      />
    );
  }

  return <div className="w-full flex flex-col-reverse">{blocks}</div>;
}