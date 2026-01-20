'use client';

import { useState } from 'react';
import { GraduationCap, Medal, BookOpen, Award, TrendingUp, Download, Plus } from 'lucide-react';

const academicData = {
    toppers: [
        {
            id: 1,
            name: 'Sarah Johnson',
            rollNumber: 'CS2021089',
            photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop',
            year: 'IV',
            cgpa: 9.95,
            rank: 1,
            achievements: ['University Gold Medalist', 'Perfect GPA in 6 Semesters', 'Research Scholar'],
        },
        {
            id: 2,
            name: 'Ryan Korsgaard',
            rollNumber: 'CS2021001',
            photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop',
            year: 'IV',
            cgpa: 9.88,
            rank: 2,
            achievements: ['Best Project Award', '5 Research Papers Published', 'Google Summer of Code'],
        },
        {
            id: 3,
            name: 'Madelyn Lubin',
            rollNumber: 'CS2021045',
            photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop',
            year: 'IV',
            cgpa: 9.76,
            rank: 3,
            achievements: ['Dean\'s List - All Semesters', 'Hackathon Winner', 'Microsoft Internship'],
        },
    ],
    yearWise: [
        {
            year: 'I Year',
            totalStudents: 120,
            avgCGPA: 8.2,
            distinctions: 45,
            firstClass: 65,
            passPercentage: 98,
        },
        {
            year: 'II Year',
            totalStudents: 118,
            avgCGPA: 8.5,
            distinctions: 52,
            firstClass: 58,
            passPercentage: 99,
        },
        {
            year: 'III Year',
            totalStudents: 115,
            avgCGPA: 8.7,
            distinctions: 58,
            firstClass: 50,
            passPercentage: 99,
        },
        {
            year: 'IV Year',
            totalStudents: 112,
            avgCGPA: 8.9,
            distinctions: 65,
            firstClass: 42,
            passPercentage: 100,
        },
    ],
    scholarships: [
        {
            id: 1,
            name: 'Merit Scholarship',
            studentsAwarded: 45,
            totalAmount: '₹22.5 Lakhs',
            criteria: 'CGPA > 9.0',
        },
        {
            id: 2,
            name: 'Research Excellence Grant',
            studentsAwarded: 12,
            totalAmount: '₹12 Lakhs',
            criteria: 'Published Research Papers',
        },
        {
            id: 3,
            name: 'Fee Waiver Scholarship',
            studentsAwarded: 28,
            totalAmount: '₹14 Lakhs',
            criteria: 'CGPA > 8.5 + Financial Need',
        },
    ],
};

