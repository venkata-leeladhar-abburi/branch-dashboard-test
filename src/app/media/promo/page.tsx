'use client';

import { useState } from 'react';
import { Upload, Video, Image as ImageIcon, Play, Trash2, Edit, Eye, Check, X } from 'lucide-react';

const promoVideos = [
    {
        id: 1,
        title: 'CSE Fest 2025 - Official Promo',
        thumbnail: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&h=400&fit=crop',
        duration: '2:45',
        uploadDate: '2025-11-01T10:00:00',
        status: 'active',
        views: 12450,
        platform: 'YouTube',
        url: 'https://youtube.com/watch?v=example',
    },
    {
        id: 2,
        title: 'Event Highlights 2024',
        thumbnail: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop',
        duration: '3:20',
        uploadDate: '2025-10-25T14:30:00',
        status: 'inactive',
        views: 8920,
        platform: 'Vimeo',
        url: 'https://vimeo.com/example',
    },
];

const logos = [
    {
        id: 1,
        name: 'CSE Fest Main Logo',
        type: 'Primary Logo',
        format: 'PNG',
        size: '245 KB',
        dimensions: '1200x800',
        uploadDate: '2025-11-01T10:00:00',
        status: 'active',
        thumbnail: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=300&h=300&fit=crop',
    },
    {
        id: 2,
        name: 'CSE Department Logo',
        type: 'Department',
        format: 'SVG',
        size: '48 KB',
        dimensions: '800x800',
        uploadDate: '2025-10-28T12:00:00',
        status: 'active',
        thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=300&h=300&fit=crop',
    },
    {
        id: 3,
        name: 'University Logo',
        type: 'University',
        format: 'PNG',
        size: '180 KB',
        dimensions: '1000x1000',
        uploadDate: '2025-10-20T09:00:00',
        status: 'active',
        thumbnail: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=300&h=300&fit=crop',
    },
];

