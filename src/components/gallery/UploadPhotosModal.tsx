import { useState } from 'react';
import { X, Upload, Check, AlertCircle, RefreshCw, Search, Download, Trash2, ZoomIn, ChevronLeft, ChevronRight, Grid3x3 } from 'lucide-react';
import { PhotoDetailModal } from './PhotoDetailModal';

interface UploadPhotosModalProps {
  categories: any[];
  onClose: () => void;
}

const mockUploadedPhotos = [
  {
    id: 1,
    filename: 'event-photo-001.jpg',
    size: '2.4 MB',
    dimensions: '1920 x 1080',
    uploadDate: '2025-11-06 10:30 AM',
    thumbnail: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=300&fit=crop',
    status: 'success',
  },
  {
    id: 2,
    filename: 'workshop-photo-042.jpg',
    size: '3.1 MB',
    dimensions: '1920 x 1080',
    uploadDate: '2025-11-06 10:31 AM',
    thumbnail: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&h=300&fit=crop',
    status: 'success',
  },
  {
    id: 3,
    filename: 'team-photo-015.jpg',
    size: '1.8 MB',
    dimensions: '1920 x 1080',
    uploadDate: '2025-11-06 10:32 AM',
    thumbnail: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop',
    status: 'success',
  },
  {
    id: 4,
    filename: 'hackathon-scene-028.jpg',
    size: '2.7 MB',
    dimensions: '1920 x 1080',
    uploadDate: '2025-11-06 10:33 AM',
    thumbnail: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400&h=300&fit=crop',
    status: 'success',
  },
];

