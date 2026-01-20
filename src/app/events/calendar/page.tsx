'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar, Clock, MapPin, Users, Filter, Plus } from 'lucide-react';

const events = [
    {
        id: 1,
        title: 'AI/ML Workshop',
        date: '2025-11-15',
        time: '10:00 AM - 1:00 PM',
        category: 'Workshops',
        categoryColor: '#8B5CF6',
        venue: 'Computer Lab 1',
        registrations: 145,
        capacity: 200,
    },
    {
        id: 2,
        title: 'Hackathon 2025',
        date: '2025-11-20',
        time: '9:00 AM - Next Day 9:00 AM',
        category: 'Hackathons',
        categoryColor: '#EF4444',
        venue: 'Main Auditorium',
        registrations: 89,
        capacity: 100,
    },
    {
        id: 3,
        title: 'Tech Quiz Competition',
        date: '2025-11-08',
        time: '2:00 PM - 4:00 PM',
        category: 'Quizzes',
        categoryColor: '#F59E0B',
        venue: 'Seminar Hall',
        registrations: 67,
        capacity: 150,
    },
    {
        id: 4,
        title: 'Robotics Challenge',
        date: '2025-11-12',
        time: '10:00 AM - 3:00 PM',
        category: 'Technical',
        categoryColor: '#3B82F6',
        venue: 'Robotics Lab',
        registrations: 45,
        capacity: 80,
    },
    {
        id: 5,
        title: 'Gaming Tournament',
        date: '2025-11-25',
        time: '3:00 PM - 9:00 PM',
        category: 'Fun Games',
        categoryColor: '#10B981',
        venue: 'Gaming Arena',
        registrations: 120,
        capacity: 128,
    },
    {
        id: 6,
        title: 'Project Expo',
        date: '2025-11-28',
        time: '10:00 AM - 5:00 PM',
        category: 'Project Expo',
        categoryColor: '#06B6D4',
        venue: 'Exhibition Hall',
        registrations: 85,
        capacity: 200,
    },
];

const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
};

const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay();
};

