'use client';

import { useState } from 'react';
import { Download, TrendingUp, TrendingDown, Users, Target, Award, Clock } from 'lucide-react';

const eventPerformanceData = [
    {
        id: 1,
        name: 'AI/ML Workshop 2025',
        category: 'Workshops',
        categoryColor: '#8B5CF6',
        registrations: 145,
        capacity: 200,
        attendance: 132,
        revenue: 7250,
        rating: 4.8,
        completionRate: 91,
        trend: 'up',
        trendValue: '+12%',
    },
    {
        id: 2,
        name: 'Hackathon 2025',
        category: 'Hackathons',
        categoryColor: '#EF4444',
        registrations: 89,
        capacity: 100,
        attendance: 85,
        revenue: 6675,
        rating: 4.9,
        completionRate: 95,
        trend: 'up',
        trendValue: '+8%',
    },
    {
        id: 3,
        name: 'Tech Quiz Competition',
        category: 'Quizzes',
        categoryColor: '#F59E0B',
        registrations: 67,
        capacity: 150,
        attendance: 58,
        revenue: 0,
        rating: 4.5,
        completionRate: 87,
        trend: 'down',
        trendValue: '-5%',
    },
    {
        id: 4,
        name: 'Robotics Challenge',
        category: 'Technical',
        categoryColor: '#3B82F6',
        registrations: 45,
        capacity: 80,
        attendance: 42,
        revenue: 2700,
        rating: 4.7,
        completionRate: 93,
        trend: 'up',
        trendValue: '+15%',
    },
    {
        id: 5,
        name: 'Gaming Tournament',
        category: 'Fun Games',
        categoryColor: '#10B981',
        registrations: 120,
        capacity: 128,
        attendance: 115,
        revenue: 3600,
        rating: 4.6,
        completionRate: 96,
        trend: 'up',
        trendValue: '+20%',
    },
];

