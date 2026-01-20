'use client';

import { Search, Command, Bell, Maximize2, Calendar, Send, Plus } from 'lucide-react';
import Link from 'next/link';

interface HeaderProps {
  // dateFilter/selectedDate might still be needed as page props or context,
  // but for now we'll make them optional or local to keep the UI checking component alive.
  // Ideally, these would be controlled by URL search params.
}

export function Header() {
  return (
    <header className="bg-white border-b border-[#E5E7EB] px-8 py-4">
      <div className="flex items-center justify-between">
        {/* Welcome Message with Role Badge */}
        <div className="flex items-center gap-3">
          <div>
            <h2 className="text-lg font-semibold text-[#1A1A1A]">Welcome back, Salung</h2>
            <div className="flex items-center gap-2 mt-1">
              <div className="text-xs text-[#6B7280]">Dashboard › Overview</div>
              <div className="px-2 py-0.5 bg-[#DBEAFE] text-[#1E40AF] text-xs font-medium rounded">
                CSE HOD
              </div>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
            <input
              type="text"
              placeholder="Search..."
              className="pl-10 pr-4 py-2 bg-[#F7F8FA] border border-[#E5E7EB] rounded-lg text-sm w-[240px] focus:outline-none focus:ring-2 focus:ring-[#1A1A1A] focus:border-transparent"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-white border border-[#E5E7EB] rounded text-xs text-[#6B7280]">⌘</kbd>
              <kbd className="px-1.5 py-0.5 bg-white border border-[#E5E7EB] rounded text-xs text-[#6B7280]">K</kbd>
            </div>
          </div>

          {/* Date Filter Dropdown (Static for now) */}
          <div className="relative">
            <select
              className="px-4 py-2 bg-[#F7F8FA] border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] hover:bg-[#F3F4F6] transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
            >
              <option value="Daily">Daily</option>
              <option value="Weekly">Weekly</option>
              <option value="Monthly">Monthly</option>
              <option value="Yearly">Yearly</option>
            </select>
          </div>

          {/* Date Selector (Static for now) */}
          <div className="flex items-center gap-2 px-4 py-2 bg-[#F7F8FA] border border-[#E5E7EB] rounded-lg cursor-pointer hover:bg-[#F3F4F6] transition-colors">
            <Calendar className="w-4 h-4 text-[#6B7280]" />
            <span className="text-sm font-medium text-[#1A1A1A]">6 Nov 2025</span>
          </div>

          {/* Quick Add Event */}
          <Link
            href="/events/create"
            className="flex items-center gap-2 px-4 py-2 bg-[#10B981] text-white rounded-lg text-sm font-medium hover:bg-[#059669] transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Event
          </Link>

          {/* Send Update */}
          <Link
            href="/announcements"
            className="flex items-center gap-2 px-4 py-2 bg-[#F7F8FA] border border-[#E5E7EB] text-[#1A1A1A] rounded-lg text-sm font-medium hover:bg-[#F3F4F6] transition-colors"
          >
            <Send className="w-4 h-4" />
            Send Update
          </Link>

          {/* Export Report */}
          <Link
            href="/tools/bulk-import"
            className="flex items-center gap-2 px-4 py-2 bg-[#1A1A1A] text-white rounded-lg text-sm font-medium hover:bg-[#2D2D2D] transition-colors"
          >
            <Maximize2 className="w-4 h-4" />
            Export Report
          </Link>

          {/* Notification Bell */}
          <Link
            href="/settings/notifications"
            className="relative p-2 hover:bg-[#F7F8FA] rounded-lg transition-colors"
          >
            <Bell className="w-5 h-5 text-[#6B7280]" />
            <div className="absolute top-1 right-1 w-2 h-2 bg-[#EF4444] rounded-full"></div>
          </Link>

          {/* User Avatar */}
          <Link
            href="/profile"
          >
            <img
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
              alt="User"
              className="w-9 h-9 rounded-full cursor-pointer hover:ring-2 hover:ring-[#1A1A1A] transition-all"
            />
          </Link>
        </div>
      </div>
    </header>
  );
}