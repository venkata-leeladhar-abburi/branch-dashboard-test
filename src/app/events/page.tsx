'use client';

import { useState } from 'react';
import { Search, Plus, Grid3x3, List, Calendar as CalendarIcon, Filter } from 'lucide-react';
import Link from 'next/link';
import { EventGridView } from '@/components/events/EventGridView';
import { EventListView } from '@/components/events/EventListView';
import { EventCalendarView } from '@/components/events/EventCalendarView';
import { EventFiltersPanel } from '@/components/events/EventFiltersPanel';

type ViewType = 'grid' | 'list' | 'calendar';
type FilterChip = 'All' | 'Technical' | 'Fun Games' | 'Workshops' | 'Hackathons' | 'Quizzes' | 'Project Expo';

export default function EventsPage() {
    const [viewType, setViewType] = useState<ViewType>('grid');
    const [selectedFilter, setSelectedFilter] = useState<FilterChip>('All');
    const [showFiltersPanel, setShowFiltersPanel] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');

    const filterChips: FilterChip[] = ['All', 'Technical', 'Fun Games', 'Workshops', 'Hackathons', 'Quizzes', 'Project Expo'];

    return (
        <div className="flex h-full bg-[#F7F8FA]">
            {/* Filters Panel */}
            {showFiltersPanel && (
                <div className="w-[280px] bg-white border-r border-[#E5E7EB] overflow-y-auto hidden lg:block">
                    <EventFiltersPanel onClose={() => setShowFiltersPanel(false)} />
                </div>
            )}

            {/* Main Content */}
            <div className="flex-1 overflow-y-auto">
                <div className="p-8">
                    {/* Header */}
                    <div className="mb-6">
                        <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-3">
                            <span>Dashboard</span>
                            <span>›</span>
                            <span>Events Management</span>
                            <span>›</span>
                            <span className="text-[#1A1A1A] font-medium">All Events</span>
                        </div>

                        <div className="flex items-center justify-between mb-6">
                            <h1 className="text-[28px] font-semibold text-[#1A1A1A]">Events Management</h1>

                            <Link
                                href="/events/create"
                                className="flex items-center gap-2 px-5 py-3 bg-[#10B981] text-white rounded-lg text-sm font-medium hover:bg-[#059669] transition-colors shadow-sm"
                            >
                                <Plus className="w-5 h-5" />
                                Create New Event
                            </Link>
                        </div>

                        {/* Filter Chips */}
                        <div className="flex items-center gap-3 mb-6">
                            {!showFiltersPanel && (
                                <button
                                    onClick={() => setShowFiltersPanel(true)}
                                    className="hidden lg:flex items-center gap-2 px-4 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] hover:bg-[#F7F8FA] transition-colors"
                                >
                                    <Filter className="w-4 h-4" />
                                    Show Filters
                                </button>
                            )}

                            <div className="flex items-center gap-2 flex-wrap">
                                {filterChips.map((chip) => (
                                    <button
                                        key={chip}
                                        onClick={() => setSelectedFilter(chip)}
                                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${selectedFilter === chip
                                                ? 'bg-[#1A1A1A] text-white'
                                                : 'bg-white border border-[#E5E7EB] text-[#6B7280] hover:bg-[#F7F8FA]'
                                            }`}
                                    >
                                        {chip}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Search and View Controls */}
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                            <div className="relative flex-1 max-w-md w-full">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
                                <input
                                    type="text"
                                    placeholder="Search by event name, venue, organizer..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A] focus:border-transparent"
                                />
                            </div>

                            <div className="flex items-center gap-3 w-full sm:w-auto">
                                <select className="flex-1 sm:flex-none px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#1A1A1A] cursor-pointer">
                                    <option>Sort by: Date</option>
                                    <option>Sort by: Registrations</option>
                                    <option>Sort by: Capacity</option>
                                    <option>Sort by: Status</option>
                                </select>

                                <div className="flex items-center gap-1 bg-white border border-[#E5E7EB] rounded-lg p-1">
                                    <button
                                        onClick={() => setViewType('grid')}
                                        className={`p-2 rounded transition-colors ${viewType === 'grid'
                                                ? 'bg-[#F7F8FA] text-[#1A1A1A]'
                                                : 'text-[#6B7280] hover:bg-[#F7F8FA]'
                                            }`}
                                    >
                                        <Grid3x3 className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={() => setViewType('list')}
                                        className={`p-2 rounded transition-colors ${viewType === 'list'
                                                ? 'bg-[#F7F8FA] text-[#1A1A1A]'
                                                : 'text-[#6B7280] hover:bg-[#F7F8FA]'
                                            }`}
                                    >
                                        <List className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={() => setViewType('calendar')}
                                        className={`p-2 rounded transition-colors ${viewType === 'calendar'
                                                ? 'bg-[#F7F8FA] text-[#1A1A1A]'
                                                : 'text-[#6B7280] hover:bg-[#F7F8FA]'
                                            }`}
                                    >
                                        <CalendarIcon className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Events Display */}
                    {viewType === 'grid' && <EventGridView searchQuery={searchQuery} selectedFilter={selectedFilter} />}
                    {viewType === 'list' && <EventListView searchQuery={searchQuery} selectedFilter={selectedFilter} />}
                    {viewType === 'calendar' && <EventCalendarView selectedFilter={selectedFilter} />}
                </div>
            </div>
        </div>
    );
}
