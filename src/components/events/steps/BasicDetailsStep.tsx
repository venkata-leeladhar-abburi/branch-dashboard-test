import { useState } from 'react';
import { Info } from 'lucide-react';

interface BasicDetailsStepProps {
  data: any;
  updateData: (data: any) => void;
}

export function BasicDetailsStep({ data, updateData }: BasicDetailsStepProps) {
  const [eventName, setEventName] = useState(data.eventName || '');
  const [category, setCategory] = useState(data.category || '');
  const [subCategory, setSubCategory] = useState(data.subCategory || '');
  const [eventType, setEventType] = useState(data.eventType || 'individual');
  const [teamSize, setTeamSize] = useState(data.teamSize || { min: 2, max: 5 });
  const [shortDescription, setShortDescription] = useState(data.shortDescription || '');
  const [detailedDescription, setDetailedDescription] = useState(data.detailedDescription || '');

  const categories = [
    'Technical Events',
    'Technical Fun Games',
    'Hackathons',
    'Quizzes',
    'Workshops',
    'Project Expo',
    'Fun Games',
  ];

  const subCategories: Record<string, string[]> = {
    'Technical Events': ['Coding', 'Robotics', 'AI/ML', 'IoT', 'Web Development', 'Mobile Apps'],
    'Workshops': ['Technical', 'Soft Skills', 'Industry Expert', 'Hands-on'],
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-[#1A1A1A] mb-2">Basic Details</h2>
        <p className="text-sm text-[#6B7280]">Enter the basic information about your event</p>
      </div>

      {/* Event Name */}
      <div>
        <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
          Event Name <span className="text-[#EF4444]">*</span>
        </label>
        <input
          type="text"
          value={eventName}
          onChange={(e) => {
            setEventName(e.target.value);
            updateData({ eventName: e.target.value });
          }}
          maxLength={100}
          placeholder="Enter a clear, descriptive name"
          className="w-full px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A] focus:border-transparent"
        />
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs text-[#6B7280]">Choose a clear, descriptive name</span>
          <span className="text-xs text-[#6B7280]">{eventName.length}/100</span>
        </div>
      </div>

      {/* Category and Sub-Category */}
      <div className="grid grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
            Category <span className="text-[#EF4444]">*</span>
          </label>
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setSubCategory('');
              updateData({ category: e.target.value, subCategory: '' });
            }}
            className="w-full px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A] cursor-pointer"
          >
            <option value="">Select a category</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
            Sub-Category <span className="text-[#6B7280]">(optional)</span>
          </label>
          <select
            value={subCategory}
            onChange={(e) => {
              setSubCategory(e.target.value);
              updateData({ subCategory: e.target.value });
            }}
            disabled={!category || !subCategories[category]}
            className="w-full px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A] cursor-pointer disabled:bg-[#F7F8FA] disabled:cursor-not-allowed"
          >
            <option value="">Select a sub-category</option>
            {category && subCategories[category]?.map((subCat) => (
              <option key={subCat} value={subCat}>{subCat}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Event Type */}
      <div>
        <label className="block text-sm font-medium text-[#1A1A1A] mb-3">
          Event Type <span className="text-[#EF4444]">*</span>
        </label>
        <div className="space-y-3">
          <label className="flex items-center gap-3 p-4 border border-[#E5E7EB] rounded-lg cursor-pointer hover:bg-[#F7F8FA] transition-colors">
            <input
              type="radio"
              name="eventType"
              value="individual"
              checked={eventType === 'individual'}
              onChange={(e) => {
                setEventType(e.target.value);
                updateData({ eventType: e.target.value });
              }}
              className="w-4 h-4 text-[#1A1A1A] focus:ring-2 focus:ring-[#1A1A1A]"
            />
            <div>
              <div className="font-medium text-[#1A1A1A]">Individual Event</div>
              <div className="text-xs text-[#6B7280]">Participants compete individually</div>
            </div>
          </label>

          <label className="flex items-center gap-3 p-4 border border-[#E5E7EB] rounded-lg cursor-pointer hover:bg-[#F7F8FA] transition-colors">
            <input
              type="radio"
              name="eventType"
              value="team"
              checked={eventType === 'team'}
              onChange={(e) => {
                setEventType(e.target.value);
                updateData({ eventType: e.target.value });
              }}
              className="w-4 h-4 text-[#1A1A1A] focus:ring-2 focus:ring-[#1A1A1A]"
            />
            <div className="flex-1">
              <div className="font-medium text-[#1A1A1A]">Team Event</div>
              <div className="text-xs text-[#6B7280]">Participants compete in teams</div>
            </div>
          </label>

          {eventType === 'team' && (
            <div className="ml-11 grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#6B7280] mb-2">Min Team Size</label>
                <input
                  type="number"
                  min="1"
                  value={teamSize.min}
                  onChange={(e) => {
                    const newTeamSize = { ...teamSize, min: parseInt(e.target.value) };
                    setTeamSize(newTeamSize);
                    updateData({ teamSize: newTeamSize });
                  }}
                  className="w-full px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#6B7280] mb-2">Max Team Size</label>
                <input
                  type="number"
                  min="1"
                  value={teamSize.max}
                  onChange={(e) => {
                    const newTeamSize = { ...teamSize, max: parseInt(e.target.value) };
                    setTeamSize(newTeamSize);
                    updateData({ teamSize: newTeamSize });
                  }}
                  className="w-full px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
                />
              </div>
            </div>
          )}

          <label className="flex items-center gap-3 p-4 border border-[#E5E7EB] rounded-lg cursor-pointer hover:bg-[#F7F8FA] transition-colors">
            <input
              type="radio"
              name="eventType"
              value="workshop"
              checked={eventType === 'workshop'}
              onChange={(e) => {
                setEventType(e.target.value);
                updateData({ eventType: e.target.value });
              }}
              className="w-4 h-4 text-[#1A1A1A] focus:ring-2 focus:ring-[#1A1A1A]"
            />
            <div>
              <div className="font-medium text-[#1A1A1A]">Workshop/Seminar</div>
              <div className="text-xs text-[#6B7280]">Learning session or presentation</div>
            </div>
          </label>

          <label className="flex items-center gap-3 p-4 border border-[#E5E7EB] rounded-lg cursor-pointer hover:bg-[#F7F8FA] transition-colors">
            <input
              type="radio"
              name="eventType"
              value="competition"
              checked={eventType === 'competition'}
              onChange={(e) => {
                setEventType(e.target.value);
                updateData({ eventType: e.target.value });
              }}
              className="w-4 h-4 text-[#1A1A1A] focus:ring-2 focus:ring-[#1A1A1A]"
            />
            <div>
              <div className="font-medium text-[#1A1A1A]">Competition</div>
              <div className="text-xs text-[#6B7280]">Competitive event with winners</div>
            </div>
          </label>
        </div>
      </div>

      {/* Short Description */}
      <div>
        <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
          Short Description <span className="text-[#EF4444]">*</span>
        </label>
        <textarea
          value={shortDescription}
          onChange={(e) => {
            setShortDescription(e.target.value);
            updateData({ shortDescription: e.target.value });
          }}
          maxLength={200}
          rows={3}
          placeholder="A brief summary that will appear on event cards"
          className="w-full px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A] focus:border-transparent resize-none"
        />
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs text-[#6B7280]">This will appear on event cards</span>
          <span className="text-xs text-[#6B7280]">{shortDescription.length}/200</span>
        </div>
      </div>

      {/* Detailed Description */}
      <div>
        <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
          Detailed Description
        </label>
        <textarea
          value={detailedDescription}
          onChange={(e) => {
            setDetailedDescription(e.target.value);
            updateData({ detailedDescription: e.target.value });
          }}
          rows={6}
          placeholder="Full event description with all details, agenda, and what participants can expect..."
          className="w-full px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A] focus:border-transparent resize-none"
        />
        <div className="flex items-center gap-2 mt-2">
          <Info className="w-4 h-4 text-[#6B7280]" />
          <span className="text-xs text-[#6B7280]">This will be visible on the event detail page</span>
        </div>
      </div>
    </div>
  );
}
