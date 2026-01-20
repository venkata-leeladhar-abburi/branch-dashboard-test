'use client';

import { useState } from 'react';
import { Search, Download, Mail, CheckCircle, Users, Calendar, Award } from 'lucide-react';

const confirmedRegistrations = [
    {
        id: 'REG001',
        studentName: 'Ryan Korsgaard',
        rollNumber: 'CS2021001',
        branch: 'CSE',
        year: 'III',
        eventName: 'AI/ML Workshop',
        eventCategory: 'Workshops',
        categoryColor: '#8B5CF6',
        confirmedDate: '2025-11-05T10:30:00',
        eventDate: '2025-11-15T10:00:00',
        attendance: 'present',
        certificateIssued: true,
        rating: 5,
    },
    {
        id: 'REG002',
        studentName: 'Madelyn Lubin',
        rollNumber: 'CS2021045',
        branch: 'CSE',
        year: 'III',
        eventName: 'Hackathon 2025',
        eventCategory: 'Hackathons',
        categoryColor: '#EF4444',
        confirmedDate: '2025-11-04T14:20:00',
        eventDate: '2025-11-20T09:00:00',
        attendance: 'present',
        certificateIssued: true,
        rating: 5,
    },
    {
        id: 'REG005',
        studentName: 'Sarah Johnson',
        rollNumber: 'CS2023012',
        branch: 'CSE',
        year: 'I',
        eventName: 'Gaming Tournament',
        eventCategory: 'Fun Games',
        categoryColor: '#10B981',
        confirmedDate: '2025-11-01T11:20:00',
        eventDate: '2025-11-25T15:00:00',
        attendance: 'absent',
        certificateIssued: false,
        rating: 0,
    },
];

export default function ConfirmedRegistrationsPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedEvent, setSelectedEvent] = useState('All Events');

    const filteredRegistrations = confirmedRegistrations.filter(reg => {
        const matchesSearch = reg.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            reg.rollNumber.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesEvent = selectedEvent === 'All Events' || reg.eventName === selectedEvent;
        return matchesSearch && matchesEvent;
    });

    const stats = {
        total: confirmedRegistrations.length,
        attended: confirmedRegistrations.filter(r => r.attendance === 'present').length,
        certificatesIssued: confirmedRegistrations.filter(r => r.certificateIssued).length,
        avgRating: (confirmedRegistrations.reduce((sum, r) => sum + r.rating, 0) / confirmedRegistrations.filter(r => r.rating > 0).length).toFixed(1),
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
                    <span className="text-[#1A1A1A] font-medium">Confirmed Registrations</span>
                </div>

                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-[28px] font-semibold text-[#1A1A1A] mb-2">Confirmed Registrations</h1>
                        <p className="text-sm text-[#6B7280]">View all confirmed event registrations and attendance</p>
                    </div>

                    <div className="flex items-center gap-3">
                        <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] hover:bg-[#F7F8FA] transition-colors">
                            <Mail className="w-4 h-4" />
                            Send Reminder
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2.5 bg-[#1A1A1A] text-white rounded-lg text-sm font-medium hover:bg-[#2D2D2D] transition-colors">
                            <Download className="w-4 h-4" />
                            Export List
                        </button>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-4 gap-6 mb-6">
                    <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
                        <div className="flex items-start justify-between mb-4">
                            <div className="w-12 h-12 bg-[#D1FAE5] rounded-lg flex items-center justify-center">
                                <CheckCircle className="w-6 h-6 text-[#10B981]" />
                            </div>
                        </div>
                        <div className="text-2xl font-semibold text-[#1A1A1A] mb-1">{stats.total}</div>
                        <div className="text-sm text-[#6B7280]">Total Confirmed</div>
                    </div>

                    <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
                        <div className="flex items-start justify-between mb-4">
                            <div className="w-12 h-12 bg-[#EFF6FF] rounded-lg flex items-center justify-center">
                                <Users className="w-6 h-6 text-[#3B82F6]" />
                            </div>
                        </div>
                        <div className="text-2xl font-semibold text-[#1A1A1A] mb-1">{stats.attended}</div>
                        <div className="text-sm text-[#6B7280]">Attended Events</div>
                    </div>

                    <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
                        <div className="flex items-start justify-between mb-4">
                            <div className="w-12 h-12 bg-[#FEF3C7] rounded-lg flex items-center justify-center">
                                <Award className="w-6 h-6 text-[#F59E0B]" />
                            </div>
                        </div>
                        <div className="text-2xl font-semibold text-[#1A1A1A] mb-1">{stats.certificatesIssued}</div>
                        <div className="text-sm text-[#6B7280]">Certificates Issued</div>
                    </div>

                    <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
                        <div className="flex items-start justify-between mb-4">
                            <div className="w-12 h-12 bg-[#F5F3FF] rounded-lg flex items-center justify-center">
                                <span className="text-xl">⭐</span>
                            </div>
                        </div>
                        <div className="text-2xl font-semibold text-[#1A1A1A] mb-1">{stats.avgRating}</div>
                        <div className="text-sm text-[#6B7280]">Average Rating</div>
                    </div>
                </div>

                {/* Filters */}
                <div className="flex items-center justify-between">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
                        <input
                            type="text"
                            placeholder="Search by name or roll number..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A] focus:border-transparent"
                        />
                    </div>

                    <select
                        value={selectedEvent}
                        onChange={(e) => setSelectedEvent(e.target.value)}
                        className="px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#1A1A1A] cursor-pointer"
                    >
                        <option>All Events</option>
                        <option>AI/ML Workshop</option>
                        <option>Hackathon 2025</option>
                        <option>Gaming Tournament</option>
                    </select>
                </div>
            </div>

            {/* Registrations Grid */}
            <div className="grid grid-cols-1 gap-4">
                {filteredRegistrations.map((reg) => (
                    <div
                        key={reg.id}
                        className="bg-white rounded-xl border border-[#E5E7EB] p-6 hover:shadow-md transition-all"
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-6 flex-1">
                                {/* Student Info */}
                                <div className="flex items-center gap-4">
                                    <div className="w-14 h-14 bg-[#10B981] rounded-full flex items-center justify-center">
                                        <CheckCircle className="w-7 h-7 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold text-[#1A1A1A] mb-1">
                                            {reg.studentName}
                                        </h3>
                                        <div className="flex items-center gap-3 text-sm text-[#6B7280]">
                                            <span>{reg.rollNumber}</span>
                                            <span>•</span>
                                            <span>{reg.branch} - Year {reg.year}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Event Info */}
                                <div className="flex-1 px-6 border-l border-r border-[#E5E7EB]">
                                    <div className="text-sm text-[#6B7280] mb-1">Event</div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-sm font-semibold text-[#1A1A1A]">
                                            {reg.eventName}
                                        </span>
                                        <span
                                            className="px-2 py-0.5 rounded text-xs font-semibold text-white"
                                            style={{ backgroundColor: reg.categoryColor }}
                                        >
                                            {reg.eventCategory}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2 mt-2 text-xs text-[#6B7280]">
                                        <Calendar className="w-3 h-3" />
                                        <span>
                                            {new Date(reg.eventDate).toLocaleDateString('en-US', {
                                                month: 'short',
                                                day: 'numeric',
                                                hour: '2-digit',
                                                minute: '2-digit',
                                            })}
                                        </span>
                                    </div>
                                </div>

                                {/* Status Info */}
                                <div className="flex items-center gap-8">
                                    <div>
                                        <div className="text-sm text-[#6B7280] mb-1">Attendance</div>
                                        <div>
                                            {reg.attendance === 'present' ? (
                                                <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#D1FAE5] text-[#065F46] rounded-full text-xs font-semibold">
                                                    <CheckCircle className="w-3 h-3" />
                                                    Present
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#FEE2E2] text-[#991B1B] rounded-full text-xs font-semibold">
                                                    Absent
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    <div>
                                        <div className="text-sm text-[#6B7280] mb-1">Certificate</div>
                                        <div>
                                            {reg.certificateIssued ? (
                                                <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#FEF3C7] text-[#92400E] rounded-full text-xs font-semibold">
                                                    <Award className="w-3 h-3" />
                                                    Issued
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#F3F4F6] text-[#6B7280] rounded-full text-xs font-semibold">
                                                    Pending
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {reg.rating > 0 && (
                                        <div>
                                            <div className="text-sm text-[#6B7280] mb-1">Rating</div>
                                            <div className="flex items-center gap-1">
                                                <span className="text-lg font-semibold text-[#1A1A1A]">{reg.rating}</span>
                                                <span className="text-[#F59E0B]">★</span>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex flex-col gap-2">
                                <button className="px-4 py-2 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] transition-colors">
                                    View Details
                                </button>
                                {!reg.certificateIssued && (
                                    <button className="px-4 py-2 bg-[#10B981] hover:bg-[#059669] text-white rounded-lg text-sm font-medium transition-colors">
                                        Issue Certificate
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