export default function EventCalendarPage() {
    const [currentDate, setCurrentDate] = useState(new Date(2025, 10)); // November 2025
    const [viewType, setViewType] = useState<'month' | 'week' | 'list'>('month');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);

    const categories = ['All', 'Workshops', 'Hackathons', 'Quizzes', 'Technical', 'Fun Games', 'Project Expo'];

    const filteredEvents = events.filter(event =>
        selectedCategory === 'All' || event.category === selectedCategory
    );

    const getEventsForDate = (day: number) => {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        return filteredEvents.filter(event => event.date === dateStr);
    };

    const previousMonth = () => {
        setCurrentDate(new Date(year, month - 1));
    };

    const nextMonth = () => {
        setCurrentDate(new Date(year, month + 1));
    };

    const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];

    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-3">
                    <span>Dashboard</span>
                    <span>›</span>
                    <span>Schedule & Roadmap</span>
                    <span>›</span>
                    <span className="text-[#1A1A1A] font-medium">Event Calendar</span>
                </div>

                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-[28px] font-semibold text-[#1A1A1A] mb-2">Event Calendar</h1>
                        <p className="text-sm text-[#6B7280]">View and manage all scheduled events</p>
                    </div>

                    <button className="flex items-center gap-2 px-5 py-3 bg-[#10B981] text-white rounded-lg text-sm font-medium hover:bg-[#059669] transition-colors shadow-sm">
                        <Plus className="w-5 h-5" />
                        Add Event
                    </button>
                </div>

                {/* Controls */}
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                        <button
                            onClick={previousMonth}
                            className="p-2 bg-white border border-[#E5E7EB] rounded-lg hover:bg-[#F7F8FA] transition-colors"
                        >
                            <ChevronLeft className="w-5 h-5 text-[#1A1A1A]" />
                        </button>

                        <div className="px-6 py-2 bg-white border border-[#E5E7EB] rounded-lg">
                            <span className="text-lg font-semibold text-[#1A1A1A]">
                                {monthNames[month]} {year}
                            </span>
                        </div>

                        <button
                            onClick={nextMonth}
                            className="p-2 bg-white border border-[#E5E7EB] rounded-lg hover:bg-[#F7F8FA] transition-colors"
                        >
                            <ChevronRight className="w-5 h-5 text-[#1A1A1A]" />
                        </button>

                        <button
                            onClick={() => setCurrentDate(new Date())}
                            className="px-4 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] hover:bg-[#F7F8FA] transition-colors"
                        >
                            Today
                        </button>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 bg-white border border-[#E5E7EB] rounded-lg p-1">
                            {['month', 'week', 'list'].map((view) => (
                                <button
                                    key={view}
                                    onClick={() => setViewType(view as any)}
                                    className={`px-4 py-2 rounded text-sm font-medium transition-colors capitalize ${viewType === view
                                            ? 'bg-[#1A1A1A] text-white'
                                            : 'text-[#6B7280] hover:bg-[#F7F8FA]'
                                        }`}
                                >
                                    {view}
                                </button>
                            ))}
                        </div>

                        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] hover:bg-[#F7F8FA] transition-colors">
                            <Filter className="w-4 h-4" />
                            Filter
                        </button>
                    </div>
                </div>

                {/* Category Filter */}
                <div className="flex items-center gap-3 mb-6">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setSelectedCategory(category)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${selectedCategory === category
                                    ? 'bg-[#1A1A1A] text-white'
                                    : 'bg-white border border-[#E5E7EB] text-[#6B7280] hover:bg-[#F7F8FA]'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            </div>

            {/* Month View */}
            {viewType === 'month' && (
                <div className="bg-white rounded-xl border border-[#E5E7EB] overflow-hidden">
                    {/* Calendar Header */}
                    <div className="grid grid-cols-7 bg-[#F7F8FA] border-b border-[#E5E7EB]">
                        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                            <div key={day} className="py-3 px-2 text-center text-xs font-semibold text-[#6B7280] tracking-wide">
                                {day}
                            </div>
                        ))}
                    </div>

                    {/* Calendar Grid */}
                    <div className="grid grid-cols-7">
                        {/* Empty cells for days before month starts */}
                        {Array.from({ length: firstDay }).map((_, index) => (
                            <div key={`empty-${index}`} className="min-h-[120px] border-r border-b border-[#E5E7EB] bg-[#FAFAFA]" />
                        ))}

                        {/* Calendar days */}
                        {Array.from({ length: daysInMonth }).map((_, index) => {
                            const day = index + 1;
                            const dayEvents = getEventsForDate(day);
                            const isToday = day === 6 && month === 10 && year === 2025; // Highlighting Nov 6, 2025

                            return (
                                <div
                                    key={day}
                                    className={`min-h-[120px] border-r border-b border-[#E5E7EB] p-2 hover:bg-[#F7F8FA] transition-colors ${isToday ? 'bg-[#EFF6FF]' : ''
                                        }`}
                                >
                                    <div className={`text-sm font-semibold mb-1 ${isToday
                                            ? 'w-6 h-6 bg-[#3B82F6] text-white rounded-full flex items-center justify-center'
                                            : 'text-[#1A1A1A]'
                                        }`}>
                                        {day}
                                    </div>

                                    <div className="space-y-1">
                                        {dayEvents.slice(0, 2).map((event) => (
                                            <div
                                                key={event.id}
                                                className="text-xs px-2 py-1 rounded text-white truncate cursor-pointer hover:opacity-80 transition-opacity"
                                                style={{ backgroundColor: event.categoryColor }}
                                                title={event.title}
                                            >
                                                {event.title}
                                            </div>
                                        ))}
                                        {dayEvents.length > 2 && (
                                            <div className="text-xs text-[#6B7280] pl-2">
                                                +{dayEvents.length - 2} more
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* List View */}
            {viewType === 'list' && (
                <div className="space-y-4">
                    {filteredEvents
                        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
                        .map((event) => (
                            <div
                                key={event.id}
                                className="bg-white rounded-xl border border-[#E5E7EB] p-6 hover:shadow-md transition-all"
                            >
                                <div className="flex items-start gap-6">
                                    {/* Date Badge */}
                                    <div className="flex flex-col items-center justify-center w-20 h-20 bg-[#F7F8FA] rounded-xl border border-[#E5E7EB]">
                                        <div className="text-sm text-[#6B7280]">
                                            {new Date(event.date).toLocaleDateString('en-US', { month: 'short' }).toUpperCase()}
                                        </div>
                                        <div className="text-2xl font-bold text-[#1A1A1A]">
                                            {new Date(event.date).getDate()}
                                        </div>
                                        <div className="text-xs text-[#6B7280]">
                                            {new Date(event.date).toLocaleDateString('en-US', { weekday: 'short' })}
                                        </div>
                                    </div>

                                    {/* Event Details */}
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <h3 className="text-lg font-semibold text-[#1A1A1A]">
                                                {event.title}
                                            </h3>
                                            <span
                                                className="px-2.5 py-0.5 rounded-full text-xs font-semibold text-white"
                                                style={{ backgroundColor: event.categoryColor }}
                                            >
                                                {event.category}
                                            </span>
                                        </div>

                                        <div className="grid grid-cols-3 gap-4 text-sm">
                                            <div className="flex items-center gap-2 text-[#6B7280]">
                                                <Clock className="w-4 h-4" />
                                                <span>{event.time}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-[#6B7280]">
                                                <MapPin className="w-4 h-4" />
                                                <span>{event.venue}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-[#6B7280]">
                                                <Users className="w-4 h-4" />
                                                <span>{event.registrations}/{event.capacity} registered</span>
                                            </div>
                                        </div>

                                        {/* Progress Bar */}
                                        <div className="mt-3 w-64">
                                            <div className="h-2 bg-[#F3F4F6] rounded-full overflow-hidden">
                                                <div
                                                    className="h-full rounded-full"
                                                    style={{
                                                        width: `${(event.registrations / event.capacity) * 100}%`,
                                                        backgroundColor: event.categoryColor,
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex gap-2">
                                        <button className="px-4 py-2 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] transition-colors">
                                            View Details
                                        </button>
                                        <button className="px-4 py-2 bg-[#1A1A1A] hover:bg-[#2D2D2D] text-white rounded-lg text-sm font-medium transition-colors">
                                            Edit
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                </div>
            )}

            {/* Week View */}
            {viewType === 'week' && (
                <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
                    <div className="text-center text-[#6B7280] py-12">
                        Week view coming soon...
                    </div>
                </div>
            )}
        </div>
    );
}
