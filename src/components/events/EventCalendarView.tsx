import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { Toast } from '../Toast';
import { useToast } from '../../hooks/useToast';

interface EventCalendarViewProps {
  selectedFilter: string;
}

const calendarEvents = [
  { id: 1, name: 'AI/ML Workshop', category: 'Workshops', color: '#8B5CF6', date: 15, time: '10:00 AM' },
  { id: 2, name: 'Tech Quiz', category: 'Quizzes', color: '#F59E0B', date: 18, time: '2:00 PM' },
  { id: 3, name: 'Hackathon', category: 'Hackathons', color: '#EF4444', date: 20, time: '9:00 AM' },
  { id: 4, name: 'Robotics Challenge', category: 'Technical', color: '#3B82F6', date: 22, time: '11:00 AM' },
  { id: 5, name: 'Gaming Tournament', category: 'Fun Games', color: '#10B981', date: 25, time: '3:00 PM' },
  { id: 6, name: 'Project Expo', category: 'Project Expo', color: '#06B6D4', date: 28, time: '10:00 AM' },
];

export function EventCalendarView({ selectedFilter }: EventCalendarViewProps) {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 10, 1)); // November 2025
  const [view, setView] = useState<'Month' | 'Week' | 'Day'>('Month');
  const { toast, showToast, hideToast } = useToast();

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    return { daysInMonth, startingDayOfWeek };
  };

  const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentDate);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const emptyDays = Array.from({ length: startingDayOfWeek }, (_, i) => i);

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];

  const getEventsForDay = (day: number) => {
    return calendarEvents.filter(event => event.date === day);
  };

  return (
    <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
      {/* Calendar Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <h2 className="text-xl font-semibold text-[#1A1A1A]">
            {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
          </h2>
          <div className="flex items-center gap-2">
            <button
              onClick={previousMonth}
              className="p-2 hover:bg-[#F7F8FA] rounded-lg transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-[#6B7280]" />
            </button>
            <button
              onClick={nextMonth}
              className="p-2 hover:bg-[#F7F8FA] rounded-lg transition-colors"
            >
              <ChevronRight className="w-5 h-5 text-[#6B7280]" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {(['Month', 'Week', 'Day'] as const).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                view === v
                  ? 'bg-[#1A1A1A] text-white'
                  : 'bg-[#F7F8FA] text-[#6B7280] hover:bg-[#F3F4F6]'
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-px bg-[#E5E7EB] border border-[#E5E7EB] rounded-lg overflow-hidden">
        {/* Day Headers */}
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
          <div
            key={day}
            className="bg-[#F7F8FA] px-4 py-3 text-center text-xs font-semibold text-[#6B7280]"
          >
            {day}
          </div>
        ))}

        {/* Empty Days */}
        {emptyDays.map((_, index) => (
          <div key={`empty-${index}`} className="bg-white p-3 min-h-[120px]"></div>
        ))}

        {/* Calendar Days */}
        {days.map((day) => {
          const dayEvents = getEventsForDay(day);
          const isToday = day === 6; // Mock today as 6th

          return (
            <div
              key={day}
              className={`bg-white p-3 min-h-[120px] hover:bg-[#F7F8FA] transition-colors cursor-pointer ${
                isToday ? 'ring-2 ring-[#1A1A1A] ring-inset' : ''
              }`}
            >
              <div className={`text-sm font-semibold mb-2 ${
                isToday ? 'text-[#1A1A1A]' : 'text-[#6B7280]'
              }`}>
                {day}
              </div>
              <div className="space-y-1">
                {dayEvents.map((event) => (
                  <div
                    key={event.id}
                    onClick={() => showToast(`${event.name} - ${event.time}`, 'info')}
                    className="px-2 py-1 rounded text-xs font-medium text-white truncate hover:opacity-80 cursor-pointer transition-opacity"
                    style={{ backgroundColor: event.color }}
                    title={`${event.name} - ${event.time}`}
                  >
                    {event.name}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 mt-6 pt-6 border-t border-[#E5E7EB]">
        <div className="text-xs font-semibold text-[#6B7280]">CATEGORIES:</div>
        {[
          { name: 'Technical', color: '#3B82F6' },
          { name: 'Fun Games', color: '#10B981' },
          { name: 'Workshops', color: '#8B5CF6' },
          { name: 'Hackathons', color: '#EF4444' },
          { name: 'Quizzes', color: '#F59E0B' },
          { name: 'Project Expo', color: '#06B6D4' },
        ].map((category) => (
          <div key={category.name} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded"
              style={{ backgroundColor: category.color }}
            ></div>
            <span className="text-xs text-[#6B7280]">{category.name}</span>
          </div>
        ))}
      </div>
      
      {toast && <Toast {...toast} onClose={hideToast} />}
    </div>
  );
}