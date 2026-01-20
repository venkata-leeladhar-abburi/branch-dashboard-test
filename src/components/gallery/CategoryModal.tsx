import { useState } from 'react';
import { X, Upload, Image as ImageIcon } from 'lucide-react';

interface CategoryModalProps {
  category?: any;
  onClose: () => void;
  onSave: (data: any) => void;
}

export function CategoryModal({ category, onClose, onSave }: CategoryModalProps) {
  const [name, setName] = useState(category?.name || '');
  const [description, setDescription] = useState(category?.description || '');
  const [visibility, setVisibility] = useState(category?.visibility || 'public');
  const [displayOrder, setDisplayOrder] = useState(category?.displayOrder || 1);
  const [coverImage, setCoverImage] = useState(category?.coverImage || null);

  const handleSave = () => {
    onSave({
      name,
      description,
      visibility,
      displayOrder,
      coverImage,
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-[#E5E7EB] px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-[#1A1A1A]">
            {category ? 'Edit Category' : 'Create New Category'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-[#F7F8FA] rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-[#6B7280]" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Category Name */}
          <div>
            <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
              Category Name <span className="text-[#EF4444]">*</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={50}
              placeholder="e.g., Technical Events"
              className="w-full px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
            />
            <div className="flex items-center justify-between mt-1">
              <span className="text-xs text-[#6B7280]">Choose a descriptive name</span>
              <span className="text-xs text-[#6B7280]">{name.length}/50</span>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              maxLength={200}
              rows={3}
              placeholder="Brief description of this category..."
              className="w-full px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A] resize-none"
            />
            <div className="flex items-center justify-between mt-1">
              <span className="text-xs text-[#6B7280]">Optional description</span>
              <span className="text-xs text-[#6B7280]">{description.length}/200</span>
            </div>
          </div>

          {/* Cover Image */}
          <div>
            <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
              Cover Image
            </label>
            
            {coverImage ? (
              <div className="relative">
                <img
                  src={coverImage}
                  alt="Cover"
                  className="w-full aspect-video object-cover rounded-lg"
                />
                <button
                  onClick={() => setCoverImage(null)}
                  className="absolute top-3 right-3 p-2 bg-white hover:bg-[#FEE2E2] rounded-lg shadow-lg transition-colors"
                >
                  <X className="w-4 h-4 text-[#EF4444]" />
                </button>
              </div>
            ) : (
              <div className="border-2 border-dashed border-[#E5E7EB] rounded-lg p-8 text-center hover:border-[#1A1A1A] transition-colors cursor-pointer">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-[#F7F8FA] rounded-full flex items-center justify-center mb-3">
                    <Upload className="w-6 h-6 text-[#6B7280]" />
                  </div>
                  <h3 className="text-sm font-medium text-[#1A1A1A] mb-1">
                    Upload cover image
                  </h3>
                  <p className="text-xs text-[#6B7280] mb-3">
                    Recommended: 16:9 or 4:3 ratio • JPG, PNG • Max 5MB
                  </p>
                  <button className="px-4 py-2 bg-[#1A1A1A] text-white rounded-lg text-sm font-medium hover:bg-[#2D2D2D] transition-colors">
                    Browse Files
                  </button>
                </div>
              </div>
            )}
            <p className="text-xs text-[#6B7280] mt-2">
              Or select from existing photos when uploading
            </p>
          </div>

          {/* Visibility */}
          <div>
            <label className="block text-sm font-medium text-[#1A1A1A] mb-3">
              Visibility <span className="text-[#EF4444]">*</span>
            </label>
            <div className="space-y-3">
              <label className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition-all hover:border-[#D1D5DB]">
                <input
                  type="radio"
                  name="visibility"
                  value="public"
                  checked={visibility === 'public'}
                  onChange={(e) => setVisibility(e.target.value)}
                  className="w-4 h-4 text-[#1A1A1A]"
                />
                <div>
                  <div className="font-medium text-[#1A1A1A]">Public</div>
                  <div className="text-xs text-[#6B7280]">Visible on main website</div>
                </div>
              </label>

              <label className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition-all hover:border-[#D1D5DB]">
                <input
                  type="radio"
                  name="visibility"
                  value="private"
                  checked={visibility === 'private'}
                  onChange={(e) => setVisibility(e.target.value)}
                  className="w-4 h-4 text-[#1A1A1A]"
                />
                <div>
                  <div className="font-medium text-[#1A1A1A]">Private</div>
                  <div className="text-xs text-[#6B7280]">Only visible in admin panel</div>
                </div>
              </label>

              <label className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition-all hover:border-[#D1D5DB]">
                <input
                  type="radio"
                  name="visibility"
                  value="branch"
                  checked={visibility === 'branch'}
                  onChange={(e) => setVisibility(e.target.value)}
                  className="w-4 h-4 text-[#1A1A1A]"
                />
                <div>
                  <div className="font-medium text-[#1A1A1A]">Branch Only</div>
                  <div className="text-xs text-[#6B7280]">Visible only to branch students</div>
                </div>
              </label>
            </div>
          </div>

          {/* Display Order */}
          <div>
            <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
              Display Order
            </label>
            <input
              type="number"
              min="1"
              value={displayOrder}
              onChange={(e) => setDisplayOrder(parseInt(e.target.value))}
              className="w-full px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
            />
            <p className="text-xs text-[#6B7280] mt-1">
              Lower numbers appear first
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-white border-t border-[#E5E7EB] px-6 py-4 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] hover:bg-[#F7F8FA] transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-5 py-2.5 bg-[#1A1A1A] text-white rounded-lg text-sm font-medium hover:bg-[#2D2D2D] transition-colors"
          >
            Save Category
          </button>
        </div>
      </div>
    </div>
  );
}
