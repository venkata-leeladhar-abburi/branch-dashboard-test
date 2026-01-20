'use client';

import { useState } from 'react';
import { Plus, Megaphone, Pin, Edit, Trash2, Eye, Send, Calendar, Users } from 'lucide-react';

const announcements = [
    {
        id: 1,
        title: 'Registration Deadline Extended',
        content: 'The registration deadline for AI/ML Workshop has been extended to November 15, 2025. All interested students can register now.',
        category: 'Important',
        categoryColor: '#EF4444',
        isPinned: true,
        createdBy: 'CSE Admin',
        createdDate: '2025-11-05T10:30:00',
        expiryDate: '2025-11-15T23:59:00',
        status: 'active',
        viewCount: 1245,
        targetAudience: 'All Students',
    },
    {
        id: 2,
        title: 'Hackathon 2025 - Team Formation',
        content: 'Team formation portal is now open for Hackathon 2025. Maximum team size is 5 members. Form your teams before November 10.',
        category: 'Events',
        categoryColor: '#3B82F6',
        isPinned: true,
        createdBy: 'CSE Admin',
        createdDate: '2025-11-04T14:20:00',
        expiryDate: '2025-11-10T23:59:00',
        status: 'active',
        viewCount: 892,
        targetAudience: 'III & IV Year',
    },
    {
        id: 3,
        title: 'Venue Change - Tech Quiz',
        content: 'Tech Quiz Competition venue has been changed from Seminar Hall to Main Auditorium due to increased registrations.',
        category: 'Updates',
        categoryColor: '#F59E0B',
        isPinned: false,
        createdBy: 'CSE Admin',
        createdDate: '2025-11-03T09:15:00',
        expiryDate: '2025-11-08T23:59:00',
        status: 'active',
        viewCount: 567,
        targetAudience: 'Registered Participants',
    },
    {
        id: 4,
        title: 'Workshop Material Available',
        content: 'AI/ML Workshop study materials and pre-requisites are now available on the portal. Please review before the session.',
        category: 'Information',
        categoryColor: '#10B981',
        isPinned: false,
        createdBy: 'CSE Admin',
        createdDate: '2025-11-02T16:45:00',
        expiryDate: '2025-11-20T23:59:00',
        status: 'active',
        viewCount: 723,
        targetAudience: 'Workshop Participants',
    },
    {
        id: 5,
        title: 'Payment Confirmation Required',
        content: 'Students who registered for paid events must complete payment confirmation within 48 hours to secure their spots.',
        category: 'Important',
        categoryColor: '#EF4444',
        isPinned: false,
        createdBy: 'CSE Admin',
        createdDate: '2025-11-01T11:20:00',
        expiryDate: '2025-11-12T23:59:00',
        status: 'active',
        viewCount: 1034,
        targetAudience: 'Paid Event Registrants',
    },
];

