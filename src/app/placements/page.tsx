'use client';

import { useState } from 'react';
import { Briefcase, TrendingUp, DollarSign, Building2, Users, Target, Download, Plus, Trophy } from 'lucide-react';

const placementData = {
    overview: {
        totalStudents: 112,
        studentsPlaced: 112,
        placementPercentage: 100,
        avgPackage: '₹12 LPA',
        highestPackage: '₹45 LPA',
        companiesVisited: 85,
    },
    topCompanies: [
        {
            id: 1,
            name: 'Google',
            logo: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=100&h=100&fit=crop',
            studentsPlaced: 8,
            avgPackage: '₹38 LPA',
            highestPackage: '₹45 LPA',
            roles: ['SDE', 'ML Engineer'],
        },
        {
            id: 2,
            name: 'Microsoft',
            logo: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=100&h=100&fit=crop',
            studentsPlaced: 12,
            avgPackage: '₹32 LPA',
            highestPackage: '₹42 LPA',
            roles: ['SDE', 'Cloud Engineer'],
        },
        {
            id: 3,
            name: 'Amazon',
            logo: 'https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=100&h=100&fit=crop',
            studentsPlaced: 10,
            avgPackage: '₹28 LPA',
            highestPackage: '₹40 LPA',
            roles: ['SDE', 'DevOps'],
        },
        {
            id: 4,
            name: 'Adobe',
            logo: 'https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?w=100&h=100&fit=crop',
            studentsPlaced: 6,
            avgPackage: '₹25 LPA',
            highestPackage: '₹35 LPA',
            roles: ['SDE', 'Frontend'],
        },
        {
            id: 5,
            name: 'Goldman Sachs',
            logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop',
            studentsPlaced: 7,
            avgPackage: '₹22 LPA',
            highestPackage: '₹30 LPA',
            roles: ['Analyst', 'Developer'],
        },
        {
            id: 6,
            name: 'Flipkart',
            logo: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=100&h=100&fit=crop',
            studentsPlaced: 9,
            avgPackage: '₹18 LPA',
            highestPackage: '₹25 LPA',
            roles: ['SDE', 'Product'],
        },
    ],
    packageDistribution: [
        { range: '40+ LPA', count: 8, percentage: 7 },
        { range: '30-40 LPA', count: 15, percentage: 13 },
        { range: '20-30 LPA', count: 25, percentage: 22 },
        { range: '15-20 LPA', count: 32, percentage: 29 },
        { range: '10-15 LPA', count: 20, percentage: 18 },
        { range: '5-10 LPA', count: 12, percentage: 11 },
    ],
    yearComparison: [
        { year: '2020', placed: 98, percentage: 95, avgPackage: 8.5 },
        { year: '2021', placed: 105, percentage: 97, avgPackage: 9.2 },
        { year: '2022', placed: 108, percentage: 98, avgPackage: 10.5 },
        { year: '2023', placed: 110, percentage: 99, avgPackage: 11.2 },
        { year: '2024', placed: 112, percentage: 100, avgPackage: 12.0 },
    ],
};

