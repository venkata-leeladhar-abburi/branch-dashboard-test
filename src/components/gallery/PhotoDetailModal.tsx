import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Download, Trash2, Replace, Plus } from 'lucide-react';
import { useState } from 'react';

interface PhotoDetailModalProps {
  photo: any;
  allPhotos: any[];
  categories: any[];
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export function PhotoDetailModal({ photo, allPhotos, categories, onClose, onNavigate }: PhotoDetailModalProps) {
  const [zoom, setZoom] = useState(100);
  const [caption, setCaption] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [tags, setTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState('');
  const [altText, setAltText] = useState('');
  const [credit, setCredit] = useState('');
  const [showOnWebsite, setShowOnWebsite] = useState(true);
  const [featured, setFeatured] = useState(false);

  const currentIndex = allPhotos.findIndex(p => p.id === photo.id);

  const addTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags([...tags, newTag.trim()]);
      setNewTag('');
    }
  };

  const removeTag = (tag: string) => {
    setTags(tags.filter(t => t !== tag));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-[60]">
      <div className="w-full h-full flex">
        {/* Image Display */}
        <div className="flex-1 flex items-center justify-center p-8 relative">
          {/* Navigation Arrows */}
          <button
            onClick={() => onNavigate('prev')}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white bg-opacity-10 hover:bg-opacity-20 rounded-full backdrop-blur-sm transition-all"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
          <button
            onClick={() => onNavigate('next')}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white bg-opacity-10 hover:bg-opacity-20 rounded-full backdrop-blur-sm transition-all"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-3 bg-white bg-opacity-10 hover:bg-opacity-20 rounded-full backdrop-blur-sm transition-all"
          >
            <X className="w-6 h-6 text-white" />
          </button>

          {/* Zoom Controls */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-white bg-opacity-10 backdrop-blur-sm rounded-full p-2">
            <button
              onClick={() => setZoom(Math.max(50, zoom - 25))}
              className="p-2 hover:bg-white hover:bg-opacity-20 rounded-full transition-all"
            >
              <ZoomOut className="w-5 h-5 text-white" />
            </button>
            <span className="text-white text-sm font-medium px-3">{zoom}%</span>
            <button
              onClick={() => setZoom(Math.min(200, zoom + 25))}
              className="p-2 hover:bg-white hover:bg-opacity-20 rounded-full transition-all"
            >
              <ZoomIn className="w-5 h-5 text-white" />
            </button>
          </div>

          {/* Image */}
          <img
            src={photo.thumbnail}
            alt={photo.filename}
            className="max-w-full max-h-full object-contain transition-transform"
            style={{ transform: `scale(${zoom / 100})` }}
          />

          {/* Photo Counter */}
          <div className="absolute top-4 left-4 px-3 py-1.5 bg-white bg-opacity-10 backdrop-blur-sm rounded-full">
            <span className="text-white text-sm font-medium">
              {currentIndex + 1} / {allPhotos.length}
            </span>
          </div>
        </div>

        {/* Details Panel */}
        <div className="w-96 bg-white overflow-y-auto">
          <div className="p-6 space-y-6">
            {/* Header */}
            <div>
              <h3 className="text-lg font-semibold text-[#1A1A1A] mb-1">Photo Details</h3>
              <p className="text-sm text-[#6B7280]">Edit information and settings</p>
            </div>

            {/* Image Info */}
            <div className="pb-6 border-b border-[#E5E7EB]">
              <h4 className="text-xs font-semibold text-[#6B7280] mb-3">IMAGE INFO</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#6B7280]">Filename:</span>
                  <span className="text-[#1A1A1A] font-medium">{photo.filename}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B7280]">Size:</span>
                  <span className="text-[#1A1A1A] font-medium">{photo.size}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B7280]">Dimensions:</span>
                  <span className="text-[#1A1A1A] font-medium">{photo.dimensions}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B7280]">Upload Date:</span>
                  <span className="text-[#1A1A1A] font-medium">{photo.uploadDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B7280]">Uploaded by:</span>
                  <span className="text-[#1A1A1A] font-medium">Admin</span>
                </div>
              </div>
            </div>

            {/* Caption */}
            <div>
              <label className="block text-sm font-medium text-[#1A1A1A] mb-2">Caption</label>
              <textarea
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                rows={3}
                placeholder="Add a caption for this photo..."
                className="w-full px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A] resize-none"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-[#1A1A1A] mb-2">Category</label>
              <select
                multiple
                className="w-full px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
                size={5}
              >
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
              <p className="text-xs text-[#6B7280] mt-1">Hold Ctrl/Cmd to select multiple</p>
            </div>

            {/* Tags */}
            <div>
              <label className="block text-sm font-medium text-[#1A1A1A] mb-2">Tags</label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addTag()}
                  placeholder="Add tag..."
                  className="flex-1 px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
                />
                <button
                  onClick={addTag}
                  className="p-2 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg transition-colors"
                >
                  <Plus className="w-5 h-5 text-[#6B7280]" />
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-1.5 px-2.5 py-1 bg-[#F7F8FA] border border-[#E5E7EB] rounded-full text-xs"
                  >
                    <span className="text-[#1A1A1A]">{tag}</span>
                    <button
                      onClick={() => removeTag(tag)}
                      className="hover:text-[#EF4444] transition-colors"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Alt Text */}
            <div>
              <label className="block text-sm font-medium text-[#1A1A1A] mb-2">Alt Text (Accessibility)</label>
              <input
                type="text"
                value={altText}
                onChange={(e) => setAltText(e.target.value)}
                placeholder="Describe the image for screen readers..."
                className="w-full px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
              />
            </div>

            {/* Credit */}
            <div>
              <label className="block text-sm font-medium text-[#1A1A1A] mb-2">Credit/Photographer</label>
              <input
                type="text"
                value={credit}
                onChange={(e) => setCredit(e.target.value)}
                placeholder="Photo credit..."
                className="w-full px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
              />
            </div>

            {/* Visibility Toggles */}
            <div className="space-y-3 pb-6 border-b border-[#E5E7EB]">
              <label className="flex items-center justify-between p-3 bg-[#F7F8FA] rounded-lg cursor-pointer">
                <div>
                  <div className="text-sm font-medium text-[#1A1A1A]">Show on Main Website</div>
                  <div className="text-xs text-[#6B7280]">Make visible to public</div>
                </div>
                <input
                  type="checkbox"
                  checked={showOnWebsite}
                  onChange={(e) => setShowOnWebsite(e.target.checked)}
                  className="w-5 h-5 rounded border-[#E5E7EB]"
                />
              </label>

              <label className="flex items-center justify-between p-3 bg-[#F7F8FA] rounded-lg cursor-pointer">
                <div>
                  <div className="text-sm font-medium text-[#1A1A1A]">Featured Image</div>
                  <div className="text-xs text-[#6B7280]">Highlight this photo</div>
                </div>
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                  className="w-5 h-5 rounded border-[#E5E7EB]"
                />
              </label>
            </div>

            {/* Actions */}
            <div className="space-y-2">
              <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] transition-colors">
                <Replace className="w-4 h-4" />
                Replace Image
              </button>
              <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] transition-colors">
                <Download className="w-4 h-4" />
                Download Original
              </button>
              <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-[#FEE2E2] hover:bg-[#FECACA] border border-[#FEE2E2] rounded-lg text-sm font-medium text-[#EF4444] transition-colors">
                <Trash2 className="w-4 h-4" />
                Delete Photo
              </button>
            </div>

            {/* Save Button */}
            <button className="w-full px-4 py-3 bg-[#1A1A1A] text-white rounded-lg text-sm font-medium hover:bg-[#2D2D2D] transition-colors">
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
