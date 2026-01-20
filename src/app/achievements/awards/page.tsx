'use client';

import { useState } from 'react';
import { Award, Trophy, Medal, Star, Calendar, Plus, Download } from 'lucide-react';

const awards = [
    {
        id: 1,
        title: 'Best Faculty Award',
        category: 'Faculty Excellence',
        categoryColor: '#3B82F6',
        recipient: 'Dr. Sarah Johnson',
        recipientType: 'faculty',
        photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
        awardedBy: 'University',
        date: '2024-11-15',
        year: '2024',
        description: 'Outstanding contribution to teaching and research in Computer Science',
        achievements: [
            '15+ research papers published',
            '95% student satisfaction rating',
            'Innovative teaching methodologies',
        ],
    },
    {
        id: 2,
        title: 'Young Researcher Award',
        category: 'Research Excellence',
        categoryColor: '#8B5CF6',
        recipient: 'Dr. Michael Chen',
        recipientType: 'faculty',
        photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop',
        awardedBy: 'IEEE',
        date: '2024-10-20',
        year: '2024',
        description: 'Recognition for breakthrough research in Machine Learning',
        achievements: [
            'Published in top-tier conferences',
            'Patent filed for ML algorithm',
            'Industry collaboration',
        ],
    },
    {
        id: 3,
        title: 'Outstanding Student Award',
        category: 'Student Achievement',
        categoryColor: '#10B981',
        recipient: 'Ryan Korsgaard',
        recipientType: 'student',
        photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
        awardedBy: 'Department',
        date: '2024-09-15',
        year: '2024',
        description: 'Excellence in academics and extracurricular activities',
        achievements: [
            'CGPA: 9.88',
            'Google Summer of Code',
            '5 hackathon wins',
        ],
    },
    {
        id: 4,
        title: 'Best Department Award',
        category: 'Department Excellence',
        categoryColor: '#F59E0B',
        recipient: 'CSE Department',
        recipientType: 'department',
        photo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=200&h=200&fit=crop',
        awardedBy: 'State Government',
        date: '2024-08-10',
        year: '2024',
        description: 'Overall excellence in academic and research activities',
        achievements: [
            '100% placement record',
            '45+ research publications',
            'State-of-the-art infrastructure',
        ],
    },
    {
        id: 5,
        title: 'Innovation in Teaching',
        category: 'Teaching Innovation',
        categoryColor: '#EF4444',
        recipient: 'Prof. Emily Davis',
        recipientType: 'faculty',
        photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
        awardedBy: 'University',
        date: '2024-07-05',
        year: '2024',
        description: 'Pioneering new teaching methods using AI and VR',
        achievements: [
            'Developed VR lab simulations',
            'AI-powered assessment tools',
            'Student engagement +40%',
        ],
    },
    {
        id: 6,
        title: 'Best Project Award',
        category: 'Student Achievement',
        categoryColor: '#10B981',
        recipient: 'Team CodeWarriors',
        recipientType: 'student',
        photo: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=200&h=200&fit=crop',
        awardedBy: 'Smart India Hackathon',
        date: '2024-06-20',
        year: '2024',
        description: 'AI-powered healthcare diagnosis system',
        achievements: [
            '1st Prize - National Level',
            'Prize worth ₹1 Lakh',
            'Patent pending',
        ],
    },
];

