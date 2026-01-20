'use client';

import { useState } from 'react';
import { Search, Plus, Copy, Edit, Trash2, Eye, MoreHorizontal, FileText, Grid3x3, List as ListIcon } from 'lucide-react';

type ViewType = 'grid' | 'list';

const templates = [
    {
        id: 1,
        name: 'Technical Workshop Template',
        category: 'Workshops',
        categoryColor: '#8B5CF6',
        description: 'Standard template for technical workshops with lab setup',
        thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=300&fit=crop',
        usageCount: 24,
        lastUsed: '2025-11-05',
        createdBy: 'Admin',
        fields: {
            venue: 'Lab setup required',
            duration: '3 hours',
            capacity: '50-100',
            fee: 'Paid',
            materials: 'Laptop required',
        },
    },
    {
        id: 2,
        name: 'Hackathon Event Template',
        category: 'Hackathons',
        categoryColor: '#EF4444',
        description: '24-hour hackathon with team formation and judging criteria',
        thumbnail: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&h=300&fit=crop',
        usageCount: 12,
        lastUsed: '2025-10-28',
        createdBy: 'Admin',
        fields: {
            venue: 'Computer Lab + Seminar Hall',
            duration: '24 hours',
            capacity: '100-200',
            fee: 'Paid',
            materials: 'Team of 3-5 members',
        },
    },
    {
        id: 3,
        name: 'Quiz Competition Template',
        category: 'Quizzes',
        categoryColor: '#F59E0B',
        description: 'Multi-round quiz competition with elimination rounds',
        thumbnail: 'https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=400&h=300&fit=crop',
        usageCount: 18,
        lastUsed: '2025-11-02',
        createdBy: 'Admin',
        fields: {
            venue: 'Auditorium',
            duration: '2 hours',
            capacity: '150-300',
            fee: 'Free',
            materials: 'Individual participation',
        },
    },
    {
        id: 4,
        name: 'Project Expo Template',
        category: 'Project Expo',
        categoryColor: '#06B6D4',
        description: 'Project exhibition with poster presentation and demo',
        thumbnail: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=300&fit=crop',
        usageCount: 8,
        lastUsed: '2025-10-15',
        createdBy: 'Admin',
        fields: {
            venue: 'Exhibition Hall',
            duration: '4 hours',
            capacity: '200-300',
            fee: 'Free',
            materials: 'Project report required',
        },
    },
    {
        id: 5,
        name: 'Gaming Tournament Template',
        category: 'Fun Games',
        categoryColor: '#10B981',
        description: 'Multi-game tournament with knockout stages',
        thumbnail: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=300&fit=crop',
        usageCount: 15,
        lastUsed: '2025-11-01',
        createdBy: 'Admin',
        fields: {
            venue: 'Gaming Arena',
            duration: '6 hours',
            capacity: '64-128',
            fee: 'Paid',
            materials: 'Individual or team',
        },
    },
    {
        id: 6,
        name: 'Coding Competition Template',
        category: 'Technical Events',
        categoryColor: '#3B82F6',
        description: 'Timed coding competition with multiple problem sets',
        thumbnail: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop',
        usageCount: 32,
        lastUsed: '2025-11-04',
        createdBy: 'Admin',
        fields: {
            venue: 'Computer Lab',
            duration: '3 hours',
            capacity: '100-150',
            fee: 'Free',
            materials: 'Online platform',
        },
    },
];