export default function AcademicAchievementsPage() {
    const [selectedYear, setSelectedYear] = useState('All Years');

    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-3">
                    <span>Dashboard</span>
                    <span>›</span>
                    <span>Achievements</span>
                    <span>›</span>
                    <span className="text-[#1A1A1A] font-medium">Academic Achievements</span>
                </div>

                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-[28px] font-semibold text-[#1A1A1A] mb-2">Academic Achievements</h1>
                        <p className="text-sm text-[#6B7280]">Track student performance and academic excellence</p>
                    </div>

                    <div className="flex items-center gap-3">
                        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] hover:bg-[#F7F8FA] transition-colors">
                            <Download className="w-4 h-4" />
                            Download Report
                        </button>
                        <button className="flex items-center gap-2 px-5 py-3 bg-[#10B981] text-white rounded-lg text-sm font-medium hover:bg-[#059669] transition-colors shadow-sm">
                            <Plus className="w-5 h-5" />
                            Add Record
                        </button>
                    </div>
                </div>

                {/* Overall Stats */}
                <div className="grid grid-cols-5 gap-4 mb-8">
                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-10 h-10 bg-[#DBEAFE] rounded-lg flex items-center justify-center">
                                <GraduationCap className="w-5 h-5 text-[#3B82F6]" />
                            </div>
                        </div>
                        <div className="text-2xl font-semibold text-[#1A1A1A] mb-1">465</div>
                        <div className="text-sm text-[#6B7280]">Total Students</div>
                    </div>

                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-10 h-10 bg-[#FEF3C7] rounded-lg flex items-center justify-center">
                                <Medal className="w-5 h-5 text-[#F59E0B]" />
                            </div>
                        </div>
                        <div className="text-2xl font-semibold text-[#1A1A1A] mb-1">8.6</div>
                        <div className="text-sm text-[#6B7280]">Average CGPA</div>
                    </div>

                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-10 h-10 bg-[#D1FAE5] rounded-lg flex items-center justify-center">
                                <Award className="w-5 h-5 text-[#10B981]" />
                            </div>
                        </div>
                        <div className="text-2xl font-semibold text-[#1A1A1A] mb-1">220</div>
                        <div className="text-sm text-[#6B7280]">Distinctions</div>
                    </div>

                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-10 h-10 bg-[#F5F3FF] rounded-lg flex items-center justify-center">
                                <BookOpen className="w-5 h-5 text-[#8B5CF6]" />
                            </div>
                        </div>
                        <div className="text-2xl font-semibold text-[#1A1A1A] mb-1">99%</div>
                        <div className="text-sm text-[#6B7280]">Pass Rate</div>
                    </div>

                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-10 h-10 bg-[#DCFCE7] rounded-lg flex items-center justify-center">
                                <TrendingUp className="w-5 h-5 text-[#10B981]" />
                            </div>
                        </div>
                        <div className="text-2xl font-semibold text-[#10B981] mb-1">+12%</div>
                        <div className="text-sm text-[#6B7280]">Growth</div>
                    </div>
                </div>
            </div>

            {/* University Toppers */}
            <div className="mb-8">
                <h2 className="text-lg font-semibold text-[#1A1A1A] mb-4">University Toppers</h2>
                <div className="grid grid-cols-3 gap-6">
                    {academicData.toppers.map((topper, index) => (
                        <div
                            key={topper.id}
                            className={`bg-white rounded-xl border-2 overflow-hidden hover:shadow-xl transition-all ${index === 0 ? 'border-[#F59E0B]' : index === 1 ? 'border-[#9CA3AF]' : 'border-[#CD7F32]'
                                }`}
                        >
                            {/* Rank Badge */}
                            <div
                                className={`h-24 relative flex items-center justify-center ${index === 0
                                        ? 'bg-gradient-to-br from-[#FEF3C7] to-[#FDE68A]'
                                        : index === 1
                                            ? 'bg-gradient-to-br from-[#F3F4F6] to-[#E5E7EB]'
                                            : 'bg-gradient-to-br from-[#FED7AA] to-[#FDBA74]'
                                    }`}
                            >
                                <div className="text-center">
                                    <div
                                        className={`text-5xl font-bold ${index === 0 ? 'text-[#F59E0B]' : index === 1 ? 'text-[#6B7280]' : 'text-[#CD7F32]'
                                            }`}
                                    >
                                        #{topper.rank}
                                    </div>
                                    <div className="text-xs font-semibold text-[#1A1A1A]">University Rank</div>
                                </div>
                            </div>

                            {/* Photo */}
                            <div className="px-6 -mt-12 mb-4 text-center">
                                <img
                                    src={topper.photo}
                                    alt={topper.name}
                                    className="w-24 h-24 rounded-full border-4 border-white shadow-lg object-cover mx-auto"
                                />
                            </div>

                            {/* Details */}
                            <div className="px-6 pb-6 text-center">
                                <h3 className="text-lg font-bold text-[#1A1A1A] mb-1">{topper.name}</h3>
                                <div className="text-sm text-[#6B7280] mb-3">
                                    {topper.rollNumber} • Year {topper.year}
                                </div>

                                {/* CGPA */}
                                <div className="inline-block px-6 py-3 bg-[#F7F8FA] rounded-xl mb-4">
                                    <div className="text-xs text-[#6B7280] mb-1">CGPA</div>
                                    <div className="text-3xl font-bold text-[#1A1A1A]">{topper.cgpa}</div>
                                </div>

                                {/* Achievements */}
                                <div className="mb-4">
                                    <div className="text-xs font-semibold text-[#6B7280] mb-2">KEY ACHIEVEMENTS</div>
                                    <ul className="space-y-1">
                                        {topper.achievements.map((achievement, idx) => (
                                            <li key={idx} className="text-xs text-[#1A1A1A] flex items-center gap-2">
                                                <Award className="w-3 h-3 text-[#10B981] flex-shrink-0" />
                                                <span>{achievement}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <button className="w-full px-4 py-2 bg-[#1A1A1A] text-white rounded-lg text-sm font-medium hover:bg-[#2D2D2D] transition-colors">
                                    View Profile
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Year-wise Performance */}
            <div className="mb-8">
                <h2 className="text-lg font-semibold text-[#1A1A1A] mb-4">Year-wise Performance</h2>
                <div className="bg-white rounded-xl border border-[#E5E7EB] overflow-hidden">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-[#E5E7EB] bg-[#F7F8FA]">
                                <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">YEAR</th>
                                <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">TOTAL STUDENTS</th>
                                <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">AVG CGPA</th>
                                <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">DISTINCTIONS</th>
                                <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">FIRST CLASS</th>
                                <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">PASS %</th>
                            </tr>
                        </thead>
                        <tbody>
                            {academicData.yearWise.map((data, index) => (
                                <tr key={index} className="border-b border-[#E5E7EB] hover:bg-[#F7F8FA] transition-colors">
                                    <td className="py-4 px-6 font-semibold text-[#1A1A1A]">{data.year}</td>
                                    <td className="py-4 px-6 text-[#6B7280]">{data.totalStudents}</td>
                                    <td className="py-4 px-6">
                                        <span className="font-semibold text-[#1A1A1A]">{data.avgCGPA}</span>
                                    </td>
                                    <td className="py-4 px-6">
                                        <div className="flex items-center gap-3">
                                            <span className="font-semibold text-[#10B981]">{data.distinctions}</span>
                                            <div className="flex-1 h-2 bg-[#F3F4F6] rounded-full overflow-hidden max-w-[100px]">
                                                <div
                                                    className="h-full bg-[#10B981] rounded-full"
                                                    style={{ width: `${(data.distinctions / data.totalStudents) * 100}%` }}
                                                />
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-4 px-6 text-[#6B7280]">{data.firstClass}</td>
                                    <td className="py-4 px-6">
                                        <span className="inline-block px-3 py-1 bg-[#D1FAE5] text-[#065F46] rounded-full text-xs font-semibold">
                                            {data.passPercentage}%
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Scholarships Awarded */}
            <div>
                <h2 className="text-lg font-semibold text-[#1A1A1A] mb-4">Scholarships Awarded (2024)</h2>
                <div className="grid grid-cols-3 gap-6">
                    {academicData.scholarships.map((scholarship) => (
                        <div key={scholarship.id} className="bg-white rounded-xl border border-[#E5E7EB] p-6 hover:shadow-md transition-all">
                            <div className="flex items-start justify-between mb-4">
                                <div className="w-12 h-12 bg-[#FEF3C7] rounded-lg flex items-center justify-center">
                                    <Award className="w-6 h-6 text-[#F59E0B]" />
                                </div>
                                <div className="text-right">
                                    <div className="text-2xl font-bold text-[#10B981]">{scholarship.totalAmount}</div>
                                    <div className="text-xs text-[#6B7280]">Total Value</div>
                                </div>
                            </div>

                            <h3 className="text-base font-semibold text-[#1A1A1A] mb-2">{scholarship.name}</h3>

                            <div className="flex items-center gap-2 mb-3">
                                <GraduationCap className="w-4 h-4 text-[#6B7280]" />
                                <span className="text-sm text-[#6B7280]">
                                    {scholarship.studentsAwarded} students awarded
                                </span>
                            </div>

                            <div className="px-3 py-2 bg-[#F7F8FA] rounded-lg">
                                <div className="text-xs text-[#6B7280] mb-1">Criteria</div>
                                <div className="text-sm text-[#1A1A1A] font-medium">{scholarship.criteria}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