export default function AwardsRecognitionPage() {
    const [filterCategory, setFilterCategory] = useState('All');
    const [filterYear, setFilterYear] = useState('2024');

    const categories = [
        'All',
        'Faculty Excellence',
        'Research Excellence',
        'Student Achievement',
        'Department Excellence',
        'Teaching Innovation',
    ];

    const filteredAwards = awards.filter(award => {
        const matchesCategory = filterCategory === 'All' || award.category === filterCategory;
        const matchesYear = award.year === filterYear;
        return matchesCategory && matchesYear;
    });

    const stats = {
        total: awards.length,
        faculty: awards.filter(a => a.recipientType === 'faculty').length,
        student: awards.filter(a => a.recipientType === 'student').length,
        department: awards.filter(a => a.recipientType === 'department').length,
    };

    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-3">
                    <span>Dashboard</span>
                    <span>›</span>
                    <span>Achievements</span>
                    <span>›</span>
                    <span className="text-[#1A1A1A] font-medium">Awards & Recognition</span>
                </div>

                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-[28px] font-semibold text-[#1A1A1A] mb-2">Awards & Recognition</h1>
                        <p className="text-sm text-[#6B7280]">Celebrate achievements and honors received by faculty and students</p>
                    </div>

                    <div className="flex items-center gap-3">
                        <select
                            value={filterYear}
                            onChange={(e) => setFilterYear(e.target.value)}
                            className="px-4 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#1A1A1A] cursor-pointer"
                        >
                            <option value="2024">2024</option>
                            <option value="2023">2023</option>
                            <option value="2022">2022</option>
                        </select>
                        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] hover:bg-[#F7F8FA] transition-colors">
                            <Download className="w-4 h-4" />
                            Export
                        </button>
                        <button className="flex items-center gap-2 px-5 py-3 bg-[#10B981] text-white rounded-lg text-sm font-medium hover:bg-[#059669] transition-colors shadow-sm">
                            <Plus className="w-5 h-5" />
                            Add Award
                        </button>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-4 gap-4 mb-6">
                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-[#FEF3C7] rounded-lg flex items-center justify-center">
                                <Trophy className="w-5 h-5 text-[#F59E0B]" />
                            </div>
                            <div>
                                <div className="text-sm text-[#6B7280]">Total Awards</div>
                                <div className="text-2xl font-semibold text-[#1A1A1A]">{stats.total}</div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-[#DBEAFE] rounded-lg flex items-center justify-center">
                                <Award className="w-5 h-5 text-[#3B82F6]" />
                            </div>
                            <div>
                                <div className="text-sm text-[#6B7280]">Faculty</div>
                                <div className="text-2xl font-semibold text-[#1A1A1A]">{stats.faculty}</div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-[#D1FAE5] rounded-lg flex items-center justify-center">
                                <Medal className="w-5 h-5 text-[#10B981]" />
                            </div>
                            <div>
                                <div className="text-sm text-[#6B7280]">Student</div>
                                <div className="text-2xl font-semibold text-[#1A1A1A]">{stats.student}</div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-[#F5F3FF] rounded-lg flex items-center justify-center">
                                <Star className="w-5 h-5 text-[#8B5CF6]" />
                            </div>
                            <div>
                                <div className="text-sm text-[#6B7280]">Department</div>
                                <div className="text-2xl font-semibold text-[#1A1A1A]">{stats.department}</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Filters */}
                <div className="flex items-center gap-3">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setFilterCategory(category)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filterCategory === category
                                    ? 'bg-[#1A1A1A] text-white'
                                    : 'bg-white border border-[#E5E7EB] text-[#6B7280] hover:bg-[#F7F8FA]'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            </div>

            {/* Awards Grid */}
            <div className="grid grid-cols-2 gap-6">
                {filteredAwards.map((award) => (
                    <div
                        key={award.id}
                        className="bg-white rounded-xl border border-[#E5E7EB] overflow-hidden hover:shadow-lg transition-all"
                    >
                        {/* Header with gradient */}
                        <div
                            className="h-24 relative"
                            style={{
                                background: `linear-gradient(135deg, ${award.categoryColor}20 0%, ${award.categoryColor}40 100%)`,
                            }}
                        >
                            <div className="absolute top-4 left-4">
                                <span
                                    className="px-3 py-1.5 rounded-full text-xs font-semibold text-white shadow-md"
                                    style={{ backgroundColor: award.categoryColor }}
                                >
                                    {award.category}
                                </span>
                            </div>
                            <div className="absolute top-4 right-4">
                                <div
                                    className="w-12 h-12 rounded-full flex items-center justify-center shadow-md"
                                    style={{ backgroundColor: award.categoryColor }}
                                >
                                    <Trophy className="w-6 h-6 text-white" />
                                </div>
                            </div>
                        </div>

                        {/* Recipient Photo */}
                        <div className="px-6 -mt-12 mb-4">
                            <img
                                src={award.photo}
                                alt={award.recipient}
                                className="w-20 h-20 rounded-full border-4 border-white shadow-lg object-cover"
                            />
                        </div>

                        {/* Content */}
                        <div className="px-6 pb-6">
                            <h3 className="text-xl font-bold text-[#1A1A1A] mb-1">
                                {award.title}
                            </h3>
                            <div className="text-base font-semibold text-[#6B7280] mb-3">
                                {award.recipient}
                            </div>

                            <p className="text-sm text-[#6B7280] mb-4 leading-relaxed">
                                {award.description}
                            </p>

                            {/* Award Details */}
                            <div className="flex items-center gap-4 mb-4 pb-4 border-b border-[#E5E7EB]">
                                <div className="flex items-center gap-2 text-sm text-[#6B7280]">
                                    <Award className="w-4 h-4" />
                                    <span>{award.awardedBy}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-[#6B7280]">
                                    <Calendar className="w-4 h-4" />
                                    <span>
                                        {new Date(award.date).toLocaleDateString('en-US', {
                                            month: 'short',
                                            day: 'numeric',
                                            year: 'numeric',
                                        })}
                                    </span>
                                </div>
                            </div>

                            {/* Achievements */}
                            <div className="mb-4">
                                <div className="text-xs font-semibold text-[#6B7280] mb-2">KEY HIGHLIGHTS</div>
                                <ul className="space-y-1.5">
                                    {award.achievements.map((achievement, index) => (
                                        <li key={index} className="flex items-start gap-2 text-sm text-[#1A1A1A]">
                                            <Star className="w-4 h-4 text-[#F59E0B] flex-shrink-0 mt-0.5 fill-current" />
                                            <span>{achievement}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Actions */}
                            <div className="flex gap-2">
                                <button className="flex-1 px-4 py-2 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] transition-colors">
                                    View Details
                                </button>
                                <button className="px-4 py-2 bg-[#1A1A1A] hover:bg-[#2D2D2D] text-white rounded-lg text-sm font-medium transition-colors">
                                    Share
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Achievement Timeline */}
            <div className="mt-8 bg-white rounded-xl border border-[#E5E7EB] p-6">
                <h3 className="text-lg font-semibold text-[#1A1A1A] mb-4">2024 Timeline</h3>
                <div className="relative">
                    {/* Timeline line */}
                    <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-[#E5E7EB]" />

                    {/* Timeline items */}
                    <div className="space-y-6">
                        {filteredAwards
                            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                            .map((award) => (
                                <div key={award.id} className="relative pl-16">
                                    <div
                                        className="absolute left-3 w-6 h-6 rounded-full flex items-center justify-center"
                                        style={{ backgroundColor: award.categoryColor }}
                                    >
                                        <div className="w-2 h-2 bg-white rounded-full" />
                                    </div>
                                    <div className="bg-[#F7F8FA] rounded-lg p-4">
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <div className="font-semibold text-[#1A1A1A] mb-1">{award.title}</div>
                                                <div className="text-sm text-[#6B7280]">
                                                    {award.recipient} • {award.awardedBy}
                                                </div>
                                            </div>
                                            <div className="text-sm text-[#6B7280]">
                                                {new Date(award.date).toLocaleDateString('en-US', {
                                                    month: 'short',
                                                    day: 'numeric',
                                                })}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