export default function EventTemplatesPage() {
    const [viewType, setViewType] = useState<ViewType>('grid');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = ['All', 'Workshops', 'Hackathons', 'Quizzes', 'Technical Events', 'Fun Games', 'Project Expo'];

    const filteredTemplates = templates.filter(template => {
        const matchesSearch = template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            template.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || template.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-3">
                    <span>Dashboard</span>
                    <span>›</span>
                    <span>Events Management</span>
                    <span>›</span>
                    <span className="text-[#1A1A1A] font-medium">Event Templates</span>
                </div>

                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-[28px] font-semibold text-[#1A1A1A] mb-2">Event Templates</h1>
                        <p className="text-sm text-[#6B7280]">Create events faster using pre-built templates</p>
                    </div>

                    <button className="flex items-center gap-2 px-5 py-3 bg-[#10B981] text-white rounded-lg text-sm font-medium hover:bg-[#059669] transition-colors shadow-sm">
                        <Plus className="w-5 h-5" />
                        Create New Template
                    </button>
                </div>

                {/* Category Filter Chips */}
                <div className="flex items-center gap-3 mb-6">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setSelectedCategory(category)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${selectedCategory === category
                                    ? 'bg-[#1A1A1A] text-white'
                                    : 'bg-white border border-[#E5E7EB] text-[#6B7280] hover:bg-[#F7F8FA]'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Search and View Controls */}
                <div className="flex items-center justify-between">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
                        <input
                            type="text"
                            placeholder="Search templates..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A] focus:border-transparent"
                        />
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1 bg-white border border-[#E5E7EB] rounded-lg p-1">
                            <button
                                onClick={() => setViewType('grid')}
                                className={`p-2 rounded transition-colors ${viewType === 'grid'
                                        ? 'bg-[#F7F8FA] text-[#1A1A1A]'
                                        : 'text-[#6B7280] hover:bg-[#F7F8FA]'
                                    }`}
                            >
                                <Grid3x3 className="w-4 h-4" />
                            </button>
                            <button
                                onClick={() => setViewType('list')}
                                className={`p-2 rounded transition-colors ${viewType === 'list'
                                        ? 'bg-[#F7F8FA] text-[#1A1A1A]'
                                        : 'text-[#6B7280] hover:bg-[#F7F8FA]'
                                    }`}
                            >
                                <ListIcon className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Templates Display */}
            {viewType === 'grid' ? (
                <div className="grid grid-cols-3 gap-6">
                    {filteredTemplates.map((template) => (
                        <div
                            key={template.id}
                            className="bg-white rounded-xl border border-[#E5E7EB] overflow-hidden hover:shadow-lg transition-all group"
                        >
                            {/* Thumbnail */}
                            <div className="relative aspect-video overflow-hidden bg-[#F7F8FA]">
                                <img
                                    src={template.thumbnail}
                                    alt={template.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                />

                                {/* Category Badge */}
                                <div
                                    className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold text-white backdrop-blur-sm"
                                    style={{ backgroundColor: template.categoryColor }}
                                >
                                    {template.category}
                                </div>

                                {/* Usage Badge */}
                                <div className="absolute top-3 right-3 px-2.5 py-1 bg-white bg-opacity-90 backdrop-blur-sm rounded-full text-xs font-semibold text-[#1A1A1A]">
                                    Used {template.usageCount}x
                                </div>
                            </div>

                            {/* Template Details */}
                            <div className="p-5">
                                <h3 className="text-base font-semibold text-[#1A1A1A] mb-2 line-clamp-1">
                                    {template.name}
                                </h3>
                                <p className="text-sm text-[#6B7280] mb-4 line-clamp-2">
                                    {template.description}
                                </p>

                                {/* Quick Info */}
                                <div className="space-y-2 mb-4 pb-4 border-b border-[#E5E7EB]">
                                    <div className="flex items-center justify-between text-xs">
                                        <span className="text-[#6B7280]">Duration:</span>
                                        <span className="text-[#1A1A1A] font-medium">{template.fields.duration}</span>
                                    </div>
                                    <div className="flex items-center justify-between text-xs">
                                        <span className="text-[#6B7280]">Capacity:</span>
                                        <span className="text-[#1A1A1A] font-medium">{template.fields.capacity}</span>
                                    </div>
                                    <div className="flex items-center justify-between text-xs">
                                        <span className="text-[#6B7280]">Last used:</span>
                                        <span className="text-[#1A1A1A] font-medium">
                                            {new Date(template.lastUsed).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                        </span>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex gap-2">
                                    <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-[#1A1A1A] text-white rounded-lg text-sm font-medium hover:bg-[#2D2D2D] transition-colors">
                                        <FileText className="w-4 h-4" />
                                        Use Template
                                    </button>
                                    <button className="p-2 bg-[#F7F8FA] hover:bg-[#F3F4F6] rounded-lg transition-colors">
                                        <Eye className="w-4 h-4 text-[#6B7280]" />
                                    </button>
                                    <button className="p-2 bg-[#F7F8FA] hover:bg-[#F3F4F6] rounded-lg transition-colors">
                                        <Copy className="w-4 h-4 text-[#6B7280]" />
                                    </button>
                                    <button className="p-2 bg-[#F7F8FA] hover:bg-[#F3F4F6] rounded-lg transition-colors">
                                        <MoreHorizontal className="w-4 h-4 text-[#6B7280]" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="bg-white rounded-xl border border-[#E5E7EB] overflow-hidden">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-[#E5E7EB] bg-[#F7F8FA]">
                                <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
                                    TEMPLATE NAME ↓
                                </th>
                                <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
                                    CATEGORY
                                </th>
                                <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
                                    USAGE COUNT
                                </th>
                                <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
                                    LAST USED
                                </th>
                                <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
                                    CREATED BY
                                </th>
                                <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
                                    ACTIONS
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredTemplates.map((template) => (
                                <tr
                                    key={template.id}
                                    className="border-b border-[#E5E7EB] hover:bg-[#F7F8FA] transition-colors"
                                >
                                    <td className="py-4 px-6">
                                        <div className="flex items-center gap-3">
                                            <img
                                                src={template.thumbnail}
                                                alt={template.name}
                                                className="w-16 h-10 object-cover rounded"
                                            />
                                            <div>
                                                <div className="text-sm font-medium text-[#1A1A1A]">{template.name}</div>
                                                <div className="text-xs text-[#6B7280] line-clamp-1">{template.description}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-4 px-6">
                                        <span
                                            className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold text-white"
                                            style={{ backgroundColor: template.categoryColor }}
                                        >
                                            {template.category}
                                        </span>
                                    </td>
                                    <td className="py-4 px-6 text-sm font-semibold text-[#1A1A1A]">
                                        {template.usageCount} times
                                    </td>
                                    <td className="py-4 px-6 text-sm text-[#6B7280]">
                                        {new Date(template.lastUsed).toLocaleDateString('en-US', {
                                            month: 'short',
                                            day: 'numeric',
                                            year: 'numeric',
                                        })}
                                    </td>
                                    <td className="py-4 px-6 text-sm text-[#6B7280]">{template.createdBy}</td>
                                    <td className="py-4 px-6">
                                        <div className="flex items-center gap-1">
                                            <button className="p-1.5 hover:bg-[#E5E7EB] rounded transition-colors" title="Use Template">
                                                <FileText className="w-4 h-4 text-[#6B7280]" />
                                            </button>
                                            <button className="p-1.5 hover:bg-[#E5E7EB] rounded transition-colors" title="Preview">
                                                <Eye className="w-4 h-4 text-[#6B7280]" />
                                            </button>
                                            <button className="p-1.5 hover:bg-[#E5E7EB] rounded transition-colors" title="Edit">
                                                <Edit className="w-4 h-4 text-[#6B7280]" />
                                            </button>
                                            <button className="p-1.5 hover:bg-[#E5E7EB] rounded transition-colors" title="Duplicate">
                                                <Copy className="w-4 h-4 text-[#6B7280]" />
                                            </button>
                                            <button className="p-1.5 hover:bg-[#FEE2E2] rounded transition-colors" title="Delete">
                                                <Trash2 className="w-4 h-4 text-[#EF4444]" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
