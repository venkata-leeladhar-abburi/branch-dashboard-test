'use client';

import { useState } from 'react';
import { Trophy, TrendingUp, Award, Star, Plus, Edit, Trash2, Download } from 'lucide-react';

const achievements = [
    {
        id: 1,
        title: 'Best Department Award 2024',
        category: 'Excellence',
        categoryColor: '#F59E0B',
        year: '2024',
        awardedBy: 'University',
        description: 'CSE Department recognized for outstanding academic performance and research contributions',
        image: 'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=600&h=400&fit=crop',
        metrics: {
            ranking: '1st',
            score: '9.8/10',
            participants: '15 Departments',
        },
        isHighlighted: true,
    },
    {
        id: 2,
        title: 'Smart India Hackathon - Winners',
        category: 'Competition',
        categoryColor: '#EF4444',
        year: '2024',
        awardedBy: 'Government of India',
        description: '3 teams from CSE won prizes in the national level hackathon',
        image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&h=400&fit=crop',
        metrics: {
            teams: '3 Teams',
            prizeWorth: '₹5 Lakhs',
            level: 'National',
        },
        isHighlighted: true,
    },
    {
        id: 3,
        title: 'Research Paper Publications',
        category: 'Research',
        categoryColor: '#8B5CF6',
        year: '2024',
        awardedBy: 'IEEE & ACM',
        description: '45+ research papers published in international journals and conferences',
        image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&h=400&fit=crop',
        metrics: {
            papers: '45 Papers',
            citations: '280+',
            impactFactor: 'High',
        },
        isHighlighted: false,
    },
    {
        id: 4,
        title: '100% Placement Record',
        category: 'Placements',
        categoryColor: '#10B981',
        year: '2024',
        awardedBy: 'Department Achievement',
        description: 'All eligible students from batch 2024 successfully placed in reputed companies',
        image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop',
        metrics: {
            placed: '100%',
            avgPackage: '₹12 LPA',
            highest: '₹45 LPA',
        },
        isHighlighted: false,
    },
    {
        id: 5,
        title: 'Best Innovation Lab',
        category: 'Infrastructure',
        categoryColor: '#06B6D4',
        year: '2024',
        awardedBy: 'State Government',
        description: 'CSE Innovation Lab recognized as the best in the state',
        image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&h=400&fit=crop',
        metrics: {
            projects: '120+',
            funding: '₹50 Lakhs',
            startups: '8 Startups',
        },
        isHighlighted: false,
    },
    {
        id: 6,
        title: 'International Collaborations',
        category: 'Global',
        categoryColor: '#3B82F6',
        year: '2024',
        awardedBy: 'Multiple Universities',
        description: 'MoUs signed with 12 international universities for research and student exchange',
        image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&h=400&fit=crop',
        metrics: {
            universities: '12',
            countries: '8 Countries',
            exchanges: '25 Students',
        },
        isHighlighted: false,
    },
];