export default function UpdatesAnnouncementsPage() {
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [filterCategory, setFilterCategory] = useState('All');
    const [filterStatus, setFilterStatus] = useState('active');

    const categories = ['All', 'Important', 'Events', 'Updates', 'Information'];

    const filteredAnnouncements = announcements.filter(ann => {
        const matchesCategory = filterCategory === 'All' || ann.category === filterCategory;
        const matchesStatus = ann.status === filterStatus;
        return matchesCategory && matchesStatus;
    });

    const pinnedAnnouncements = filteredAnnouncements.filter(a => a.isPinned);
    const regularAnnouncements = filteredAnnouncements.filter(a => !a.isPinned);

    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-3">
                    <span>Dashboard</span>
                    <span>›</span>
                    <span>Content Management</span>
                    <span>›</span>
                    <span className="text-[#1A1A1A] font-medium">Updates & Announcements</span>
                </div>

                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-[28px] font-semibold text-[#1A1A1A] mb-2">Updates & Announcements</h1>
                        <p className="text-sm text-[#6B7280]">Manage important updates and announcements for students</p>
                    </div>

                    <button
                        onClick={() => setShowCreateModal(true)}
                        className="flex items-center gap-2 px-5 py-3 bg-[#10B981] text-white rounded-lg text-sm font-medium hover:bg-[#059669] transition-colors shadow-sm"
                    >
                        <Plus className="w-5 h-5" />
                        Create Announcement
                    </button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-4 gap-4 mb-6">
                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="text-sm text-[#6B7280] mb-1">Total Active</div>
                        <div className="text-2xl font-semibold text-[#1A1A1A]">
                            {announcements.filter(a => a.status === 'active').length}
                        </div>
                    </div>
                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="text-sm text-[#6B7280] mb-1">Pinned</div>
                        <div className="text-2xl font-semibold text-[#F59E0B]">
                            {announcements.filter(a => a.isPinned).length}
                        </div>
                    </div>
                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="text-sm text-[#6B7280] mb-1">Total Views</div>
                        <div className="text-2xl font-semibold text-[#1A1A1A]">
                            {announcements.reduce((sum, a) => sum + a.viewCount, 0).toLocaleString()}
                        </div>
                    </div>
                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="text-sm text-[#6B7280] mb-1">This Month</div>
                        <div className="text-2xl font-semibold text-[#10B981]">
                            {announcements.length}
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

            {/* Pinned Announcements */}
            {pinnedAnnouncements.length > 0 && (
                <div className="mb-6">
                    <div className="flex items-center gap-2 mb-4">
                        <Pin className="w-5 h-5 text-[#F59E0B]" />
                        <h2 className="text-lg font-semibold text-[#1A1A1A]">Pinned Announcements</h2>
                    </div>
                    <div className="space-y-4">
                        {pinnedAnnouncements.map((announcement) => (
                            <div
                                key={announcement.id}
                                className="bg-gradient-to-r from-[#FEF3C7] to-white rounded-xl border-2 border-[#F59E0B] p-6 hover:shadow-md transition-all"
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-3">
                                            <div className="w-10 h-10 bg-[#F59E0B] rounded-lg flex items-center justify-center">
                                                <Megaphone className="w-5 h-5 text-white" />
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <h3 className="text-lg font-semibold text-[#1A1A1A]">
                                                        {announcement.title}
                                                    </h3>
                                                    <span
                                                        className="px-2.5 py-0.5 rounded-full text-xs font-semibold text-white"
                                                        style={{ backgroundColor: announcement.categoryColor }}
                                                    >
                                                        {announcement.category}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-3 text-xs text-[#6B7280]">
                                                    <span>By {announcement.createdBy}</span>
                                                    <span>•</span>
                                                    <span>
                                                        {new Date(announcement.createdDate).toLocaleDateString('en-US', {
                                                            month: 'short',
                                                            day: 'numeric',
                                                            year: 'numeric',
                                                        })}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <p className="text-sm text-[#1A1A1A] mb-4 leading-relaxed">
                                            {announcement.content}
                                        </p>

                                        <div className="flex items-center gap-6 text-sm">
                                            <div className="flex items-center gap-2 text-[#6B7280]">
                                                <Eye className="w-4 h-4" />
                                                <span>{announcement.viewCount.toLocaleString()} views</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-[#6B7280]">
                                                <Users className="w-4 h-4" />
                                                <span>{announcement.targetAudience}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-[#6B7280]">
                                                <Calendar className="w-4 h-4" />
                                                <span>
                                                    Expires: {new Date(announcement.expiryDate).toLocaleDateString('en-US', {
                                                        month: 'short',
                                                        day: 'numeric',
                                                    })}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <button className="p-2 bg-white hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg transition-colors">
                                            <Edit className="w-4 h-4 text-[#6B7280]" />
                                        </button>
                                        <button className="p-2 bg-white hover:bg-[#FEE2E2] border border-[#E5E7EB] rounded-lg transition-colors">
                                            <Trash2 className="w-4 h-4 text-[#EF4444]" />
                                        </button>
                                        <button className="p-2 bg-[#F59E0B] hover:bg-[#D97706] rounded-lg transition-colors">
                                            <Pin className="w-4 h-4 text-white" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Regular Announcements */}
            <div className="space-y-4">
                {regularAnnouncements.map((announcement) => (
                    <div
                        key={announcement.id}
                        className="bg-white rounded-xl border border-[#E5E7EB] p-6 hover:shadow-md transition-all"
                    >
                        <div className="flex items-start justify-between">
                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-3">
                                    <div
                                        className="w-10 h-10 rounded-lg flex items-center justify-center"
                                        style={{ backgroundColor: `${announcement.categoryColor}20` }}
                                    >
                                        <Megaphone
                                            className="w-5 h-5"
                                            style={{ color: announcement.categoryColor }}
                                        />
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <h3 className="text-lg font-semibold text-[#1A1A1A]">
                                                {announcement.title}
                                            </h3>
                                            <span
                                                className="px-2.5 py-0.5 rounded-full text-xs font-semibold text-white"
                                                style={{ backgroundColor: announcement.categoryColor }}
                                            >
                                                {announcement.category}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-3 text-xs text-[#6B7280]">
                                            <span>By {announcement.createdBy}</span>
                                            <span>•</span>
                                            <span>
                                                {new Date(announcement.createdDate).toLocaleDateString('en-US', {
                                                    month: 'short',
                                                    day: 'numeric',
                                                    year: 'numeric',
                                                })}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <p className="text-sm text-[#6B7280] mb-4 leading-relaxed">
                                    {announcement.content}
                                </p>

                                <div className="flex items-center gap-6 text-sm">
                                    <div className="flex items-center gap-2 text-[#6B7280]">
                                        <Eye className="w-4 h-4" />
                                        <span>{announcement.viewCount.toLocaleString()} views</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-[#6B7280]">
                                        <Users className="w-4 h-4" />
                                        <span>{announcement.targetAudience}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-[#6B7280]">
                                        <Calendar className="w-4 h-4" />
                                        <span>
                                            Expires: {new Date(announcement.expiryDate).toLocaleDateString('en-US', {
                                                month: 'short',
                                                day: 'numeric',
                                            })}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col gap-2">
                                <button className="p-2 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg transition-colors">
                                    <Edit className="w-4 h-4 text-[#6B7280]" />
                                </button>
                                <button className="p-2 bg-[#F7F8FA] hover:bg-[#FEE2E2] border border-[#E5E7EB] rounded-lg transition-colors">
                                    <Trash2 className="w-4 h-4 text-[#EF4444]" />
                                </button>
                                <button className="p-2 bg-[#F7F8FA] hover:bg-[#FEF3C7] border border-[#E5E7EB] rounded-lg transition-colors">
                                    <Pin className="w-4 h-4 text-[#6B7280]" />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Create Announcement Modal */}
            {showCreateModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
                        <h3 className="text-xl font-semibold text-[#1A1A1A] mb-6">
                            Create New Announcement
                        </h3>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                    Title <span className="text-[#EF4444]">*</span>
                                </label>
                                <input
                                    type="text"
                                    placeholder="Enter announcement title"
                                    className="w-full px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                    Content <span className="text-[#EF4444]">*</span>
                                </label>
                                <textarea
                                    rows={4}
                                    placeholder="Enter announcement content"
                                    className="w-full px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A] resize-none"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                        Category <span className="text-[#EF4444]">*</span>
                                    </label>
                                    <select className="w-full px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]">
                                        <option>Important</option>
                                        <option>Events</option>
                                        <option>Updates</option>
                                        <option>Information</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                        Target Audience <span className="text-[#EF4444]">*</span>
                                    </label>
                                    <select className="w-full px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]">
                                        <option>All Students</option>
                                        <option>I Year</option>
                                        <option>II Year</option>
                                        <option>III Year</option>
                                        <option>IV Year</option>
                                        <option>Registered Participants</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                    Expiry Date <span className="text-[#EF4444]">*</span>
                                </label>
                                <input
                                    type="date"
                                    className="w-full px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
                                />
                            </div>

                            <div className="flex items-center gap-2">
                                <input type="checkbox" className="w-4 h-4 rounded border-[#E5E7EB]" />
                                <label className="text-sm text-[#1A1A1A]">Pin this announcement</label>
                            </div>

                            <div className="flex items-center gap-2">
                                <input type="checkbox" className="w-4 h-4 rounded border-[#E5E7EB]" />
                                <label className="text-sm text-[#1A1A1A]">Send email notification to target audience</label>
                            </div>
                        </div>

                        <div className="flex gap-3 mt-6">
                            <button
                                onClick={() => setShowCreateModal(false)}
                                className="flex-1 px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] hover:bg-[#F7F8FA] transition-colors"
                            >
                                Cancel
                            </button>
                            <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-[#10B981] text-white rounded-lg text-sm font-medium hover:bg-[#059669] transition-colors">
                                <Send className="w-4 h-4" />
                                Publish Announcement
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