export function UploadPhotosModal({ categories, onClose }: UploadPhotosModalProps) {
  const [step, setStep] = useState<'upload' | 'manage'>('upload');
  const [uploadedPhotos, setUploadedPhotos] = useState<any[]>([]);
  const [selectedPhotos, setSelectedPhotos] = useState<number[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [gridSize, setGridSize] = useState<'small' | 'medium' | 'large'>('medium');
  const [selectedPhoto, setSelectedPhoto] = useState<any>(null);

  const handleUploadComplete = () => {
    setUploadedPhotos(mockUploadedPhotos);
    setStep('manage');
  };

  const toggleSelectPhoto = (id: number) => {
    setSelectedPhotos(prev =>
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedPhotos.length === uploadedPhotos.length) {
      setSelectedPhotos([]);
    } else {
      setSelectedPhotos(uploadedPhotos.map(p => p.id));
    }
  };

  const getGridClass = () => {
    switch (gridSize) {
      case 'small':
        return 'grid-cols-6';
      case 'medium':
        return 'grid-cols-4';
      case 'large':
        return 'grid-cols-3';
      default:
        return 'grid-cols-4';
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-white border-b border-[#E5E7EB] px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-[#1A1A1A]">
            {step === 'upload' ? 'Upload Photos' : 'Manage Photos'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-[#F7F8FA] rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-[#6B7280]" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {step === 'upload' ? (
            <div className="p-8">
              {/* Upload Zone */}
              <div className="border-2 border-dashed border-[#E5E7EB] rounded-xl p-12 text-center hover:border-[#1A1A1A] transition-colors">
                <div className="flex flex-col items-center">
                  <div className="w-20 h-20 bg-[#F7F8FA] rounded-full flex items-center justify-center mb-4">
                    <Upload className="w-10 h-10 text-[#6B7280]" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#1A1A1A] mb-2">
                    Drag photos here or click to browse
                  </h3>
                  <p className="text-sm text-[#6B7280] mb-6">
                    Support: JPG, PNG, WebP • Max 10MB per image • Bulk limit: 50 images
                  </p>
                  <button
                    onClick={handleUploadComplete}
                    className="px-6 py-3 bg-[#1A1A1A] text-white rounded-lg text-sm font-medium hover:bg-[#2D2D2D] transition-colors"
                  >
                    Browse Files
                  </button>
                </div>
              </div>

              {/* Upload Progress (if uploading) */}
              <div className="mt-6 space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="p-4 bg-[#F7F8FA] border border-[#E5E7EB] rounded-lg">
                    <div className="flex items-center gap-3 mb-2">
                      <Check className="w-5 h-5 text-[#10B981]" />
                      <span className="text-sm font-medium text-[#1A1A1A]">
                        photo-{i}.jpg
                      </span>
                      <span className="text-xs text-[#6B7280] ml-auto">2.4 MB</span>
                    </div>
                    <div className="h-1.5 bg-[#E5E7EB] rounded-full overflow-hidden">
                      <div className="h-full bg-[#10B981] rounded-full" style={{ width: '100%' }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="p-6">
              {/* Toolbar */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={selectedPhotos.length === uploadedPhotos.length}
                      onChange={toggleSelectAll}
                      className="w-4 h-4 rounded border-[#E5E7EB]"
                    />
                    <span className="text-sm text-[#6B7280]">Select All</span>
                  </label>
                  
                  {selectedPhotos.length > 0 && (
                    <span className="text-sm font-medium text-[#1A1A1A]">
                      {selectedPhotos.length} selected
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  {/* Search */}
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
                    <input
                      type="text"
                      placeholder="Search photos..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 pr-4 py-2 bg-[#F7F8FA] border border-[#E5E7EB] rounded-lg text-sm w-64 focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
                    />
                  </div>

                  {/* Filter & Sort */}
                  <select className="px-3 py-2 bg-[#F7F8FA] border border-[#E5E7EB] rounded-lg text-sm focus:outline-none">
                    <option>All Categories</option>
                    {categories.map(cat => (
                      <option key={cat.id}>{cat.name}</option>
                    ))}
                  </select>

                  <select className="px-3 py-2 bg-[#F7F8FA] border border-[#E5E7EB] rounded-lg text-sm focus:outline-none">
                    <option>Newest First</option>
                    <option>Oldest First</option>
                    <option>Name (A-Z)</option>
                  </select>

                  {/* Grid Size */}
                  <div className="flex items-center gap-1 bg-[#F7F8FA] border border-[#E5E7EB] rounded-lg p-1">
                    {(['small', 'medium', 'large'] as const).map((size) => (
                      <button
                        key={size}
                        onClick={() => setGridSize(size)}
                        className={`p-1.5 rounded transition-colors ${
                          gridSize === size ? 'bg-white text-[#1A1A1A]' : 'text-[#6B7280]'
                        }`}
                      >
                        <Grid3x3 className="w-4 h-4" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bulk Actions */}
              {selectedPhotos.length > 0 && (
                <div className="mb-6 p-4 bg-[#F7F8FA] border border-[#E5E7EB] rounded-lg flex items-center justify-between">
                  <span className="text-sm font-medium text-[#1A1A1A]">
                    {selectedPhotos.length} photo{selectedPhotos.length > 1 ? 's' : ''} selected
                  </span>
                  <div className="flex items-center gap-2">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] hover:bg-[#F7F8FA] transition-colors">
                      Move to Category
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] hover:bg-[#F7F8FA] transition-colors">
                      <Download className="w-4 h-4" />
                      Download
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#EF4444] hover:bg-[#FEE2E2] transition-colors">
                      <Trash2 className="w-4 h-4" />
                      Delete
                    </button>
                  </div>
                </div>
              )}

              {/* Photo Grid */}
              <div className={`grid ${getGridClass()} gap-4`}>
                {uploadedPhotos.map((photo) => (
                  <div
                    key={photo.id}
                    className="relative group aspect-square bg-[#F7F8FA] border border-[#E5E7EB] rounded-lg overflow-hidden cursor-pointer"
                    onClick={() => setSelectedPhoto(photo)}
                  >
                    <img
                      src={photo.thumbnail}
                      alt={photo.filename}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    
                    {/* Checkbox */}
                    <div
                      className="absolute top-2 left-2 z-10"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSelectPhoto(photo.id);
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={selectedPhotos.includes(photo.id)}
                        onChange={() => {}}
                        className="w-5 h-5 rounded border-2 border-white shadow-lg"
                      />
                    </div>

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <div className="text-white text-center p-2">
                        <div className="text-xs font-medium mb-1">{photo.filename}</div>
                        <div className="text-xs opacity-90">{photo.dimensions}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-white border-t border-[#E5E7EB] px-6 py-4 flex items-center justify-between">
          <div className="text-sm text-[#6B7280]">
            {step === 'manage' && `${uploadedPhotos.length} photo${uploadedPhotos.length !== 1 ? 's' : ''} uploaded`}
          </div>
          <div className="flex items-center gap-3">
            {step === 'manage' && (
              <button
                onClick={() => setStep('upload')}
                className="px-5 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] hover:bg-[#F7F8FA] transition-colors"
              >
                Upload More
              </button>
            )}
            <button
              onClick={onClose}
              className="px-5 py-2.5 bg-[#1A1A1A] text-white rounded-lg text-sm font-medium hover:bg-[#2D2D2D] transition-colors"
            >
              Done
            </button>
          </div>
        </div>
      </div>

      {/* Photo Detail Modal */}
      {selectedPhoto && (
        <PhotoDetailModal
          photo={selectedPhoto}
          allPhotos={uploadedPhotos}
          categories={categories}
          onClose={() => setSelectedPhoto(null)}
          onNavigate={(direction) => {
            const currentIndex = uploadedPhotos.findIndex(p => p.id === selectedPhoto.id);
            const newIndex = direction === 'next'
              ? (currentIndex + 1) % uploadedPhotos.length
              : (currentIndex - 1 + uploadedPhotos.length) % uploadedPhotos.length;
            setSelectedPhoto(uploadedPhotos[newIndex]);
          }}
        />
      )}
    </div>
  );
}