export default function BranchAchievementsPage() {
    const [filterCategory, setFilterCategory] = useState('All');
    const [filterYear, setFilterYear] = useState('All');

    const categories = ['All', 'Excellence', 'Competition', 'Research', 'Placements', 'Infrastructure', 'Global'];
    const years = ['All', '2024', '2023', '2022'];

    const filteredAchievements = achievements.filter(achievement => {
        const matchesCategory = filterCategory === 'All' || achievement.category === filterCategory;
        const matchesYear = filterYear === 'All' || achievement.year === filterYear;
        return matchesCategory && matchesYear;
    });

    const highlightedAchievements = filteredAchievements.filter(a => a.isHighlighted);
    const regularAchievements = filteredAchievements.filter(a => !a.isHighlighted);

    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-3">
                    <span>Dashboard</span>
                    <span>›</span>
                    <span>Achievements</span>
                    <span>›</span>
                    <span className="text-[#1A1A1A] font-medium">Branch Achievements</span>
                </div>

                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-[28px] font-semibold text-[#1A1A1A] mb-2">Branch Achievements</h1>
                        <p className="text-sm text-[#6B7280]">Showcase CSE Department's accomplishments and milestones</p>
                    </div>

                    <div className="flex items-center gap-3">
                        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] hover:bg-[#F7F8FA] transition-colors">
                            <Download className="w-4 h-4" />
                            Export Report
                        </button>
                        <button className="flex items-center gap-2 px-5 py-3 bg-[#10B981] text-white rounded-lg text-sm font-medium hover:bg-[#059669] transition-colors shadow-sm">
                            <Plus className="w-5 h-5" />
                            Add Achievement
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
                                <div className="text-sm text-[#6B7280]">Total Achievements</div>
                                <div className="text-2xl font-semibold text-[#1A1A1A]">{achievements.length}</div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-[#DBEAFE] rounded-lg flex items-center justify-center">
                                <Star className="w-5 h-5 text-[#3B82F6]" />
                            </div>
                            <div>
                                <div className="text-sm text-[#6B7280]">Highlighted</div>
                                <div className="text-2xl font-semibold text-[#1A1A1A]">
                                    {achievements.filter(a => a.isHighlighted).length}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-[#D1FAE5] rounded-lg flex items-center justify-center">
                                <Award className="w-5 h-5 text-[#10B981]" />
                            </div>
                            <div>
                                <div className="text-sm text-[#6B7280]">This Year</div>
                                <div className="text-2xl font-semibold text-[#1A1A1A]">
                                    {achievements.filter(a => a.year === '2024').length}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-[#F5F3FF] rounded-lg flex items-center justify-center">
                                <TrendingUp className="w-5 h-5 text-[#8B5CF6]" />
                            </div>
                            <div>
                                <div className="text-sm text-[#6B7280]">Growth Rate</div>
                                <div className="text-2xl font-semibold text-[#10B981]">+28%</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Filters */}
                <div className="flex items-center justify-between">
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

                    <select
                        value={filterYear}
                        onChange={(e) => setFilterYear(e.target.value)}
                        className="px-4 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#1A1A1A] cursor-pointer"
                    >
                        {years.map(year => (
                            <option key={year} value={year}>{year === 'All' ? 'All Years' : year}</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Highlighted Achievements */}
            {highlightedAchievements.length > 0 && (
                <div className="mb-8">
                    <div className="flex items-center gap-2 mb-4">
                        <Star className="w-5 h-5 text-[#F59E0B] fill-current" />
                        <h2 className="text-lg font-semibold text-[#1A1A1A]">Highlighted Achievements</h2>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        {highlightedAchievements.map((achievement) => (
                            <div
                                key={achievement.id}
                                className="bg-white rounded-xl border-2 border-[#F59E0B] overflow-hidden hover:shadow-xl transition-all group"
                            >
                                {/* Image */}
                                <div className="relative aspect-video overflow-hidden bg-[#1A1A1A]">
                                    <img
                                        src={achievement.image}
                                        alt={achievement.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                    <div className="absolute top-4 left-4">
                                        <span
                                            className="px-3 py-1.5 rounded-full text-xs font-semibold text-white shadow-lg"
                                            style={{ backgroundColor: achievement.categoryColor }}
                                        >
                                            {achievement.category}
                                        </span>
                                    </div>
                                    <div className="absolute top-4 right-4">
                                        <div className="w-10 h-10 bg-[#F59E0B] rounded-full flex items-center justify-center shadow-lg">
                                            <Star className="w-5 h-5 text-white fill-current" />
                                        </div>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6">
                                    <div className="flex items-center gap-2 mb-3">
                                        <h3 className="text-xl font-bold text-[#1A1A1A]">
                                            {achievement.title}
                                        </h3>
                                    </div>

                                    <p className="text-sm text-[#6B7280] mb-4 leading-relaxed">
                                        {achievement.description}
                                    </p>

                                    <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-4">
                                        <Award className="w-4 h-4" />
                                        <span>{achievement.awardedBy}</span>
                                        <span>•</span>
                                        <span>{achievement.year}</span>
                                    </div>

                                    {/* Metrics */}
                                    <div className="grid grid-cols-3 gap-3 mb-4 pb-4 border-b border-[#E5E7EB]">
                                        {Object.entries(achievement.metrics).map(([key, value]) => (
                                            <div key={key} className="text-center">
                                                <div className="text-sm font-bold text-[#1A1A1A]">{value}</div>
                                                <div className="text-xs text-[#6B7280] capitalize">{key.replace(/([A-Z])/g, ' $1')}</div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Actions */}
                                    <div className="flex gap-2">
                                        <button className="flex-1 px-4 py-2 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] transition-colors">
                                            View Details
                                        </button>
                                        <button className="p-2 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg transition-colors">
                                            <Edit className="w-4 h-4 text-[#6B7280]" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Regular Achievements */}
            <div className="grid grid-cols-3 gap-6">
                {regularAchievements.map((achievement) => (
                    <div
                        key={achievement.id}
                        className="bg-white rounded-xl border border-[#E5E7EB] overflow-hidden hover:shadow-lg transition-all group"
                    >
                        {/* Image */}
                        <div className="relative aspect-video overflow-hidden bg-[#F7F8FA]">
                            <img
                                src={achievement.image}
                                alt={achievement.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            <div className="absolute top-3 left-3">
                                <span
                                    className="px-2.5 py-1 rounded-full text-xs font-semibold text-white"
                                    style={{ backgroundColor: achievement.categoryColor }}
                                >
                                    {achievement.category}
                                </span>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="p-5">
                            <h3 className="text-base font-semibold text-[#1A1A1A] mb-2 line-clamp-2">
                                {achievement.title}
                            </h3>

                            <p className="text-sm text-[#6B7280] mb-3 line-clamp-2">
                                {achievement.description}
                            </p>

                            <div className="flex items-center gap-2 text-xs text-[#6B7280] mb-3">
                                <Award className="w-3 h-3" />
                                <span>{achievement.awardedBy}</span>
                                <span>•</span>
                                <span>{achievement.year}</span>
                            </div>

                            {/* Metrics */}
                            <div className="grid grid-cols-3 gap-2 mb-3 pb-3 border-b border-[#E5E7EB]">
                                {Object.entries(achievement.metrics).map(([key, value]) => (
                                    <div key={key} className="text-center">
                                        <div className="text-xs font-bold text-[#1A1A1A]">{value}</div>
                                        <div className="text--[10px] text-[#6B7280] capitalize">{key.replace(/([A-Z])/g, ' $1')}</div>
                                    </div>
                                ))}
                            </div>

                            {/* Actions */}
                            <div className="flex gap-2">
                                <button className="flex-1 px-3 py-1.5 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg text-xs font-medium text-[#1A1A1A] transition-colors">
                                    Details
                                </button>
                                <button className="p-1.5 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg transition-colors">
                                    <Edit className="w-3 h-3 text-[#6B7280]" />
                                </button>
                                <button className="p-1.5 bg-[#FEE2E2] hover:bg-[#FECACA] rounded-lg transition-colors">
                                    <Trash2 className="w-3 h-3 text-[#EF4444]" />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