export default function EventAnalyticsPage() {
    const [dateRange, setDateRange] = useState('Last 30 Days');

    const totalRegistrations = eventPerformanceData.reduce((sum, event) => sum + event.registrations, 0);
    const totalRevenue = eventPerformanceData.reduce((sum, event) => sum + event.revenue, 0);
    const avgAttendanceRate = Math.round(
        eventPerformanceData.reduce((sum, event) => sum + (event.attendance / event.registrations) * 100, 0) /
        eventPerformanceData.length
    );
    const avgRating = (
        eventPerformanceData.reduce((sum, event) => sum + event.rating, 0) / eventPerformanceData.length
    ).toFixed(1);

    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-3">
                    <span>Dashboard</span>
                    <span>›</span>
                    <span>Events Management</span>
                    <span>›</span>
                    <span className="text-[#1A1A1A] font-medium">Event Analytics</span>
                </div>

                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-[28px] font-semibold text-[#1A1A1A] mb-2">Event Analytics</h1>
                        <p className="text-sm text-[#6B7280]">Track event performance and participant engagement</p>
                    </div>

                    <div className="flex items-center gap-3">
                        <select
                            value={dateRange}
                            onChange={(e) => setDateRange(e.target.value)}
                            className="px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#1A1A1A] cursor-pointer"
                        >
                            <option>Last 7 Days</option>
                            <option>Last 30 Days</option>
                            <option>Last 3 Months</option>
                            <option>Last 6 Months</option>
                            <option>This Year</option>
                            <option>All Time</option>
                        </select>

                        <button className="flex items-center gap-2 px-5 py-2.5 bg-[#1A1A1A] text-white rounded-lg text-sm font-medium hover:bg-[#2D2D2D] transition-colors">
                            <Download className="w-4 h-4" />
                            Export Report
                        </button>
                    </div>
                </div>
            </div>

            {/* Summary Metrics */}
            <div className="grid grid-cols-4 gap-6 mb-8">
                <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
                    <div className="flex items-start justify-between mb-4">
                        <div className="w-12 h-12 bg-[#EFF6FF] rounded-lg flex items-center justify-center">
                            <Users className="w-6 h-6 text-[#3B82F6]" />
                        </div>
                        <div className="flex items-center gap-1 text-[#10B981]">
                            <TrendingUp className="w-4 h-4" />
                            <span className="text-sm font-semibold">+12%</span>
                        </div>
                    </div>
                    <div className="text-2xl font-semibold text-[#1A1A1A] mb-1">{totalRegistrations}</div>
                    <div className="text-sm text-[#6B7280]">Total Registrations</div>
                </div>

                <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
                    <div className="flex items-start justify-between mb-4">
                        <div className="w-12 h-12 bg-[#F0FDF4] rounded-lg flex items-center justify-center">
                            <Target className="w-6 h-6 text-[#10B981]" />
                        </div>
                        <div className="flex items-center gap-1 text-[#10B981]">
                            <TrendingUp className="w-4 h-4" />
                            <span className="text-sm font-semibold">+8%</span>
                        </div>
                    </div>
                    <div className="text-2xl font-semibold text-[#1A1A1A] mb-1">{avgAttendanceRate}%</div>
                    <div className="text-sm text-[#6B7280]">Avg Attendance Rate</div>
                </div>

                <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
                    <div className="flex items-start justify-between mb-4">
                        <div className="w-12 h-12 bg-[#FEF3C7] rounded-lg flex items-center justify-center">
                            <Award className="w-6 h-6 text-[#F59E0B]" />
                        </div>
                        <div className="flex items-center gap-1 text-[#10B981]">
                            <TrendingUp className="w-4 h-4" />
                            <span className="text-sm font-semibold">+5%</span>
                        </div>
                    </div>
                    <div className="text-2xl font-semibold text-[#1A1A1A] mb-1">{avgRating}</div>
                    <div className="text-sm text-[#6B7280]">Average Rating</div>
                </div>

                <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
                    <div className="flex items-start justify-between mb-4">
                        <div className="w-12 h-12 bg-[#F5F3FF] rounded-lg flex items-center justify-center">
                            <Clock className="w-6 h-6 text-[#8B5CF6]" />
                        </div>
                        <div className="flex items-center gap-1 text-[#10B981]">
                            <TrendingUp className="w-4 h-4" />
                            <span className="text-sm font-semibold">+18%</span>
                        </div>
                    </div>
                    <div className="text-2xl font-semibold text-[#1A1A1A] mb-1">${totalRevenue.toLocaleString()}</div>
                    <div className="text-sm text-[#6B7280]">Total Revenue</div>
                </div>
            </div>

            {/* Event Performance Table */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] mb-8">
                <div className="px-6 py-4 border-b border-[#E5E7EB]">
                    <h2 className="text-lg font-semibold text-[#1A1A1A]">Event Performance</h2>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-[#E5E7EB] bg-[#F7F8FA]">
                                <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
                                    EVENT NAME
                                </th>
                                <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
                                    CATEGORY
                                </th>
                                <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
                                    REGISTRATIONS
                                </th>
                                <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
                                    ATTENDANCE
                                </th>
                                <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
                                    COMPLETION RATE
                                </th>
                                <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
                                    RATING
                                </th>
                                <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
                                    REVENUE
                                </th>
                                <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
                                    TREND
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {eventPerformanceData.map((event) => (
                                <tr
                                    key={event.id}
                                    className="border-b border-[#E5E7EB] hover:bg-[#F7F8FA] transition-colors"
                                >
                                    <td className="py-4 px-6">
                                        <div className="font-medium text-[#1A1A1A]">{event.name}</div>
                                    </td>
                                    <td className="py-4 px-6">
                                        <span
                                            className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold text-white"
                                            style={{ backgroundColor: event.categoryColor }}
                                        >
                                            {event.category}
                                        </span>
                                    </td>
                                    <td className="py-4 px-6">
                                        <div className="space-y-1">
                                            <div className="text-sm font-semibold text-[#1A1A1A]">
                                                {event.registrations}/{event.capacity}
                                            </div>
                                            <div className="h-1.5 bg-[#F3F4F6] rounded-full overflow-hidden w-24">
                                                <div
                                                    className="h-full rounded-full"
                                                    style={{
                                                        width: `${(event.registrations / event.capacity) * 100}%`,
                                                        backgroundColor: event.categoryColor,
                                                    }}
                                                ></div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-4 px-6">
                                        <div className="text-sm text-[#1A1A1A]">
                                            <span className="font-semibold">{event.attendance}</span>
                                            <span className="text-[#6B7280]">
                                                {' '}({Math.round((event.attendance / event.registrations) * 100)}%)
                                            </span>
                                        </div>
                                    </td>
                                    <td className="py-4 px-6">
                                        <div className="flex items-center gap-2">
                                            <div className="text-sm font-semibold text-[#1A1A1A]">{event.completionRate}%</div>
                                            <div className="w-16 h-1.5 bg-[#F3F4F6] rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-[#10B981] rounded-full"
                                                    style={{ width: `${event.completionRate}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-4 px-6">
                                        <div className="flex items-center gap-1">
                                            <span className="text-sm font-semibold text-[#1A1A1A]">{event.rating}</span>
                                            <span className="text-[#F59E0B]">★</span>
                                        </div>
                                    </td>
                                    <td className="py-4 px-6">
                                        <div className="text-sm font-semibold text-[#1A1A1A]">
                                            {event.revenue > 0 ? `$${event.revenue.toLocaleString()}` : 'Free'}
                                        </div>
                                    </td>
                                    <td className="py-4 px-6">
                                        <div
                                            className={`flex items-center gap-1 ${event.trend === 'up' ? 'text-[#10B981]' : 'text-[#EF4444]'
                                                }`}
                                        >
                                            {event.trend === 'up' ? (
                                                <TrendingUp className="w-4 h-4" />
                                            ) : (
                                                <TrendingDown className="w-4 h-4" />
                                            )}
                                            <span className="text-sm font-semibold">{event.trendValue}</span>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Category Comparison */}
            <div className="grid grid-cols-2 gap-6">
                <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
                    <h3 className="text-lg font-semibold text-[#1A1A1A] mb-6">Category Performance</h3>
                    <div className="space-y-4">
                        {[
                            { category: 'Workshops', count: 2, color: '#8B5CF6', percentage: 85 },
                            { category: 'Hackathons', count: 1, color: '#EF4444', percentage: 95 },
                            { category: 'Technical', count: 1, color: '#3B82F6', percentage: 80 },
                            { category: 'Fun Games', count: 1, color: '#10B981', percentage: 90 },
                            { category: 'Quizzes', count: 1, color: '#F59E0B', percentage: 75 },
                        ].map((cat) => (
                            <div key={cat.category}>
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-2">
                                        <div
                                            className="w-3 h-3 rounded-full"
                                            style={{ backgroundColor: cat.color }}
                                        ></div>
                                        <span className="text-sm font-medium text-[#1A1A1A]">{cat.category}</span>
                                        <span className="text-xs text-[#6B7280]">({cat.count} events)</span>
                                    </div>
                                    <span className="text-sm font-semibold text-[#1A1A1A]">{cat.percentage}%</span>
                                </div>
                                <div className="h-2 bg-[#F3F4F6] rounded-full overflow-hidden">
                                    <div
                                        className="h-full rounded-full transition-all"
                                        style={{
                                            width: `${cat.percentage}%`,
                                            backgroundColor: cat.color,
                                        }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
                    <h3 className="text-lg font-semibold text-[#1A1A1A] mb-6">Top Performing Events</h3>
                    <div className="space-y-4">
                        {eventPerformanceData
                            .sort((a, b) => b.completionRate - a.completionRate)
                            .slice(0, 5)
                            .map((event, index) => (
                                <div
                                    key={event.id}
                                    className="flex items-center justify-between p-3 bg-[#F7F8FA] rounded-lg"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center font-bold text-sm text-[#1A1A1A]">
                                            #{index + 1}
                                        </div>
                                        <div>
                                            <div className="text-sm font-medium text-[#1A1A1A]">{event.name}</div>
                                            <div className="text-xs text-[#6B7280]">{event.registrations} registrations</div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-sm font-semibold text-[#10B981]">{event.completionRate}%</div>
                                        <div className="text-xs text-[#6B7280]">completion</div>
                                    </div>
                                </div>
                            ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
