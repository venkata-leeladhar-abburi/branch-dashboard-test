import { useState } from 'react';
import { MapPin, Calendar, Clock, Plus, X } from 'lucide-react';

interface EventInformationStepProps {
  data: any;
  updateData: (data: any) => void;
}

export function EventInformationStep({ data, updateData }: EventInformationStepProps) {
  const [locationType, setLocationType] = useState(data.locationType || 'physical');
  const [venue, setVenue] = useState(data.venue || '');
  const [capacity, setCapacity] = useState(data.capacity || '');
  const [startDate, setStartDate] = useState(data.startDate || '');
  const [startTime, setStartTime] = useState(data.startTime || '');
  const [endDate, setEndDate] = useState(data.endDate || '');
  const [endTime, setEndTime] = useState(data.endTime || '');
  const [coordinators, setCoordinators] = useState(data.coordinators || []);
  const [eligibility, setEligibility] = useState(data.eligibility || []);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-[#1A1A1A] mb-2">Event Information</h2>
        <p className="text-sm text-[#6B7280]">Provide details about venue, timing, and coordinators</p>
      </div>

      {/* Location Type */}
      <div>
        <label className="block text-sm font-medium text-[#1A1A1A] mb-3">
          Location Type <span className="text-[#EF4444]">*</span>
        </label>
        <div className="flex gap-4">
          {[
            { value: 'physical', label: 'Physical Location', icon: MapPin },
            { value: 'online', label: 'Online Event', icon: Calendar },
            { value: 'hybrid', label: 'Hybrid', icon: MapPin },
          ].map(({ value, label, icon: Icon }) => (
            <label
              key={value}
              className={`flex-1 flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                locationType === value
                  ? 'border-[#1A1A1A] bg-[#F7F8FA]'
                  : 'border-[#E5E7EB] hover:border-[#D1D5DB]'
              }`}
            >
              <input
                type="radio"
                name="locationType"
                value={value}
                checked={locationType === value}
                onChange={(e) => {
                  setLocationType(e.target.value);
                  updateData({ locationType: e.target.value });
                }}
                className="w-4 h-4 text-[#1A1A1A]"
              />
              <Icon className="w-5 h-5 text-[#6B7280]" />
              <span className="font-medium text-[#1A1A1A]">{label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Venue Details */}
      <div className="grid grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
            Venue Name <span className="text-[#EF4444]">*</span>
          </label>
          <input
            type="text"
            value={venue}
            onChange={(e) => {
              setVenue(e.target.value);
              updateData({ venue: e.target.value });
            }}
            placeholder="e.g., Seminar Hall A, Lab 301"
            className="w-full px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
            Venue Capacity
          </label>
          <input
            type="number"
            value={capacity}
            onChange={(e) => {
              setCapacity(e.target.value);
              updateData({ capacity: e.target.value });
            }}
            placeholder="Maximum participants"
            className="w-full px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
          />
        </div>
      </div>

      {/* Date & Time */}
      <div>
        <h3 className="text-sm font-medium text-[#1A1A1A] mb-4">
          Date & Time <span className="text-[#EF4444]">*</span>
        </h3>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-medium text-[#6B7280] mb-2">Event Start</label>
            <div className="grid grid-cols-2 gap-3">
              <input
                type="date"
                value={startDate}
                onChange={(e) => {
                  setStartDate(e.target.value);
                  updateData({ startDate: e.target.value });
                }}
                className="px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
              />
              <input
                type="time"
                value={startTime}
                onChange={(e) => {
                  setStartTime(e.target.value);
                  updateData({ startTime: e.target.value });
                }}
                className="px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#6B7280] mb-2">Event End</label>
            <div className="grid grid-cols-2 gap-3">
              <input
                type="date"
                value={endDate}
                onChange={(e) => {
                  setEndDate(e.target.value);
                  updateData({ endDate: e.target.value });
                }}
                className="px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
              />
              <input
                type="time"
                value={endTime}
                onChange={(e) => {
                  setEndTime(e.target.value);
                  updateData({ endTime: e.target.value });
                }}
                className="px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
              />
            </div>
          </div>
        </div>
        {startDate && endDate && startTime && endTime && (
          <div className="mt-2 text-xs text-[#6B7280]">
            Duration: Auto-calculated based on start and end times
          </div>
        )}
      </div>

      {/* Event Coordinators */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="block text-sm font-medium text-[#1A1A1A]">
            Event Coordinators <span className="text-[#EF4444]">*</span>
          </label>
          <button className="flex items-center gap-2 px-3 py-1.5 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg text-xs font-medium text-[#1A1A1A] transition-colors">
            <Plus className="w-4 h-4" />
            Add Coordinator
          </button>
        </div>
        
        <div className="space-y-3">
          <div className="p-4 bg-[#F7F8FA] border border-[#E5E7EB] rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-[#1A1A1A]">Dr. John Smith</div>
                <div className="text-xs text-[#6B7280]">john.smith@university.edu • +1 234-567-8900</div>
                <div className="mt-1">
                  <span className="inline-block px-2 py-0.5 bg-[#DBEAFE] text-[#1E40AF] text-xs font-medium rounded">
                    Primary Coordinator
                  </span>
                </div>
              </div>
              <button className="p-2 hover:bg-white rounded-lg transition-colors">
                <X className="w-4 h-4 text-[#6B7280]" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Eligibility Criteria */}
      <div>
        <label className="block text-sm font-medium text-[#1A1A1A] mb-3">
          Eligibility Criteria
        </label>
        <div className="grid grid-cols-2 gap-3">
          {['All Years', 'First Year', 'Second Year', 'Third Year', 'Final Year', 
            'Only Branch Students', 'Open to All Branches', 'Alumni Allowed'].map((item) => (
            <label key={item} className="flex items-center gap-2 p-3 border border-[#E5E7EB] rounded-lg cursor-pointer hover:bg-[#F7F8FA] transition-colors">
              <input
                type="checkbox"
                checked={eligibility.includes(item)}
                onChange={(e) => {
                  const newEligibility = e.target.checked
                    ? [...eligibility, item]
                    : eligibility.filter((i: string) => i !== item);
                  setEligibility(newEligibility);
                  updateData({ eligibility: newEligibility });
                }}
                className="w-4 h-4 rounded border-[#E5E7EB] text-[#1A1A1A]"
              />
              <span className="text-sm text-[#1A1A1A]">{item}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Event Rules */}
      <div>
        <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
          Event Rules <span className="text-[#EF4444]">*</span>
        </label>
        <div className="mb-3">
          <button className="text-xs text-[#3B82F6] hover:underline">
            Use Common Rules Template
          </button>
        </div>
        <textarea
          rows={6}
          placeholder="Enter event rules and guidelines..."
          className="w-full px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A] resize-none"
        />
      </div>

      {/* Prize & Recognition */}
      <div>
        <h3 className="text-sm font-medium text-[#1A1A1A] mb-4">Prize & Recognition</h3>
        <div className="space-y-4">
          {[
            { position: '1st', color: '#F59E0B' },
            { position: '2nd', color: '#9CA3AF' },
            { position: '3rd', color: '#CD7F32' }
          ].map(({ position, color }) => (
            <div key={position} className="p-4 border border-[#E5E7EB] rounded-lg">
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                  style={{ backgroundColor: color }}
                >
                  {position}
                </div>
                <div className="text-sm font-medium text-[#1A1A1A]">{position} Position</div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <input
                  type="text"
                  placeholder="Prize Title"
                  className="px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
                />
                <input
                  type="number"
                  placeholder="Prize Amount ($)"
                  className="px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
                />
                <div className="flex items-center gap-2">
                  <input type="checkbox" className="w-4 h-4 rounded border-[#E5E7EB]" />
                  <span className="text-xs text-[#6B7280]">Certificate</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
