'use client';

import { useState } from 'react';
import { Trophy, Medal, Award, Plus, Edit, Trash2, Eye, Download } from 'lucide-react';

const winners = [
    {
        id: 1,
        eventName: 'Hackathon 2025',
        eventCategory: 'Hackathons',
        categoryColor: '#EF4444',
        eventDate: '2025-10-28',
        positions: [
            {
                rank: 1,
                teamName: 'Code Warriors',
                members: ['James Wilson', 'Alex Brown', 'Sara Lee'],
                project: 'AI-powered Study Assistant',
                prize: '$1000',
                certificate: true,
            },
            {
                rank: 2,
                teamName: 'Tech Innovators',
                members: ['Emily Chen', 'David Kim', 'Rachel Green'],
                project: 'Smart Campus Navigation',
                prize: '$500',
                certificate: true,
            },
            {
                rank: 3,
                teamName: 'Digital Dreamers',
                members: ['Michael Ross', 'Lisa Park', 'Tom Anderson'],
                project: 'Virtual Lab Simulator',
                prize: '$250',
                certificate: true,
            },
        ],
        isPublished: true,
        publishedDate: '2025-10-29T18:00:00',
    },
    {
        id: 2,
        eventName: 'AI/ML Workshop - Best Project',
        eventCategory: 'Workshops',
        categoryColor: '#8B5CF6',
        eventDate: '2025-11-01',
        positions: [
            {
                rank: 1,
                teamName: 'ML Masters',
                members: ['Ryan Korsgaard', 'Madelyn Lubin'],
                project: 'Image Classification Model',
                prize: 'Certificate + Internship Opportunity',
                certificate: true,
            },
            {
                rank: 2,
                teamName: 'Data Scientists',
                members: ['Abram Bergson', 'Sarah Johnson'],
                project: 'Sentiment Analysis Tool',
                prize: 'Certificate + Book Voucher',
                certificate: true,
            },
        ],
        isPublished: true,
        publishedDate: '2025-11-02T16:00:00',
    },
    {
        id: 3,
        eventName: 'Tech Quiz Competition',
        eventCategory: 'Quizzes',
        categoryColor: '#F59E0B',
        eventDate: '2025-11-03',
        positions: [
            {
                rank: 1,
                teamName: null,
                members: ['Philip Mango'],
                project: null,
                prize: 'Trophy + $200',
                certificate: true,
            },
            {
                rank: 2,
                teamName: null,
                members: ['Emma Davis'],
                project: null,
                prize: 'Medal + $100',
                certificate: true,
            },
            {
                rank: 3,
                teamName: null,
                members: ['Daniel Lee'],
                project: null,
                prize: 'Medal + $50',
                certificate: true,
            },
        ],
        isPublished: false,
        publishedDate: null,
    },
];

