'use client';

import { useState } from 'react';
import { Plus, Upload, Grid3x3, List } from 'lucide-react';
import { GalleryGridView } from '@/components/gallery/GalleryGridView';
import { GalleryListView } from '@/components/gallery/GalleryListView';
import { CategoryModal } from '@/components/gallery/CategoryModal';
import { UploadPhotosModal } from '@/components/gallery/UploadPhotosModal';

type ViewType = 'grid' | 'list';

const categories = [
    {
        id: 1,
        name: 'Previous Year Highlights',
        photoCount: 124,
        dateCreated: '2024-01-15',
        lastUpdated: '2025-11-01',
        visibility: 'public',
        coverImage: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=450&fit=crop',
    },
    {
        id: 2,
        name: 'Technical Events',
        photoCount: 89,
        dateCreated: '2024-02-20',
        lastUpdated: '2025-11-05',
        visibility: 'public',
        coverImage: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&h=450&fit=crop',
    },
    {
        id: 3,
        name: 'Fun Games',
        photoCount: 67,
        dateCreated: '2024-03-10',
        lastUpdated: '2025-11-04',
        visibility: 'public',
        coverImage: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=450&fit=crop',
    },
    {
        id: 4,
        name: 'Workshops',
        photoCount: 52,
        dateCreated: '2024-04-05',
        lastUpdated: '2025-11-03',
        visibility: 'public',
        coverImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=450&fit=crop',
    },
    {
        id: 5,
        name: 'Cultural Programs',
        photoCount: 145,
        dateCreated: '2024-05-12',
        lastUpdated: '2025-11-02',
        visibility: 'public',
        coverImage: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&h=450&fit=crop',
    },
    {
        id: 6,
        name: 'Team Photos',
        photoCount: 34,
        dateCreated: '2024-06-18',
        lastUpdated: '2025-10-30',
        visibility: 'branch',
        coverImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=450&fit=crop',
    },
    {
        id: 7,
        name: 'Behind the Scenes',
        photoCount: 78,
        dateCreated: '2024-07-22',
        lastUpdated: '2025-10-28',
        visibility: 'private',
        coverImage: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&h=450&fit=crop',
    },
    {
        id: 8,
        name: 'Awards & Celebrations',
        photoCount: 95,
        dateCreated: '2024-08-30',
        lastUpdated: '2025-11-06',
        visibility: 'public',
        coverImage: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&h=450&fit=crop',
    },
];

export default function GalleryPage() {
    const [viewType, setViewType] = useState<ViewType>('grid');
    const [showCategoryModal, setShowCategoryModal] = useState(false);
    const [showUploadModal, setShowUploadModal] = useState(false);
    const [editingCategory, setEditingCategory] = useState<any>(null);

    return (
        <div className="min-h-screen bg-[#F7F8FA] p-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-3">
                        <span>Dashboard</span>
                        <span>›</span>
                        <span>Content Management</span>
                        <span>›</span>
                        <span className="text-[#1A1A1A] font-medium">Gallery Management</span>
                    </div>

                    <div className="flex items-center justify-between">
                        <h1 className="text-[28px] font-semibold text-[#1A1A1A]">Gallery Management</h1>

                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => setShowCategoryModal(true)}
                                className="flex items-center gap-2 px-5 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] hover:bg-[#F7F8FA] transition-colors"
                            >
                                <Plus className="w-5 h-5" />
                                New Category
                            </button>

                            <button
                                onClick={() => setShowUploadModal(true)}
                                className="flex items-center gap-2 px-5 py-3 bg-[#10B981] text-white rounded-lg text-sm font-medium hover:bg-[#059669] transition-colors shadow-sm"
                            >
                                <Upload className="w-5 h-5" />
                                Upload Photos
                            </button>
                        </div>
                    </div>
                </div>

                {/* View Controls */}
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                        <h2 className="text-lg font-semibold text-[#1A1A1A]">Categories</h2>
                        <div className="px-3 py-1 bg-[#F7F8FA] border border-[#E5E7EB] rounded-full">
                            <span className="text-sm text-[#6B7280]">{categories.length} categories</span>
                        </div>
                    </div>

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
                            <List className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* Categories Display */}
                {viewType === 'grid' ? (
                    <GalleryGridView
                        categories={categories}
                        onEditCategory={(category) => {
                            setEditingCategory(category);
                            setShowCategoryModal(true);
                        }}
                        onUploadPhotos={() => setShowUploadModal(true)}
                    />
                ) : (
                    <GalleryListView
                        categories={categories}
                        onEditCategory={(category) => {
                            setEditingCategory(category);
                            setShowCategoryModal(true);
                        }}
                    />
                )}

                {/* Modals */}
                {showCategoryModal && (
                    <CategoryModal
                        category={editingCategory}
                        onClose={() => {
                            setShowCategoryModal(false);
                            setEditingCategory(null);
                        }}
                        onSave={(data) => {
                            console.log('Save category:', data);
                            setShowCategoryModal(false);
                            setEditingCategory(null);
                        }}
                    />
                )}

                {showUploadModal && (
                    <UploadPhotosModal
                        categories={categories}
                        onClose={() => setShowUploadModal(false)}
                    />
                )}
            </div>
        </div>
    );
}
