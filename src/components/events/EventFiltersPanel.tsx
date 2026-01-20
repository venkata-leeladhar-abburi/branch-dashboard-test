import { X, ChevronDown } from 'lucide-react';
import { useState } from 'react';

interface FiltersPanelProps {
  onClose: () => void;
}

export function EventFiltersPanel({ onClose }: FiltersPanelProps) {
  const [statusFilters, setStatusFilters] = useState<string[]>([]);
  const [categoryFilters, setCategoryFilters] = useState<string[]>([]);
  const [registrationStatus, setRegistrationStatus] = useState<string[]>([]);

  const toggleFilter = (value: string, filters: string[], setFilters: (filters: string[]) => void) => {
    if (filters.includes(value)) {
      setFilters(filters.filter(f => f !== value));
    } else {
      setFilters([...filters, value]);
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-sm font-semibold text-[#1A1A1A]">FILTERS</h3>
        <button
          onClick={onClose}
          className="p-1 hover:bg-[#F7F8FA] rounded transition-colors"
        >
          <X className="w-4 h-4 text-[#6B7280]" />
        </button>
      </div>

      {/* Status */}
      <div className="mb-6">
        <h4 className="text-xs font-semibold text-[#6B7280] mb-3">STATUS</h4>
        <div className="space-y-2">
          {['Published', 'Draft', 'Scheduled', 'Completed', 'Cancelled'].map((status) => (
            <label key={status} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                checked={statusFilters.includes(status)}
                onChange={() => toggleFilter(status, statusFilters, setStatusFilters)}
                className="w-4 h-4 rounded border-[#E5E7EB] text-[#1A1A1A] focus:ring-2 focus:ring-[#1A1A1A]"
              />
              <span className="text-sm text-[#1A1A1A] group-hover:text-[#6B7280]">{status}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Category */}
      <div className="mb-6">
        <h4 className="text-xs font-semibold text-[#6B7280] mb-3">CATEGORY</h4>
        <div className="space-y-2">
          {[
            'Technical Events',
            'Technical Fun Games',
            'Hackathons',
            'Quizzes',
            'Workshops',
            'Project Expo',
            'Fun Games'
          ].map((category) => (
            <label key={category} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                checked={categoryFilters.includes(category)}
                onChange={() => toggleFilter(category, categoryFilters, setCategoryFilters)}
                className="w-4 h-4 rounded border-[#E5E7EB] text-[#1A1A1A] focus:ring-2 focus:ring-[#1A1A1A]"
              />
              <span className="text-sm text-[#1A1A1A] group-hover:text-[#6B7280]">{category}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Date Range */}
      <div className="mb-6">
        <h4 className="text-xs font-semibold text-[#6B7280] mb-3">DATE RANGE</h4>
        <div className="space-y-3">
          <div className="flex gap-2">
            <button className="flex-1 px-3 py-2 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg text-xs font-medium text-[#1A1A1A] transition-colors">
              Today
            </button>
            <button className="flex-1 px-3 py-2 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg text-xs font-medium text-[#1A1A1A] transition-colors">
              This Week
            </button>
          </div>
          <div className="flex gap-2">
            <button className="flex-1 px-3 py-2 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg text-xs font-medium text-[#1A1A1A] transition-colors">
              This Month
            </button>
            <button className="flex-1 px-3 py-2 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg text-xs font-medium text-[#1A1A1A] transition-colors">
              Upcoming
            </button>
          </div>
          <div>
            <input
              type="date"
              className="w-full px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
              placeholder="Start Date"
            />
          </div>
          <div>
            <input
              type="date"
              className="w-full px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
              placeholder="End Date"
            />
          </div>
        </div>
      </div>

      {/* Registration Status */}
      <div className="mb-6">
        <h4 className="text-xs font-semibold text-[#6B7280] mb-3">REGISTRATION STATUS</h4>
        <div className="space-y-2">
          {['Open', 'Closed', 'Full', 'Waitlist Active'].map((status) => (
            <label key={status} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                checked={registrationStatus.includes(status)}
                onChange={() => toggleFilter(status, registrationStatus, setRegistrationStatus)}
                className="w-4 h-4 rounded border-[#E5E7EB] text-[#1A1A1A] focus:ring-2 focus:ring-[#1A1A1A]"
              />
              <span className="text-sm text-[#1A1A1A] group-hover:text-[#6B7280]">{status}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2 pt-4 border-t border-[#E5E7EB]">
        <button className="flex-1 px-4 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] hover:bg-[#F7F8FA] transition-colors">
          Clear All
        </button>
        <button className="flex-1 px-4 py-2 bg-[#1A1A1A] text-white rounded-lg text-sm font-medium hover:bg-[#2D2D2D] transition-colors">
          Apply
        </button>
      </div>
    </div>
  );
}
