'use client';

import { useState } from 'react';
import { ArrowUp, Clock, Users, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';

const waitlistData = [
    {
        id: 'WL001',
        position: 1,
        studentName: 'Philip Mango',
        rollNumber: 'CS2021089',
        branch: 'CSE',
        year: 'III',
        eventName: 'Robotics Challenge',
        eventCategory: 'Technical',
        categoryColor: '#3B82F6',
        addedDate: '2025-11-02T16:45:00',
        daysWaiting: 4,
        autoPromote: true,
        notificationSent: true,
    },
    {
        id: 'WL002',
        position: 2,
        studentName: 'Alex Thompson',
        rollNumber: 'CS2022056',
        branch: 'CSE',
        year: 'II',
        eventName: 'Robotics Challenge',
        eventCategory: 'Technical',
        categoryColor: '#3B82F6',
        addedDate: '2025-11-03T10:30:00',
        daysWaiting: 3,
        autoPromote: true,
        notificationSent: false,
    },
    {
        id: 'WL003',
        position: 3,
        studentName: 'Emma Davis',
        rollNumber: 'CS2023034',
        branch: 'CSE',
        year: 'I',
        eventName: 'AI/ML Workshop',
        eventCategory: 'Workshops',
        categoryColor: '#8B5CF6',
        addedDate: '2025-11-04T14:20:00',
        daysWaiting: 2,
        autoPromote: false,
        notificationSent: false,
    },
    {
        id: 'WL004',
        position: 4,
        studentName: 'Daniel Lee',
        rollNumber: 'CS2021098',
        branch: 'CSE',
        year: 'III',
        eventName: 'Hackathon 2025',
        eventCategory: 'Hackathons',
        categoryColor: '#EF4444',
        addedDate: '2025-11-05T09:15:00',
        daysWaiting: 1,
        autoPromote: true,
        notificationSent: false,
    },
];

export default function WaitlistManagementPage() {
    const [selectedEvent, setSelectedEvent] = useState('All Events');
    const [autoPromoteEnabled, setAutoPromoteEnabled] = useState(true);

    const stats = {
        totalWaitlisted: waitlistData.length,
        avgWaitTime: Math.round(waitlistData.reduce((sum, w) => sum + w.daysWaiting, 0) / waitlistData.length),
        promoted: 12,
        dropoutRate: 8,
    };

    const handlePromote = (id: string) => {
        console.log('Promote from waitlist:', id);
    };

    const handleRemove = (id: string) => {
        console.log('Remove from waitlist:', id);
    };

    const handleNotify = (id: string) => {
        console.log('Notify waitlisted student:', id);
    };

    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-3">
                    <span>Dashboard</span>
                    <span>›</span>
                    <span>Registrations</span>
                    <span>›</span>
                    <span className="text-[#1A1A1A] font-medium">Waitlist Management</span>
                </div>

                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-[28px] font-semibold text-[#1A1A1A] mb-2">Waitlist Management</h1>
                        <p className="text-sm text-[#6B7280]">Manage event waitlists and auto-promotions</p>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-4 gap-6 mb-6">
                    <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
                        <div className="flex items-start justify-between mb-4">
                            <div className="w-12 h-12 bg-[#EFF6FF] rounded-lg flex items-center justify-center">
                                <Users className="w-6 h-6 text-[#3B82F6]" />
                            </div>
                        </div>
                        <div className="text-2xl font-semibold text-[#1A1A1A] mb-1">{stats.totalWaitlisted}</div>
                        <div className="text-sm text-[#6B7280]">On Waitlist</div>
                    </div>

                    <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
                        <div className="flex items-start justify-between mb-4">
                            <div className="w-12 h-12 bg-[#FEF3C7] rounded-lg flex items-center justify-center">
                                <Clock className="w-6 h-6 text-[#F59E0B]" />
                            </div>
                        </div>
                        <div className="text-2xl font-semibold text-[#1A1A1A] mb-1">{stats.avgWaitTime} days</div>
                        <div className="text-sm text-[#6B7280]">Avg Wait Time</div>
                    </div>

                    <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
                        <div className="flex items-start justify-between mb-4">
                            <div className="w-12 h-12 bg-[#D1FAE5] rounded-lg flex items-center justify-center">
                                <TrendingUp className="w-6 h-6 text-[#10B981]" />
                            </div>
                        </div>
                        <div className="text-2xl font-semibold text-[#1A1A1A] mb-1">{stats.promoted}</div>
                        <div className="text-sm text-[#6B7280]">Promoted This Month</div>
                    </div>

                    <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
                        <div className="flex items-start justify-between mb-4">
                            <div className="w-12 h-12 bg-[#FEE2E2] rounded-lg flex items-center justify-center">
                                <AlertCircle className="w-6 h-6 text-[#EF4444]" />
                            </div>
                        </div>
                        <div className="text-2xl font-semibold text-[#1A1A1A] mb-1">{stats.dropoutRate}%</div>
                        <div className="text-sm text-[#6B7280]">Dropout Rate</div>
                    </div>
                </div>

                {/* Auto-Promotion Settings */}
                <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 mb-6">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h3 className="text-lg font-semibold text-[#1A1A1A] mb-1">
                                Auto-Promotion Settings
                            </h3>
                            <p className="text-sm text-[#6B7280]">
                                Automatically promote waitlisted students when slots become available
                            </p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                checked={autoPromoteEnabled}
                                onChange={(e) => setAutoPromoteEnabled(e.target.checked)}
                                className="sr-only peer"
                            />
                            <div className="w-14 h-7 bg-[#E5E7EB] peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#DBEAFE] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:border-[#E5E7EB] after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-[#10B981]"></div>
                        </label>
                    </div>

                    {autoPromoteEnabled && (
                        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#E5E7EB]">
                            <div>
                                <label className="block text-sm font-medium text-[#6B7280] mb-2">
                                    Grace Period
                                </label>
                                <select className="w-full px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none">
                                    <option>24 hours</option>
                                    <option>48 hours</option>
                                    <option>72 hours</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-[#6B7280] mb-2">
                                    Notification Method
                                </label>
                                <select className="w-full px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none">
                                    <option>Email + SMS</option>
                                    <option>Email Only</option>
                                    <option>SMS Only</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-[#6B7280] mb-2">
                                    Priority Order
                                </label>
                                <select className="w-full px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none">
                                    <option>First Come First Serve</option>
                                    <option>By Year (Senior Priority)</option>
                                    <option>Random</option>
                                </select>
                            </div>
                        </div>
                    )}
                </div>

                {/* Event Filter */}
                <div className="flex items-center gap-3">
                    <label className="text-sm font-medium text-[#6B7280]">Filter by Event:</label>
                    <select
                        value={selectedEvent}
                        onChange={(e) => setSelectedEvent(e.target.value)}
                        className="px-4 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#1A1A1A] cursor-pointer"
                    >
                        <option>All Events</option>
                        <option>Robotics Challenge</option>
                        <option>AI/ML Workshop</option>
                        <option>Hackathon 2025</option>
                    </select>
                </div>
            </div>

            {/* Waitlist Queue */}
            <div className="space-y-3">
                {waitlistData.map((item) => (
                    <div
                        key={item.id}
                        className="bg-white rounded-xl border border-[#E5E7EB] p-6 hover:shadow-md transition-all"
                    >
                        <div className="flex items-center gap-6">
                            {/* Position */}
                            <div className="flex flex-col items-center">
                                <div className="w-16 h-16 bg-[#3B82F6] rounded-full flex items-center justify-center mb-2">
                                    <span className="text-2xl font-bold text-white">#{item.position}</span>
                                </div>
                                <div className="text-xs text-[#6B7280]">Position</div>
                            </div>

                            {/* Student Info */}
                            <div className="flex-1">
                                <h3 className="text-lg font-semibold text-[#1A1A1A] mb-1">
                                    {item.studentName}
                                </h3>
                                <div className="flex items-center gap-3 text-sm text-[#6B7280] mb-2">
                                    <span>{item.rollNumber}</span>
                                    <span>•</span>
                                    <span>{item.branch} - Year {item.year}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-sm font-medium text-[#1A1A1A]">
                                        {item.eventName}
                                    </span>
                                    <span
                                        className="px-2 py-0.5 rounded text-xs font-semibold text-white"
                                        style={{ backgroundColor: item.categoryColor }}
                                    >
                                        {item.eventCategory}
                                    </span>
                                </div>
                            </div>

                            {/* Wait Info */}
                            <div className="flex items-center gap-8">
                                <div className="text-center">
                                    <div className="flex items-center gap-2 mb-1">
                                        <Clock className="w-4 h-4 text-[#F59E0B]" />
                                        <span className="text-sm font-semibold text-[#1A1A1A]">
                                            {item.daysWaiting} days
                                        </span>
                                    </div>
                                    <div className="text-xs text-[#6B7280]">Waiting</div>
                                </div>

                                <div className="text-center">
                                    {item.autoPromote ? (
                                        <div className="flex items-center gap-1 px-3 py-1 bg-[#D1FAE5] rounded-full mb-1">
                                            <CheckCircle className="w-3 h-3 text-[#065F46]" />
                                            <span className="text-xs font-semibold text-[#065F46]">Auto-Promote</span>
                                        </div>
                                    ) : (
                                        <div className="px-3 py-1 bg-[#F3F4F6] rounded-full mb-1">
                                            <span className="text-xs font-semibold text-[#6B7280]">Manual</span>
                                        </div>
                                    )}
                                    <div className="text-xs text-[#6B7280]">Mode</div>
                                </div>

                                <div className="text-center">
                                    {item.notificationSent ? (
                                        <div className="w-8 h-8 bg-[#D1FAE5] rounded-full flex items-center justify-center mb-1">
                                            <CheckCircle className="w-5 h-5 text-[#10B981]" />
                                        </div>
                                    ) : (
                                        <div className="w-8 h-8 bg-[#F3F4F6] rounded-full flex items-center justify-center mb-1">
                                            <AlertCircle className="w-5 h-5 text-[#6B7280]" />
                                        </div>
                                    )}
                                    <div className="text-xs text-[#6B7280]">
                                        {item.notificationSent ? 'Notified' : 'Pending'}
                                    </div>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex flex-col gap-2">
                                <button
                                    onClick={() => handlePromote(item.id)}
                                    className="flex items-center justify-center gap-2 px-4 py-2 bg-[#10B981] text-white rounded-lg text-sm font-medium hover:bg-[#059669] transition-colors"
                                >
                                    <ArrowUp className="w-4 h-4" />
                                    Promote
                                </button>
                                <button
                                    onClick={() => handleNotify(item.id)}
                                    className="px-4 py-2 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] transition-colors"
                                >
                                    Notify
                                </button>
                                <button
                                    onClick={() => handleRemove(item.id)}
                                    className="px-4 py-2 bg-white hover:bg-[#FEE2E2] border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#EF4444] transition-colors"
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
