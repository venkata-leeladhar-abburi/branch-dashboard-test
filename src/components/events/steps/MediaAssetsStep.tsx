import { useState } from 'react';
import { Upload, X, Image as ImageIcon, Video, File, Plus } from 'lucide-react';

interface MediaAssetsStepProps {
  data: any;
  updateData: (data: any) => void;
}

export function MediaAssetsStep({ data, updateData }: MediaAssetsStepProps) {
  const [poster, setPoster] = useState(data.poster || null);
  const [additionalImages, setAdditionalImages] = useState(data.additionalImages || []);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-[#1A1A1A] mb-2">Media & Assets</h2>
        <p className="text-sm text-[#6B7280]">Upload event poster, images, and related documents</p>
      </div>

      {/* Event Poster */}
      <div>
        <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
          Event Poster <span className="text-[#EF4444]">*</span>
        </label>
        <div className="border-2 border-dashed border-[#E5E7EB] rounded-xl p-8 text-center hover:border-[#1A1A1A] transition-colors">
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-[#F7F8FA] rounded-full flex items-center justify-center mb-4">
              <Upload className="w-8 h-8 text-[#6B7280]" />
            </div>
            <h3 className="text-sm font-medium text-[#1A1A1A] mb-1">
              Drag and drop or click to browse
            </h3>
            <p className="text-xs text-[#6B7280] mb-4">
              Recommended: 1920x1080 px (16:9 ratio) • JPG, PNG, WebP • Max 5MB
            </p>
            <button className="px-4 py-2 bg-[#1A1A1A] text-white rounded-lg text-sm font-medium hover:bg-[#2D2D2D] transition-colors">
              Browse Files
            </button>
          </div>
        </div>

        {poster && (
          <div className="mt-4 p-4 border border-[#E5E7EB] rounded-lg">
            <div className="flex items-center gap-4">
              <img
                src={poster}
                alt="Event Poster"
                className="w-32 h-20 object-cover rounded"
              />
              <div className="flex-1">
                <div className="font-medium text-[#1A1A1A]">event-poster.jpg</div>
                <div className="text-xs text-[#6B7280]">1920 x 1080 • 2.4 MB</div>
              </div>
              <div className="flex gap-2">
                <button className="px-3 py-1.5 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg text-xs font-medium text-[#1A1A1A] transition-colors">
                  Edit
                </button>
                <button className="p-1.5 hover:bg-[#FEE2E2] rounded transition-colors">
                  <X className="w-4 h-4 text-[#EF4444]" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Additional Images */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="block text-sm font-medium text-[#1A1A1A]">
            Additional Images (Gallery)
          </label>
          <button className="flex items-center gap-2 px-3 py-1.5 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg text-xs font-medium text-[#1A1A1A] transition-colors">
            <Plus className="w-4 h-4" />
            Add Images
          </button>
        </div>
        
        <div className="grid grid-cols-4 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="relative group aspect-video bg-[#F7F8FA] border border-[#E5E7EB] rounded-lg overflow-hidden">
              <img
                src={`https://images.unsplash.com/photo-${1500000000000 + i * 100000}?w=300&h=200&fit=crop`}
                alt={`Gallery ${i}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all flex items-center justify-center">
                <button className="opacity-0 group-hover:opacity-100 p-2 bg-white rounded-lg transition-opacity">
                  <X className="w-4 h-4 text-[#EF4444]" />
                </button>
              </div>
            </div>
          ))}
          
          <button className="aspect-video border-2 border-dashed border-[#E5E7EB] rounded-lg flex flex-col items-center justify-center hover:border-[#1A1A1A] transition-colors">
            <ImageIcon className="w-8 h-8 text-[#6B7280] mb-2" />
            <span className="text-xs text-[#6B7280]">Add Image</span>
          </button>
        </div>
      </div>

      {/* Promotional Video */}
      <div>
        <label className="block text-sm font-medium text-[#1A1A1A] mb-3">
          Promotional Video <span className="text-[#6B7280]">(optional)</span>
        </label>
        
        <div className="space-y-3">
          <div className="flex gap-3">
            <button className="flex-1 px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] hover:bg-[#F7F8FA] transition-colors">
              Upload Video
            </button>
            <button className="flex-1 px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] hover:bg-[#F7F8FA] transition-colors">
              YouTube URL
            </button>
            <button className="flex-1 px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] hover:bg-[#F7F8FA] transition-colors">
              Vimeo URL
            </button>
          </div>
          
          <input
            type="text"
            placeholder="https://youtube.com/watch?v=..."
            className="w-full px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
          />
        </div>
      </div>

      {/* Documents & Attachments */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="block text-sm font-medium text-[#1A1A1A]">
            Documents & Attachments
          </label>
          <button className="flex items-center gap-2 px-3 py-1.5 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg text-xs font-medium text-[#1A1A1A] transition-colors">
            <Plus className="w-4 h-4" />
            Add Document
          </button>
        </div>

        <div className="space-y-3">
          <div className="p-4 border border-[#E5E7EB] rounded-lg">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-[#FEE2E2] rounded-lg flex items-center justify-center">
                <File className="w-5 h-5 text-[#EF4444]" />
              </div>
              <div className="flex-1">
                <div className="font-medium text-[#1A1A1A]">Event Rules & Guidelines.pdf</div>
                <div className="text-xs text-[#6B7280]">245 KB • Uploaded 2 hours ago</div>
              </div>
              <div className="flex gap-2">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="w-4 h-4 rounded border-[#E5E7EB]" defaultChecked />
                  <span className="text-xs text-[#6B7280]">Visible</span>
                </label>
                <button className="p-1.5 hover:bg-[#FEE2E2] rounded transition-colors">
                  <X className="w-4 h-4 text-[#EF4444]" />
                </button>
              </div>
            </div>
          </div>

          <div className="border-2 border-dashed border-[#E5E7EB] rounded-lg p-6 text-center">
            <File className="w-8 h-8 text-[#6B7280] mx-auto mb-2" />
            <p className="text-xs text-[#6B7280] mb-2">
              Upload additional resources (PDF, DOC, PPT, ZIP)
            </p>
            <button className="text-xs text-[#3B82F6] hover:underline">
              Browse Files
            </button>
          </div>
        </div>
      </div>

      {/* Sponsors & Partners */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="block text-sm font-medium text-[#1A1A1A]">
            Sponsors & Partners <span className="text-[#6B7280]">(optional)</span>
          </label>
          <button className="flex items-center gap-2 px-3 py-1.5 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg text-xs font-medium text-[#1A1A1A] transition-colors">
            <Plus className="w-4 h-4" />
            Add Sponsor
          </button>
        </div>

        <div className="space-y-3">
          {[
            { name: 'TechCorp', tier: 'Gold', logo: '#F59E0B' },
            { name: 'InnovateLabs', tier: 'Silver', logo: '#9CA3AF' },
          ].map((sponsor, i) => (
            <div key={i} className="p-4 border border-[#E5E7EB] rounded-lg">
              <div className="flex items-center gap-4">
                <div
                  className="w-16 h-16 rounded-lg flex items-center justify-center text-white font-bold"
                  style={{ backgroundColor: sponsor.logo }}
                >
                  {sponsor.name[0]}
                </div>
                <div className="flex-1">
                  <div className="font-medium text-[#1A1A1A]">{sponsor.name}</div>
                  <div className="flex items-center gap-2 mt-1">
                    <span
                      className="inline-block px-2 py-0.5 rounded text-xs font-semibold text-white"
                      style={{ backgroundColor: sponsor.logo }}
                    >
                      {sponsor.tier} Sponsor
                    </span>
                  </div>
                </div>
                <button className="p-2 hover:bg-[#FEE2E2] rounded transition-colors">
                  <X className="w-4 h-4 text-[#EF4444]" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