export default function PromoVideoLogoPage() {
    const [activeTab, setActiveTab] = useState<'videos' | 'logos'>('videos');
    const [uploadModalOpen, setUploadModalOpen] = useState(false);

    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-3">
                    <span>Dashboard</span>
                    <span>›</span>
                    <span>Content Management</span>
                    <span>›</span>
                    <span className="text-[#1A1A1A] font-medium">Promo Videos & Logos</span>
                </div>

                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-[28px] font-semibold text-[#1A1A1A] mb-2">Promo Videos & Logos</h1>
                        <p className="text-sm text-[#6B7280]">Manage promotional content and branding assets</p>
                    </div>

                    <button
                        onClick={() => setUploadModalOpen(true)}
                        className="flex items-center gap-2 px-5 py-3 bg-[#10B981] text-white rounded-lg text-sm font-medium hover:bg-[#059669] transition-colors shadow-sm"
                    >
                        <Upload className="w-5 h-5" />
                        Upload {activeTab === 'videos' ? 'Video' : 'Logo'}
                    </button>
                </div>

                {/* Tab Navigation */}
                <div className="flex gap-2 border-b border-[#E5E7EB]">
                    <button
                        onClick={() => setActiveTab('videos')}
                        className={`px-6 py-3 text-sm font-medium transition-colors relative ${activeTab === 'videos'
                                ? 'text-[#1A1A1A]'
                                : 'text-[#6B7280] hover:text-[#1A1A1A]'
                            }`}
                    >
                        <div className="flex items-center gap-2">
                            <Video className="w-4 h-4" />
                            Promo Videos
                        </div>
                        {activeTab === 'videos' && (
                            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1A1A1A]"></div>
                        )}
                    </button>
                    <button
                        onClick={() => setActiveTab('logos')}
                        className={`px-6 py-3 text-sm font-medium transition-colors relative ${activeTab === 'logos'
                                ? 'text-[#1A1A1A]'
                                : 'text-[#6B7280] hover:text-[#1A1A1A]'
                            }`}
                    >
                        <div className="flex items-center gap-2">
                            <ImageIcon className="w-4 h-4" />
                            Logos & Branding
                        </div>
                        {activeTab === 'logos' && (
                            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1A1A1A]"></div>
                        )}
                    </button>
                </div>
            </div>

            {/* Promo Videos Tab */}
            {activeTab === 'videos' && (
                <div className="space-y-6">
                    {/* Stats */}
                    <div className="grid grid-cols-4 gap-4">
                        <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                            <div className="text-sm text-[#6B7280] mb-1">Total Videos</div>
                            <div className="text-2xl font-semibold text-[#1A1A1A]">{promoVideos.length}</div>
                        </div>
                        <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                            <div className="text-sm text-[#6B7280] mb-1">Active</div>
                            <div className="text-2xl font-semibold text-[#10B981]">
                                {promoVideos.filter(v => v.status === 'active').length}
                            </div>
                        </div>
                        <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                            <div className="text-sm text-[#6B7280] mb-1">Total Views</div>
                            <div className="text-2xl font-semibold text-[#1A1A1A]">
                                {promoVideos.reduce((sum, v) => sum + v.views, 0).toLocaleString()}
                            </div>
                        </div>
                        <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                            <div className="text-sm text-[#6B7280] mb-1">Platforms</div>
                            <div className="text-2xl font-semibold text-[#1A1A1A]">2</div>
                        </div>
                    </div>

                    {/* Videos Grid */}
                    <div className="grid grid-cols-2 gap-6">
                        {promoVideos.map((video) => (
                            <div
                                key={video.id}
                                className="bg-white rounded-xl border border-[#E5E7EB] overflow-hidden hover:shadow-lg transition-all group"
                            >
                                {/* Video Thumbnail */}
                                <div className="relative aspect-video bg-[#1A1A1A] overflow-hidden">
                                    <img
                                        src={video.thumbnail}
                                        alt={video.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                    />

                                    {/* Play Button Overlay */}
                                    <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                                            <Play className="w-8 h-8 text-[#1A1A1A] ml-1" />
                                        </div>
                                    </div>

                                    {/* Duration Badge */}
                                    <div className="absolute bottom-3 right-3 px-2 py-1 bg-black bg-opacity-75 rounded text-xs font-semibold text-white">
                                        {video.duration}
                                    </div>

                                    {/* Status Badge */}
                                    <div className="absolute top-3 left-3">
                                        {video.status === 'active' ? (
                                            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#10B981] rounded-full text-xs font-semibold text-white">
                                                <Check className="w-3 h-3" />
                                                Active
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#6B7280] rounded-full text-xs font-semibold text-white">
                                                Inactive
                                            </span>
                                        )}
                                    </div>
                                </div>

                                {/* Video Details */}
                                <div className="p-5">
                                    <h3 className="text-base font-semibold text-[#1A1A1A] mb-2">
                                        {video.title}
                                    </h3>

                                    <div className="flex items-center gap-4 mb-4 text-sm text-[#6B7280]">
                                        <div className="flex items-center gap-1">
                                            <Eye className="w-4 h-4" />
                                            <span>{video.views.toLocaleString()} views</span>
                                        </div>
                                        <span>•</span>
                                        <span>{video.platform}</span>
                                    </div>

                                    <div className="text-xs text-[#6B7280] mb-4">
                                        Uploaded: {new Date(video.uploadDate).toLocaleDateString('en-US', {
                                            month: 'short',
                                            day: 'numeric',
                                            year: 'numeric',
                                        })}
                                    </div>

                                    {/* Actions */}
                                    <div className="flex gap-2">
                                        <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] transition-colors">
                                            <Eye className="w-4 h-4" />
                                            Preview
                                        </button>
                                        <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] transition-colors">
                                            <Edit className="w-4 h-4" />
                                            Edit
                                        </button>
                                        <button className="p-2 bg-[#FEE2E2] hover:bg-[#FECACA] rounded-lg transition-colors">
                                            <Trash2 className="w-4 h-4 text-[#EF4444]" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Logos Tab */}
            {activeTab === 'logos' && (
                <div className="space-y-6">
                    {/* Stats */}
                    <div className="grid grid-cols-4 gap-4">
                        <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                            <div className="text-sm text-[#6B7280] mb-1">Total Logos</div>
                            <div className="text-2xl font-semibold text-[#1A1A1A]">{logos.length}</div>
                        </div>
                        <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                            <div className="text-sm text-[#6B7280] mb-1">Active</div>
                            <div className="text-2xl font-semibold text-[#10B981]">
                                {logos.filter(l => l.status === 'active').length}
                            </div>
                        </div>
                        <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                            <div className="text-sm text-[#6B7280] mb-1">SVG Files</div>
                            <div className="text-2xl font-semibold text-[#1A1A1A]">
                                {logos.filter(l => l.format === 'SVG').length}
                            </div>
                        </div>
                        <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                            <div className="text-sm text-[#6B7280] mb-1">PNG Files</div>
                            <div className="text-2xl font-semibold text-[#1A1A1A]">
                                {logos.filter(l => l.format === 'PNG').length}
                            </div>
                        </div>
                    </div>

                    {/* Logos Grid */}
                    <div className="grid grid-cols-3 gap-6">
                        {logos.map((logo) => (
                            <div
                                key={logo.id}
                                className="bg-white rounded-xl border border-[#E5E7EB] overflow-hidden hover:shadow-lg transition-all"
                            >
                                {/* Logo Preview */}
                                <div className="relative aspect-square bg-[#F7F8FA] flex items-center justify-center p-8">
                                    <img
                                        src={logo.thumbnail}
                                        alt={logo.name}
                                        className="max-w-full max-h-full object-contain"
                                    />

                                    {/* Format Badge */}
                                    <div className="absolute top-3 right-3 px-2 py-1 bg-[#1A1A1A] bg-opacity-75 rounded text-xs font-semibold text-white">
                                        {logo.format}
                                    </div>

                                    {/* Status Badge */}
                                    <div className="absolute top-3 left-3">
                                        <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#10B981] rounded-full text-xs font-semibold text-white">
                                            <Check className="w-3 h-3" />
                                            Active
                                        </span>
                                    </div>
                                </div>

                                {/* Logo Details */}
                                <div className="p-5">
                                    <h3 className="text-base font-semibold text-[#1A1A1A] mb-1">
                                        {logo.name}
                                    </h3>
                                    <div className="text-sm text-[#6B7280] mb-4">{logo.type}</div>

                                    <div className="grid grid-cols-2 gap-3 mb-4 pb-4 border-b border-[#E5E7EB]">
                                        <div>
                                            <div className="text-xs text-[#6B7280] mb-1">Size</div>
                                            <div className="text-sm font-medium text-[#1A1A1A]">{logo.size}</div>
                                        </div>
                                        <div>
                                            <div className="text-xs text-[#6B7280] mb-1">Dimensions</div>
                                            <div className="text-sm font-medium text-[#1A1A1A]">{logo.dimensions}</div>
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex gap-2">
                                        <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-[#1A1A1A] text-white rounded-lg text-sm font-medium hover:bg-[#2D2D2D] transition-colors">
                                            Download
                                        </button>
                                        <button className="p-2 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg transition-colors">
                                            <Edit className="w-4 h-4 text-[#6B7280]" />
                                        </button>
                                        <button className="p-2 bg-[#FEE2E2] hover:bg-[#FECACA] rounded-lg transition-colors">
                                            <Trash2 className="w-4 h-4 text-[#EF4444]" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Brand Guidelines */}
                    <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
                        <h3 className="text-lg font-semibold text-[#1A1A1A] mb-4">Brand Guidelines</h3>
                        <div className="grid grid-cols-3 gap-6">
                            <div className="p-4 bg-[#F7F8FA] rounded-lg">
                                <div className="text-sm font-medium text-[#1A1A1A] mb-2">Primary Colors</div>
                                <div className="flex gap-2">
                                    <div className="w-12 h-12 bg-[#10B981] rounded border-2 border-white shadow-sm"></div>
                                    <div className="w-12 h-12 bg-[#1A1A1A] rounded border-2 border-white shadow-sm"></div>
                                    <div className="w-12 h-12 bg-[#3B82F6] rounded border-2 border-white shadow-sm"></div>
                                </div>
                            </div>
                            <div className="p-4 bg-[#F7F8FA] rounded-lg">
                                <div className="text-sm font-medium text-[#1A1A1A] mb-2">Logo Usage</div>
                                <div className="text-sm text-[#6B7280]">
                                    Minimum size: 120px<br />
                                    Clear space: 20px<br />
                                    Background: Light or dark
                                </div>
                            </div>
                            <div className="p-4 bg-[#F7F8FA] rounded-lg">
                                <div className="text-sm font-medium text-[#1A1A1A] mb-2">File Formats</div>
                                <div className="text-sm text-[#6B7280]">
                                    Web: SVG, PNG<br />
                                    Print: AI, EPS, PDF<br />
                                    Social: PNG (1200x1200)
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
