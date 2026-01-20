'use client';

import { useState } from 'react';
import { Star, Award, TrendingUp, Plus, Edit, Trash2, Download, CheckCircle } from 'lucide-react';

const students = [
    {
        id: 1,
        name: 'Ryan Korsgaard',
        rollNumber: 'CS2021001',
        photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop',
        branch: 'CSE',
        year: 'IV',
        cgpa: 9.8,
        achievements: [
            'Winner - Hackathon 2024',
            'Best Project Award',
            'Research Paper Published',
            '5 Certifications Completed',
        ],
        eventsParticipated: 12,
        eventsWon: 5,
        placementStatus: 'Placed - Google',
        package: '₹45 LPA',
        category: 'Academic Excellence',
        categoryColor: '#3B82F6',
        isPublished: true,
        publishedDate: '2025-11-01T10:00:00',
    },
    {
        id: 2,
        name: 'Madelyn Lubin',
        rollNumber: 'CS2021045',
        photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop',
        branch: 'CSE',
        year: 'IV',
        cgpa: 9.6,
        achievements: [
            'Most Active in Tech Fests',
            'Event Coordinator - 3 Events',
            'Internship at Microsoft',
            'Startup Founder',
        ],
        eventsParticipated: 18,
        eventsWon: 7,
        placementStatus: 'Placed - Microsoft',
        package: '₹38 LPA',
        category: 'All-Rounder',
        categoryColor: '#10B981',
        isPublished: true,
        publishedDate: '2025-11-01T10:00:00',
    },
    {
        id: 3,
        name: 'James Wilson',
        rollNumber: 'CS2021067',
        photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop',
        branch: 'CSE',
        year: 'IV',
        cgpa: 9.4,
        achievements: [
            'Best Technical Skills',
            'Open Source Contributor',
            'Workshop Instructor',
            'Coding Competition Champion',
        ],
        eventsParticipated: 15,
        eventsWon: 8,
        placementStatus: 'Placed - Amazon',
        package: '₹42 LPA',
        category: 'Technical Excellence',
        categoryColor: '#8B5CF6',
        isPublished: true,
        publishedDate: '2025-11-01T10:00:00',
    },
    {
        id: 4,
        name: 'Sarah Johnson',
        rollNumber: 'CS2021089',
        photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop',
        branch: 'CSE',
        year: 'IV',
        cgpa: 9.7,
        achievements: [
            'Research Excellence Award',
            '3 Patents Filed',
            'International Conference Speaker',
            'Gold Medalist',
        ],
        eventsParticipated: 10,
        eventsWon: 4,
        placementStatus: 'Higher Studies - MIT',
        package: 'Full Scholarship',
        category: 'Research & Innovation',
        categoryColor: '#F59E0B',
        isPublished: false,
        publishedDate: null,
    },
];

