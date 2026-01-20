import { useState } from 'react';
import { CheckCircle, AlertCircle, Smartphone, Monitor } from 'lucide-react';

interface ReviewPublishStepProps {
  data: any;
  updateData: (data: any) => void;
}

export function ReviewPublishStep({ data, updateData }: ReviewPublishStepProps) {
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [publishType, setPublishType] = useState('now');
  const [visibility, setVisibility] = useState('public');

  const checklistItems = [
    { label: 'Event name and description added', completed: true },
    { label: 'Venue and timing set', completed: true },
    { label: 'Rules and guidelines provided', completed: true },
    { label: 'Registration settings configured', completed: true },
    { label: 'Poster uploaded', completed: true },
    { label: 'Coordinator contact visible', completed: false, warning: true },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-[#1A1A1A] mb-2">Review & Publish</h2>
        <p className="text-sm text-[#6B7280]">Review your event and publish when ready</p>
      </div>

      {/* Summary Checklist */}
      <div>
        <h3 className="text-sm font-medium text-[#1A1A1A] mb-4">Event Summary Checklist</h3>
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-6">
          <div className="space-y-3">
            {checklistItems.map((item, index) => (
              <div
                key={index}
                className={`flex items-center gap-3 p-3 rounded-lg ${
                  item.warning ? 'bg-[#FEF3C7]' : 'bg-[#F7F8FA]'
                }`}
              >
                {item.completed ? (
                  <CheckCircle className="w-5 h-5 text-[#10B981] flex-shrink-0" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-[#F59E0B] flex-shrink-0" />
                )}
                <span className={`text-sm ${item.warning ? 'text-[#92400E]' : 'text-[#1A1A1A]'}`}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Preview */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-medium text-[#1A1A1A]">Preview</h3>
          <div className="flex items-center gap-2 bg-[#F7F8FA] p-1 rounded-lg">
            <button
              onClick={() => setPreviewDevice('desktop')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded transition-colors ${
                previewDevice === 'desktop'
                  ? 'bg-white text-[#1A1A1A] shadow-sm'
                  : 'text-[#6B7280]'
              }`}
            >
              <Monitor className="w-4 h-4" />
              <span className="text-xs font-medium">Desktop</span>
            </button>
            <button
              onClick={() => setPreviewDevice('mobile')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded transition-colors ${
                previewDevice === 'mobile'
                  ? 'bg-white text-[#1A1A1A] shadow-sm'
                  : 'text-[#6B7280]'
              }`}
            >
              <Smartphone className="w-4 h-4" />
              <span className="text-xs font-medium">Mobile</span>
            </button>
          </div>
        </div>

        <div className="border-2 border-[#E5E7EB] rounded-xl p-6 bg-[#F7F8FA]">
          <div className={`bg-white rounded-lg overflow-hidden shadow-lg mx-auto ${
            previewDevice === 'mobile' ? 'max-w-sm' : ''
          }`}>
            <div className="aspect-video bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] flex items-center justify-center text-white">
              <div className="text-center">
                <div className="text-2xl font-bold mb-2">AI/ML Workshop 2025</div>
                <div className="text-sm opacity-90">Event Preview</div>
              </div>
            </div>
            <div className="p-6">
              <div className="inline-block px-3 py-1 bg-[#8B5CF6] text-white text-xs font-semibold rounded-full mb-3">
                Workshops
              </div>
              <h3 className="text-lg font-semibold text-[#1A1A1A] mb-2">
                AI/ML Workshop 2025
              </h3>
              <p className="text-sm text-[#6B7280] mb-4">
                Learn the fundamentals of Artificial Intelligence and Machine Learning in this hands-on workshop.
              </p>
              <div className="space-y-2 text-sm text-[#6B7280]">
                <div className="flex items-center gap-2">
                  <span>📍</span> Seminar Hall A
                </div>
                <div className="flex items-center gap-2">
                  <span>📅</span> Nov 15, 2025 • 10:00 AM
                </div>
                <div className="flex items-center gap-2">
                  <span>👥</span> 145/200 registered
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SEO & Visibility */}
      <div>
        <h3 className="text-sm font-medium text-[#1A1A1A] mb-4">SEO & Visibility</h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#6B7280] mb-2">Event Slug (URL)</label>
            <div className="flex items-center gap-2">
              <span className="text-sm text-[#6B7280]">yourdomain.com/events/</span>
              <input
                type="text"
                placeholder="ai-ml-workshop-2025"
                className="flex-1 px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
              />
            </div>
            <p className="text-xs text-[#6B7280] mt-1">Auto-generated from event name. Must be unique and URL-safe.</p>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#6B7280] mb-2">Meta Description</label>
            <textarea
              rows={3}
              maxLength={160}
              placeholder="Brief description for search engines and social media sharing..."
              className="w-full px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A] resize-none"
            />
            <p className="text-xs text-[#6B7280] mt-1">0/160 characters</p>
          </div>

          <label className="flex items-center justify-between p-4 border border-[#E5E7EB] rounded-lg cursor-pointer hover:bg-[#F7F8FA] transition-colors">
            <div>
              <div className="font-medium text-[#1A1A1A]">Featured Event</div>
              <div className="text-xs text-[#6B7280] mt-1">Show this event prominently on homepage</div>
            </div>
            <input type="checkbox" className="w-5 h-5 rounded border-[#E5E7EB]" />
          </label>
        </div>
      </div>

      {/* Visibility Settings */}
      <div>
        <label className="block text-sm font-medium text-[#1A1A1A] mb-3">
          Visibility Settings <span className="text-[#EF4444]">*</span>
        </label>
        <div className="space-y-3">
          {[
            { value: 'public', label: 'Public', description: 'Visible to everyone' },
            { value: 'private', label: 'Private', description: 'Only accessible with direct link' },
            { value: 'branch', label: 'Branch Only', description: 'Visible only to branch students' },
            { value: 'internal', label: 'Internal', description: 'Admin and coordinators only' },
          ].map(({ value, label, description }) => (
            <label
              key={value}
              className={`flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                visibility === value
                  ? 'border-[#1A1A1A] bg-[#F7F8FA]'
                  : 'border-[#E5E7EB] hover:border-[#D1D5DB]'
              }`}
            >
              <input
                type="radio"
                name="visibility"
                value={value}
                checked={visibility === value}
                onChange={(e) => setVisibility(e.target.value)}
                className="w-4 h-4 text-[#1A1A1A]"
              />
              <div>
                <div className="font-medium text-[#1A1A1A]">{label}</div>
                <div className="text-xs text-[#6B7280]">{description}</div>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Publishing Options */}
      <div>
        <h3 className="text-sm font-medium text-[#1A1A1A] mb-4">Publishing Options</h3>
        
        <div className="space-y-3 mb-4">
          <label className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition-all">
            <input
              type="radio"
              name="publishType"
              value="now"
              checked={publishType === 'now'}
              onChange={(e) => setPublishType(e.target.value)}
              className="w-4 h-4 text-[#1A1A1A]"
            />
            <div>
              <div className="font-medium text-[#1A1A1A]">Publish Now</div>
              <div className="text-xs text-[#6B7280]">Make event live immediately</div>
            </div>
          </label>

          <label className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition-all">
            <input
              type="radio"
              name="publishType"
              value="scheduled"
              checked={publishType === 'scheduled'}
              onChange={(e) => setPublishType(e.target.value)}
              className="w-4 h-4 text-[#1A1A1A]"
            />
            <div className="flex-1">
              <div className="font-medium text-[#1A1A1A]">Schedule for Later</div>
              <div className="text-xs text-[#6B7280] mb-2">Choose when to publish</div>
              {publishType === 'scheduled' && (
                <div className="flex gap-3">
                  <input type="date" className="px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm" />
                  <input type="time" className="px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm" />
                </div>
              )}
            </div>
          </label>
        </div>

        <div className="bg-[#F7F8FA] border border-[#E5E7EB] rounded-lg p-4">
          <h4 className="text-xs font-semibold text-[#6B7280] mb-3">NOTIFICATION ON PUBLISH</h4>
          <div className="space-y-2">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="w-4 h-4 rounded border-[#E5E7EB]" defaultChecked />
              <span className="text-sm text-[#1A1A1A]">Send push notification to app users</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" className="w-4 h-4 rounded border-[#E5E7EB]" defaultChecked />
              <span className="text-sm text-[#1A1A1A]">Send email to branch students</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" className="w-4 h-4 rounded border-[#E5E7EB]" />
              <span className="text-sm text-[#1A1A1A]">Post on main website</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" className="w-4 h-4 rounded border-[#E5E7EB]" />
              <span className="text-sm text-[#1A1A1A]">Share on social media</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