export default function PlacementRecordsPage() {
    const [selectedYear, setSelectedYear] = useState('2024');

    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-3">
                    <span>Dashboard</span>
                    <span>›</span>
                    <span>Achievements</span>
                    <span>›</span>
                    <span className="text-[#1A1A1A] font-medium">Placement Records</span>
                </div>

                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-[28px] font-semibold text-[#1A1A1A] mb-2">Placement Records</h1>
                        <p className="text-sm text-[#6B7280]">Track placement statistics and company details</p>
                    </div>

                    <div className="flex items-center gap-3">
                        <select
                            value={selectedYear}
                            onChange={(e) => setSelectedYear(e.target.value)}
                            className="px-4 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#1A1A1A] cursor-pointer"
                        >
                            <option value="2024">2024</option>
                            <option value="2023">2023</option>
                            <option value="2022">2022</option>
                        </select>
                        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] hover:bg-[#F7F8FA] transition-colors">
                            <Download className="w-4 h-4" />
                            Export Report
                        </button>
                        <button className="flex items-center gap-2 px-5 py-3 bg-[#10B981] text-white rounded-lg text-sm font-medium hover:bg-[#059669] transition-colors shadow-sm">
                            <Plus className="w-5 h-5" />
                            Add Record
                        </button>
                    </div>
                </div>

                {/* Key Metrics */}
                <div className="grid grid-cols-6 gap-4 mb-8">
                    <div className="bg-white rounded-xl border border-[#E5E7EB] p-5">
                        <div className="w-12 h-12 bg-[#D1FAE5] rounded-lg flex items-center justify-center mb-3">
                            <Target className="w-6 h-6 text-[#10B981]" />
                        </div>
                        <div className="text-2xl font-bold text-[#10B981] mb-1">
                            {placementData.overview.placementPercentage}%
                        </div>
                        <div className="text-sm text-[#6B7280]">Placement Rate</div>
                    </div>

                    <div className="bg-white rounded-xl border border-[#E5E7EB] p-5">
                        <div className="w-12 h-12 bg-[#DBEAFE] rounded-lg flex items-center justify-center mb-3">
                            <Users className="w-6 h-6 text-[#3B82F6]" />
                        </div>
                        <div className="text-2xl font-bold text-[#1A1A1A] mb-1">
                            {placementData.overview.studentsPlaced}
                        </div>
                        <div className="text-sm text-[#6B7280]">Students Placed</div>
                    </div>

                    <div className="bg-white rounded-xl border border-[#E5E7EB] p-5">
                        <div className="w-12 h-12 bg-[#FEF3C7] rounded-lg flex items-center justify-center mb-3">
                            <DollarSign className="w-6 h-6 text-[#F59E0B]" />
                        </div>
                        <div className="text-2xl font-bold text-[#1A1A1A] mb-1">
                            {placementData.overview.avgPackage}
                        </div>
                        <div className="text-sm text-[#6B7280]">Average Package</div>
                    </div>

                    <div className="bg-white rounded-xl border border-[#E5E7EB] p-5">
                        <div className="w-12 h-12 bg-[#F5F3FF] rounded-lg flex items-center justify-center mb-3">
                            <TrendingUp className="w-6 h-6 text-[#8B5CF6]" />
                        </div>
                        <div className="text-2xl font-bold text-[#8B5CF6] mb-1">
                            {placementData.overview.highestPackage}
                        </div>
                        <div className="text-sm text-[#6B7280]">Highest Package</div>
                    </div>

                    <div className="bg-white rounded-xl border border-[#E5E7EB] p-5">
                        <div className="w-12 h-12 bg-[#FEE2E2] rounded-lg flex items-center justify-center mb-3">
                            <Building2 className="w-6 h-6 text-[#EF4444]" />
                        </div>
                        <div className="text-2xl font-bold text-[#1A1A1A] mb-1">
                            {placementData.overview.companiesVisited}
                        </div>
                        <div className="text-sm text-[#6B7280]">Companies</div>
                    </div>

                    <div className="bg-white rounded-xl border border-[#E5E7EB] p-5">
                        <div className="w-12 h-12 bg-[#DCFCE7] rounded-lg flex items-center justify-center mb-3">
                            <Briefcase className="w-6 h-6 text-[#10B981]" />
                        </div>
                        <div className="text-2xl font-bold text-[#10B981] mb-1">
                            {placementData.overview.totalStudents}
                        </div>
                        <div className="text-sm text-[#6B7280]">Total Students</div>
                    </div>
                </div>
            </div>

            {/* Top Recruiting Companies */}
            <div className="mb-8">
                <h2 className="text-lg font-semibold text-[#1A1A1A] mb-4">Top Recruiting Companies</h2>
                <div className="grid grid-cols-3 gap-6">
                    {placementData.topCompanies.map((company) => (
                        <div
                            key={company.id}
                            className="bg-white rounded-xl border border-[#E5E7EB] p-6 hover:shadow-lg transition-all"
                        >
                            <div className="flex items-start gap-4 mb-4">
                                <img
                                    src={company.logo}
                                    alt={company.name}
                                    className="w-16 h-16 rounded-lg object-cover border border-[#E5E7EB]"
                                />
                                <div className="flex-1">
                                    <h3 className="text-lg font-semibold text-[#1A1A1A] mb-1">{company.name}</h3>
                                    <div className="flex items-center gap-2 text-sm text-[#6B7280]">
                                        <Users className="w-4 h-4" />
                                        <span>{company.studentsPlaced} students placed</span>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3 mb-4">
                                <div className="p-3 bg-[#F7F8FA] rounded-lg">
                                    <div className="text-xs text-[#6B7280] mb-1">Average Package</div>
                                    <div className="text-sm font-bold text-[#1A1A1A]">{company.avgPackage}</div>
                                </div>
                                <div className="p-3 bg-[#F7F8FA] rounded-lg">
                                    <div className="text-xs text-[#6B7280] mb-1">Highest Package</div>
                                    <div className="text-sm font-bold text-[#10B981]">{company.highestPackage}</div>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {company.roles.map((role, index) => (
                                    <span
                                        key={index}
                                        className="px-2.5 py-1 bg-[#EFF6FF] text-[#1E40AF] rounded-full text-xs font-medium"
                                    >
                                        {role}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Package Distribution & Year Comparison */}
            <div className="grid grid-cols-2 gap-6 mb-8">
                {/* Package Distribution */}
                <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
                    <h3 className="text-lg font-semibold text-[#1A1A1A] mb-4">Package Distribution</h3>
                    <div className="space-y-4">
                        {placementData.packageDistribution.map((pkg, index) => (
                            <div key={index}>
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-sm font-medium text-[#1A1A1A]">{pkg.range}</span>
                                    <div className="flex items-center gap-3">
                                        <span className="text-sm text-[#6B7280]">{pkg.count} students</span>
                                        <span className="text-sm font-semibold text-[#1A1A1A]">{pkg.percentage}%</span>
                                    </div>
                                </div>
                                <div className="h-3 bg-[#F3F4F6] rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-gradient-to-r from-[#10B981] to-[#059669] rounded-full transition-all"
                                        style={{ width: `${pkg.percentage}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* 5-Year Trend */}
                <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
                    <h3 className="text-lg font-semibold text-[#1A1A1A] mb-4">5-Year Placement Trend</h3>
                    <div className="space-y-4">
                        {placementData.yearComparison.map((year, index) => (
                            <div key={index} className={`p-4 rounded-lg ${year.year === '2024' ? 'bg-[#D1FAE5] border-2 border-[#10B981]' : 'bg-[#F7F8FA]'}`}>
                                <div className="flex items-center justify-between mb-3">
                                    <span className="text-base font-bold text-[#1A1A1A]">{year.year}</span>
                                    <div className="flex items-center gap-4">
                                        <div className="text-right">
                                            <div className="text-xs text-[#6B7280]">Placed</div>
                                            <div className="text-sm font-semibold text-[#1A1A1A]">{year.placed}</div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-xs text-[#6B7280]">Rate</div>
                                            <div className="text-sm font-semibold text-[#10B981]">{year.percentage}%</div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-xs text-[#6B7280]">Avg PKG</div>
                                            <div className="text-sm font-semibold text-[#1A1A1A]">₹{year.avgPackage}L</div>
                                        </div>
                                    </div>
                                </div>
                                <div className="h-2 bg-white bg-opacity-50 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-[#10B981] rounded-full transition-all"
                                        style={{ width: `${year.percentage}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Success Stories Banner */}
            <div className="bg-gradient-to-r from-[#1A1A1A] to-[#3B82F6] rounded-xl p-8 text-white">
                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="text-2xl font-bold mb-2">🎉 100% Placement Achievement!</h3>
                        <p className="text-lg opacity-90">
                            All {placementData.overview.totalStudents} eligible students from batch 2024 successfully placed
                        </p>
                        <div className="flex items-center gap-6 mt-4">
                            <div>
                                <div className="text-sm opacity-75">Highest Package</div>
                                <div className="text-2xl font-bold">{placementData.overview.highestPackage}</div>
                            </div>
                            <div>
                                <div className="text-sm opacity-75">Average Package</div>
                                <div className="text-2xl font-bold">{placementData.overview.avgPackage}</div>
                            </div>
                            <div>
                                <div className="text-sm opacity-75">Top Recruiters</div>
                                <div className="text-2xl font-bold">{placementData.overview.companiesVisited}+</div>
                            </div>
                        </div>
                    </div>
                    <div className="w-32 h-32 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                        <Trophy className="w-16 h-16" />
                    </div>
                </div>
            </div>
        </div>
    );
}
