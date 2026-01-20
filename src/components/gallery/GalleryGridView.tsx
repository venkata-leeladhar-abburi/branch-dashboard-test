import { Image, Edit, Upload, ArrowUpDown, Trash2, MoreHorizontal, Globe, Lock, Users } from 'lucide-react';
import { useState } from 'react';
import { ActionMenu } from '../ActionMenu';
import { Toast } from '../Toast';
import { useToast } from '../../hooks/useToast';

interface GalleryGridViewProps {
  categories: any[];
  onEditCategory: (category: any) => void;
  onUploadPhotos: () => void;
}

export function GalleryGridView({ categories, onEditCategory, onUploadPhotos }: GalleryGridViewProps) {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const { toast, showToast, hideToast } = useToast();

  const getVisibilityIcon = (visibility: string) => {
    switch (visibility) {
      case 'public':
        return <Globe className="w-3 h-3" />;
      case 'private':
        return <Lock className="w-3 h-3" />;
      case 'branch':
        return <Users className="w-3 h-3" />;
      default:
        return <Globe className="w-3 h-3" />;
    }
  };

  const getVisibilityColor = (visibility: string) => {
    switch (visibility) {
      case 'public':
        return 'bg-[#D1FAE5] text-[#065F46]';
      case 'private':
        return 'bg-[#FEE2E2] text-[#991B1B]';
      case 'branch':
        return 'bg-[#DBEAFE] text-[#1E40AF]';
      default:
        return 'bg-[#F3F4F6] text-[#6B7280]';
    }
  };

  return (
    <div className="grid grid-cols-3 gap-6">
      {categories.map((category) => (
        <div
          key={category.id}
          className="bg-white rounded-xl border border-[#E5E7EB] overflow-hidden hover:shadow-lg transition-all group"
          onMouseEnter={() => setHoveredCard(category.id)}
          onMouseLeave={() => setHoveredCard(null)}
        >
          {/* Cover Image */}
          <div className="relative aspect-video overflow-hidden bg-[#F7F8FA]">
            <img
              src={category.coverImage}
              alt={category.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            
            {/* Visibility Badge */}
            <div className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-semibold backdrop-blur-sm ${getVisibilityColor(category.visibility)}`}>
              <div className="flex items-center gap-1.5">
                {getVisibilityIcon(category.visibility)}
                <span className="capitalize">{category.visibility}</span>
              </div>
            </div>

            {/* Hover Overlay */}
            {hoveredCard === category.id && (
              <div className="absolute inset-0 bg-[#1A1A1A] bg-opacity-60 flex items-center justify-center gap-2">
                <button
                  onClick={() => onEditCategory(category)}
                  className="p-3 bg-white rounded-lg hover:bg-[#F7F8FA] transition-colors"
                  title="Edit Category"
                >
                  <Edit className="w-5 h-5 text-[#1A1A1A]" />
                </button>
                <button
                  onClick={onUploadPhotos}
                  className="p-3 bg-white rounded-lg hover:bg-[#F7F8FA] transition-colors"
                  title="Add Photos"
                >
                  <Upload className="w-5 h-5 text-[#1A1A1A]" />
                </button>
                <button
                  className="p-3 bg-white rounded-lg hover:bg-[#F7F8FA] transition-colors"
                  title="Reorder Photos"
                >
                  <ArrowUpDown className="w-5 h-5 text-[#1A1A1A]" />
                </button>
              </div>
            )}
          </div>

          {/* Category Details */}
          <div className="p-5">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h3 className="text-base font-semibold text-[#1A1A1A] mb-1 line-clamp-1">
                  {category.name}
                </h3>
                <div className="flex items-center gap-2 text-sm text-[#6B7280]">
                  <Image className="w-4 h-4" />
                  <span>{category.photoCount} photos</span>
                </div>
              </div>
              
              <ActionMenu
                actions={[
                  {
                    label: 'View Gallery',
                    icon: 'view',
                    onClick: () => showToast(`Opening ${category.name}`, 'info')
                  },
                  {
                    label: 'Edit Category',
                    icon: 'edit',
                    onClick: () => {
                      onEditCategory(category);
                      showToast('Opening editor...', 'info');
                    }
                  },
                  {
                    label: 'Upload Photos',
                    icon: 'download',
                    onClick: () => {
                      onUploadPhotos();
                      showToast('Opening upload dialog...', 'info');
                    }
                  },
                  { divider: true } as any,
                  {
                    label: 'Set as Featured',
                    icon: 'star',
                    onClick: () => showToast(`${category.name} marked as featured`, 'success')
                  },
                  {
                    label: 'Download All Photos',
                    icon: 'download',
                    onClick: () => showToast(`Downloading ${category.photoCount} photos...`, 'info')
                  },
                  {
                    label: 'Share Gallery',
                    icon: 'share',
                    onClick: () => showToast('Share link copied to clipboard', 'success')
                  },
                  { divider: true } as any,
                  {
                    label: 'Archive Category',
                    icon: 'archive',
                    onClick: () => showToast(`${category.name} archived`, 'warning')
                  },
                  {
                    label: 'Delete Category',
                    icon: 'delete',
                    onClick: () => showToast(`${category.name} deleted`, 'error'),
                    danger: true
                  },
                ]}
                size="sm"
              />
            </div>

            <div className="space-y-1 text-xs text-[#6B7280] mb-4">
              <div>Created: {new Date(category.dateCreated).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</div>
              <div>Updated: {new Date(category.lastUpdated).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</div>
            </div>

            {/* Actions */}
            <div className="flex gap-2 pt-4 border-t border-[#E5E7EB]">
              <button
                onClick={() => onEditCategory(category)}
                className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-[#F7F8FA] hover:bg-[#F3F4F6] rounded-lg text-sm font-medium text-[#1A1A1A] transition-colors"
              >
                <Edit className="w-4 h-4" />
                Edit
              </button>
              <button
                onClick={onUploadPhotos}
                className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-[#F7F8FA] hover:bg-[#F3F4F6] rounded-lg text-sm font-medium text-[#1A1A1A] transition-colors"
              >
                <Upload className="w-4 h-4" />
                Add Photos
              </button>
              <button className="p-2 bg-[#F7F8FA] hover:bg-[#FEE2E2] rounded-lg transition-colors">
                <Trash2 className="w-4 h-4 text-[#EF4444]" />
              </button>
            </div>
          </div>
        </div>
      ))}
      
      {toast && <Toast {...toast} onClose={hideToast} />}
    </div>
  );
}