export default function WinnerAnnouncementsPage() {
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [filterStatus, setFilterStatus] = useState('all');

    const filteredWinners = winners.filter(w => {
        if (filterStatus === 'all') return true;
        if (filterStatus === 'published') return w.isPublished;
        if (filterStatus === 'draft') return !w.isPublished;
        return true;
    });

    const getRankIcon = (rank: number) => {
        switch (rank) {
            case 1:
                return <Trophy className="w-6 h-6 text-[#F59E0B]" />;
            case 2:
                return <Medal className="w-6 h-6 text-[#9CA3AF]" />;
            case 3:
                return <Medal className="w-6 h-6 text-[#CD7F32]" />;
            default:
                return <Award className="w-6 h-6 text-[#6B7280]" />;
        }
    };

    const getRankColor = (rank: number) => {
        switch (rank) {
            case 1:
                return 'bg-gradient-to-r from-[#FEF3C7] to-[#FDE68A]';
            case 2:
                return 'bg-gradient-to-r from-[#F3F4F6] to-[#E5E7EB]';
            case 3:
                return 'bg-gradient-to-r from-[#FED7AA] to-[#FDBA74]';
            default:
                return 'bg-[#F7F8FA]';
        }
    };

    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-3">
                    <span>Dashboard</span>
                    <span>›</span>
                    <span>Content Management</span>
                    <span>›</span>
                    <span className="text-[#1A1A1A] font-medium">Winner Announcements</span>
                </div>

                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-[28px] font-semibold text-[#1A1A1A] mb-2">Winner Announcements</h1>
                        <p className="text-sm text-[#6B7280]">Announce and manage event winners and prizes</p>
                    </div>

                    <button
                        onClick={() => setShowCreateModal(true)}
                        className="flex items-center gap-2 px-5 py-3 bg-[#10B981] text-white rounded-lg text-sm font-medium hover:bg-[#059669] transition-colors shadow-sm"
                    >
                        <Plus className="w-5 h-5" />
                        Announce Winners
                    </button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-4 gap-4 mb-6">
                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="text-sm text-[#6B7280] mb-1">Total Events</div>
                        <div className="text-2xl font-semibold text-[#1A1A1A]">{winners.length}</div>
                    </div>
                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="text-sm text-[#6B7280] mb-1">Published</div>
                        <div className="text-2xl font-semibold text-[#10B981]">
                            {winners.filter(w => w.isPublished).length}
                        </div>
                    </div>
                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="text-sm text-[#6B7280] mb-1">Total Winners</div>
                        <div className="text-2xl font-semibold text-[#1A1A1A]">
                            {winners.reduce((sum, w) => sum + w.positions.length, 0)}
                        </div>
                    </div>
                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="text-sm text-[#6B7280] mb-1">Certificates Issued</div>
                        <div className="text-2xl font-semibold text-[#F59E0B]">
                            {winners.reduce((sum, w) => sum + w.positions.filter(p => p.certificate).length, 0)}
                        </div>
                    </div>
                </div>

                {/* Filters */}
                <div className="flex items-center gap-3">
                    {['all', 'published', 'draft'].map((status) => (
                        <button
                            key={status}
                            onClick={() => setFilterStatus(status)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors capitalize ${filterStatus === status
                                    ? 'bg-[#1A1A1A] text-white'
                                    : 'bg-white border border-[#E5E7EB] text-[#6B7280] hover:bg-[#F7F8FA]'
                                }`}
                        >
                            {status}
                        </button>
                    ))}
                </div>
            </div>

            {/* Winners List */}
            <div className="space-y-8">
                {filteredWinners.map((event) => (
                    <div key={event.id} className="bg-white rounded-xl border border-[#E5E7EB] overflow-hidden">
                        {/* Event Header */}
                        <div className="px-6 py-4 bg-[#F7F8FA] border-b border-[#E5E7EB] flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                                    <Trophy className="w-6 h-6 text-[#F59E0B]" />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h3 className="text-lg font-semibold text-[#1A1A1A]">
                                            {event.eventName}
                                        </h3>
                                        <span
                                            className="px-2.5 py-0.5 rounded-full text-xs font-semibold text-white"
                                            style={{ backgroundColor: event.categoryColor }}
                                        >
                                            {event.eventCategory}
                                        </span>
                                        {event.isPublished ? (
                                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-[#D1FAE5] text-[#065F46] rounded-full text-xs font-semibold">
                                                <Eye className="w-3 h-3" />
                                                Published
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-[#FEF3C7] text-[#92400E] rounded-full text-xs font-semibold">
                                                Draft
                                            </span>
                                        )}
                                    </div>
                                    <div className="text-xs text-[#6B7280] mt-1">
                                        Event Date: {new Date(event.eventDate).toLocaleDateString('en-US', {
                                            month: 'long',
                                            day: 'numeric',
                                            year: 'numeric',
                                        })}
                                        {event.publishedDate && (
                                            <span>
                                                {' • '}Published: {new Date(event.publishedDate).toLocaleDateString('en-US', {
                                                    month: 'short',
                                                    day: 'numeric',
                                                })}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-2">
                                {!event.isPublished && (
                                    <button className="px-4 py-2 bg-[#10B981] text-white rounded-lg text-sm font-medium hover:bg-[#059669] transition-colors">
                                        Publish
                                    </button>
                                )}
                                <button className="p-2 bg-white hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg transition-colors">
                                    <Edit className="w-4 h-4 text-[#6B7280]" />
                                </button>
                                <button className="p-2 bg-white hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg transition-colors">
                                    <Download className="w-4 h-4 text-[#6B7280]" />
                                </button>
                                <button className="p-2 bg-white hover:bg-[#FEE2E2] border border-[#E5E7EB] rounded-lg transition-colors">
                                    <Trash2 className="w-4 h-4 text-[#EF4444]" />
                                </button>
                            </div>
                        </div>

                        {/* Winners */}
                        <div className="p-6 space-y-4">
                            {event.positions.map((position) => (
                                <div
                                    key={position.rank}
                                    className={`${getRankColor(position.rank)} rounded-xl border-2 ${position.rank === 1
                                            ? 'border-[#F59E0B]'
                                            : position.rank === 2
                                                ? 'border-[#9CA3AF]'
                                                : position.rank === 3
                                                    ? 'border-[#CD7F32]'
                                                    : 'border-[#E5E7EB]'
                                        } p-6`}
                                >
                                    <div className="flex items-center gap-6">
                                        {/* Rank Badge */}
                                        <div className="flex flex-col items-center">
                                            <div
                                                className={`w-16 h-16 rounded-full flex items-center justify-center ${position.rank === 1
                                                        ? 'bg-[#F59E0B]'
                                                        : position.rank === 2
                                                            ? 'bg-[#9CA3AF]'
                                                            : position.rank === 3
                                                                ? 'bg-[#CD7F32]'
                                                                : 'bg-[#6B7280]'
                                                    }`}
                                            >
                                                {getRankIcon(position.rank)}
                                            </div>
                                            <div className="mt-2 text-sm font-bold text-[#1A1A1A]">
                                                {position.rank === 1 ? '1st' : position.rank === 2 ? '2nd' : '3rd'} Place
                                            </div>
                                        </div>

                                        {/* Winner Details */}
                                        <div className="flex-1">
                                            {position.teamName && (
                                                <h4 className="text-lg font-bold text-[#1A1A1A] mb-2">
                                                    {position.teamName}
                                                </h4>
                                            )}
                                            <div className="flex items-center gap-2 mb-2">
                                                <span className="text-sm font-medium text-[#1A1A1A]">Team Members:</span>
                                                <span className="text-sm text-[#6B7280]">
                                                    {position.members.join(', ')}
                                                </span>
                                            </div>
                                            {position.project && (
                                                <div className="flex items-center gap-2 mb-2">
                                                    <span className="text-sm font-medium text-[#1A1A1A]">Project:</span>
                                                    <span className="text-sm text-[#6B7280]">{position.project}</span>
                                                </div>
                                            )}
                                            <div className="flex items-center gap-4 mt-3">
                                                <div className="flex items-center gap-2">
                                                    <Award className="w-4 h-4 text-[#10B981]" />
                                                    <span className="text-sm font-semibold text-[#10B981]">
                                                        {position.prize}
                                                    </span>
                                                </div>
                                                {position.certificate && (
                                                    <span className="text-xs px-2 py-1 bg-white border border-[#E5E7EB] rounded-full text-[#6B7280]">
                                                        ✓ Certificate Issued
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        {/* Winner Photo Placeholder */}
                                        <div className="w-24 h-24 bg-[#F3F4F6] rounded-lg flex items-center justify-center border-2 border-white shadow-sm">
                                            <span className="text-3xl">🏆</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* Create Winner Announcement Modal */}
            {showCreateModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl max-w-3xl w-full p-6 max-h-[90vh] overflow-y-auto">
                        <h3 className="text-xl font-semibold text-[#1A1A1A] mb-6">
                            Announce Event Winners
                        </h3>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                    Select Event <span className="text-[#EF4444]">*</span>
                                </label>
                                <select className="w-full px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]">
                                    <option>Gaming Tournament</option>
                                    <option>Robotics Challenge</option>
                                    <option>Coding Competition</option>
                                </select>
                            </div>

                            <div className="border-t border-[#E5E7EB] pt-4">
                                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-4">1st Place Winner</h4>
                                <div className="grid grid-cols-2 gap-4">
                                    <input
                                        type="text"
                                        placeholder="Team/Student Name"
                                        className="px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Prize Amount/Description"
                                        className="px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
                                    />
                                </div>
                                <input
                                    type="text"
                                    placeholder="Project Name (if applicable)"
                                    className="w-full mt-3 px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
                                />
                            </div>

                            <div className="border-t border-[#E5E7EB] pt-4">
                                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-4">2nd Place Winner</h4>
                                <div className="grid grid-cols-2 gap-4">
                                    <input
                                        type="text"
                                        placeholder="Team/Student Name"
                                        className="px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Prize Amount/Description"
                                        className="px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
                                    />
                                </div>
                            </div>

                            <div className="border-t border-[#E5E7EB] pt-4">
                                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-4">3rd Place Winner</h4>
                                <div className="grid grid-cols-2 gap-4">
                                    <input
                                        type="text"
                                        placeholder="Team/Student Name"
                                        className="px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Prize Amount/Description"
                                        className="px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
                                    />
                                </div>
                            </div>

                            <div className="flex items-center gap-2 pt-4">
                                <input type="checkbox" className="w-4 h-4 rounded border-[#E5E7EB]" />
                                <label className="text-sm text-[#1A1A1A]">Generate certificates automatically</label>
                            </div>

                            <div className="flex items-center gap-2">
                                <input type="checkbox" className="w-4 h-4 rounded border-[#E5E7EB]" />
                                <label className="text-sm text-[#1A1A1A]">Send email notifications to winners</label>
                            </div>
                        </div>

                        <div className="flex gap-3 mt-6">
                            <button
                                onClick={() => setShowCreateModal(false)}
                                className="flex-1 px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] hover:bg-[#F7F8FA] transition-colors"
                            >
                                Cancel
                            </button>
                            <button className="px-4 py-3 bg-[#F7F8FA] border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] hover:bg-[#F3F4F6] transition-colors">
                                Save as Draft
                            </button>
                            <button className="flex-1 px-4 py-3 bg-[#10B981] text-white rounded-lg text-sm font-medium hover:bg-[#059669] transition-colors">
                                Publish Winners
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