export default function BestOutgoingStudentsPage() {
    const [showAddModal, setShowAddModal] = useState(false);
    const [filterCategory, setFilterCategory] = useState('All');
    const [filterStatus, setFilterStatus] = useState('published');

    const categories = ['All', 'Academic Excellence', 'All-Rounder', 'Technical Excellence', 'Research & Innovation'];

    const filteredStudents = students.filter(student => {
        const matchesCategory = filterCategory === 'All' || student.category === filterCategory;
        const matchesStatus = filterStatus === 'all' ||
            (filterStatus === 'published' && student.isPublished) ||
            (filterStatus === 'draft' && !student.isPublished);
        return matchesCategory && matchesStatus;
    });

    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-3">
                    <span>Dashboard</span>
                    <span>›</span>
                    <span>Content Management</span>
                    <span>›</span>
                    <span className="text-[#1A1A1A] font-medium">Best Outgoing Students</span>
                </div>

                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-[28px] font-semibold text-[#1A1A1A] mb-2">Best Outgoing Students</h1>
                        <p className="text-sm text-[#6B7280]">Recognize and showcase top-performing graduating students</p>
                    </div>

                    <button
                        onClick={() => setShowAddModal(true)}
                        className="flex items-center gap-2 px-5 py-3 bg-[#10B981] text-white rounded-lg text-sm font-medium hover:bg-[#059669] transition-colors shadow-sm"
                    >
                        <Plus className="w-5 h-5" />
                        Add Student
                    </button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-4 gap-4 mb-6">
                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="text-sm text-[#6B7280] mb-1">Total Students</div>
                        <div className="text-2xl font-semibold text-[#1A1A1A]">{students.length}</div>
                    </div>
                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="text-sm text-[#6B7280] mb-1">Published</div>
                        <div className="text-2xl font-semibold text-[#10B981]">
                            {students.filter(s => s.isPublished).length}
                        </div>
                    </div>
                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="text-sm text-[#6B7280] mb-1">Average CGPA</div>
                        <div className="text-2xl font-semibold text-[#1A1A1A]">
                            {(students.reduce((sum, s) => sum + s.cgpa, 0) / students.length).toFixed(2)}
                        </div>
                    </div>
                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="text-sm text-[#6B7280] mb-1">Placed Students</div>
                        <div className="text-2xl font-semibold text-[#10B981]">
                            {students.filter(s => s.placementStatus.includes('Placed')).length}
                        </div>
                    </div>
                </div>

                {/* Filters */}
                <div className="flex items-center justify-between mb-4">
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

                    <div className="flex items-center gap-2">
                        {['published', 'draft', 'all'].map((status) => (
                            <button
                                key={status}
                                onClick={() => setFilterStatus(status)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors capitalize ${filterStatus === status
                                        ? 'bg-[#F7F8FA] border border-[#1A1A1A] text-[#1A1A1A]'
                                        : 'bg-white border border-[#E5E7EB] text-[#6B7280] hover:bg-[#F7F8FA]'
                                    }`}
                            >
                                {status}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Students Grid */}
            <div className="grid grid-cols-2 gap-6">
                {filteredStudents.map((student) => (
                    <div
                        key={student.id}
                        className="bg-white rounded-xl border border-[#E5E7EB] overflow-hidden hover:shadow-lg transition-all"
                    >
                        {/* Header with gradient */}
                        <div
                            className="h-32 relative"
                            style={{
                                background: `linear-gradient(135deg, ${student.categoryColor}20 0%, ${student.categoryColor}40 100%)`,
                            }}
                        >
                            <div className="absolute top-4 right-4">
                                {student.isPublished ? (
                                    <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-white shadow-sm rounded-full text-xs font-semibold text-[#10B981]">
                                        <CheckCircle className="w-3 h-3" />
                                        Published
                                    </span>
                                ) : (
                                    <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-white shadow-sm rounded-full text-xs font-semibold text-[#F59E0B]">
                                        Draft
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Student Photo */}
                        <div className="px-6 -mt-16 mb-4">
                            <div className="relative inline-block">
                                <img
                                    src={student.photo}
                                    alt={student.name}
                                    className="w-24 h-24 rounded-full border-4 border-white shadow-lg object-cover"
                                />
                                <div
                                    className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full flex items-center justify-center border-2 border-white shadow-md"
                                    style={{ backgroundColor: student.categoryColor }}
                                >
                                    <Star className="w-5 h-5 text-white fill-current" />
                                </div>
                            </div>
                        </div>

                        {/* Student Details */}
                        <div className="px-6 pb-6">
                            <h3 className="text-xl font-bold text-[#1A1A1A] mb-1">
                                {student.name}
                            </h3>
                            <div className="flex items-center gap-3 text-sm text-[#6B7280] mb-3">
                                <span>{student.rollNumber}</span>
                                <span>•</span>
                                <span>{student.branch} - Year {student.year}</span>
                            </div>

                            <div
                                className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-white mb-4"
                                style={{ backgroundColor: student.categoryColor }}
                            >
                                {student.category}
                            </div>

                            {/* Stats */}
                            <div className="grid grid-cols-3 gap-3 mb-4 pb-4 border-b border-[#E5E7EB]">
                                <div className="text-center">
                                    <div className="text-lg font-bold text-[#1A1A1A]">{student.cgpa}</div>
                                    <div className="text-xs text-[#6B7280]">CGPA</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-lg font-bold text-[#1A1A1A]">{student.eventsWon}</div>
                                    <div className="text-xs text-[#6B7280]">Events Won</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-lg font-bold text-[#1A1A1A]">{student.eventsParticipated}</div>
                                    <div className="text-xs text-[#6B7280]">Participated</div>
                                </div>
                            </div>

                            {/* Achievements */}
                            <div className="mb-4">
                                <div className="text-sm font-semibold text-[#1A1A1A] mb-2">Key Achievements</div>
                                <ul className="space-y-1">
                                    {student.achievements.slice(0, 3).map((achievement, index) => (
                                        <li key={index} className="flex items-start gap-2 text-xs text-[#6B7280]">
                                            <Award className="w-3 h-3 text-[#10B981] flex-shrink-0 mt-0.5" />
                                            <span>{achievement}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Placement Status */}
                            <div className="p-3 bg-[#F7F8FA] rounded-lg mb-4">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <div className="text-xs text-[#6B7280] mb-1">Placement Status</div>
                                        <div className="text-sm font-semibold text-[#1A1A1A]">
                                            {student.placementStatus}
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-xs text-[#6B7280] mb-1">Package</div>
                                        <div className="text-sm font-bold text-[#10B981]">{student.package}</div>
                                    </div>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex gap-2">
                                <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] transition-colors">
                                    <Edit className="w-4 h-4" />
                                    Edit
                                </button>
                                {!student.isPublished && (
                                    <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-[#10B981] text-white rounded-lg text-sm font-medium hover:bg-[#059669] transition-colors">
                                        <CheckCircle className="w-4 h-4" />
                                        Publish
                                    </button>
                                )}
                                <button className="p-2 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg transition-colors">
                                    <Download className="w-4 h-4 text-[#6B7280]" />
                                </button>
                                <button className="p-2 bg-[#FEE2E2] hover:bg-[#FECACA] rounded-lg transition-colors">
                                    <Trash2 className="w-4 h-4 text-[#EF4444]" />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Add Student Modal */}
            {showAddModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
                        <h3 className="text-xl font-semibold text-[#1A1A1A] mb-6">
                            Add Best Outgoing Student
                        </h3>

                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                        Student Name <span className="text-[#EF4444]">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Enter student name"
                                        className="w-full px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                        Roll Number <span className="text-[#EF4444]">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Enter roll number"
                                        className="w-full px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                        CGPA <span className="text-[#EF4444]">*</span>
                                    </label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        placeholder="9.5"
                                        className="w-full px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                        Category <span className="text-[#EF4444]">*</span>
                                    </label>
                                    <select className="w-full px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]">
                                        <option>Academic Excellence</option>
                                        <option>All-Rounder</option>
                                        <option>Technical Excellence</option>
                                        <option>Research & Innovation</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                    Achievements <span className="text-[#EF4444]">*</span>
                                </label>
                                <textarea
                                    rows={4}
                                    placeholder="Enter achievements (one per line)"
                                    className="w-full px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A] resize-none"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                        Placement Status <span className="text-[#EF4444]">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="e.g., Placed - Google"
                                        className="w-full px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                        Package <span className="text-[#EF4444]">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="e.g., ₹45 LPA"
                                        className="w-full px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                    Upload Photo
                                </label>
                                <div className="border-2 border-dashed border-[#E5E7EB] rounded-lg p-8 text-center">
                                    <div className="w-12 h-12 bg-[#F7F8FA] rounded-full flex items-center justify-center mx-auto mb-3">
                                        <Award className="w-6 h-6 text-[#6B7280]" />
                                    </div>
                                    <p className="text-sm text-[#6B7280] mb-2">Click to upload or drag and drop</p>
                                    <p className="text-xs text-[#9CA3AF]">PNG, JPG (max. 2MB)</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-2">
                                <input type="checkbox" className="w-4 h-4 rounded border-[#E5E7EB]" />
                                <label className="text-sm text-[#1A1A1A]">Publish immediately</label>
                            </div>
                        </div>

                        <div className="flex gap-3 mt-6">
                            <button
                                onClick={() => setShowAddModal(false)}
                                className="flex-1 px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] hover:bg-[#F7F8FA] transition-colors"
                            >
                                Cancel
                            </button>
                            <button className="flex-1 px-4 py-3 bg-[#10B981] text-white rounded-lg text-sm font-medium hover:bg-[#059669] transition-colors">
                                Add Student
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
