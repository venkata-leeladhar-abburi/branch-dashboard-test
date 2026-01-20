import { useState } from 'react';
import { Plus, X } from 'lucide-react';

interface RegistrationSettingsStepProps {
  data: any;
  updateData: (data: any) => void;
}

export function RegistrationSettingsStep({ data, updateData }: RegistrationSettingsStepProps) {
  const [registrationStatus, setRegistrationStatus] = useState(data.registrationStatus || 'open');
  const [maxParticipants, setMaxParticipants] = useState(data.maxParticipants || '');
  const [isPaid, setIsPaid] = useState(data.isPaid || false);
  const [fee, setFee] = useState(data.fee || '');
  const [customFields, setCustomFields] = useState(data.customFields || []);

  const addCustomField = () => {
    setCustomFields([...customFields, { type: 'text', label: '', required: false }]);
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-[#1A1A1A] mb-2">Registration Settings</h2>
        <p className="text-sm text-[#6B7280]">Configure registration and payment options</p>
      </div>

      {/* Registration Status */}
      <div>
        <label className="block text-sm font-medium text-[#1A1A1A] mb-3">
          Registration Status <span className="text-[#EF4444]">*</span>
        </label>
        <div className="grid grid-cols-2 gap-4">
          {[
            { value: 'open', label: 'Open', description: 'Anyone can register' },
            { value: 'closed', label: 'Closed', description: 'Registration not available' },
            { value: 'coming-soon', label: 'Coming Soon', description: 'Show countdown' },
            { value: 'invitation', label: 'By Invitation', description: 'Invite-only event' },
          ].map(({ value, label, description }) => (
            <label
              key={value}
              className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                registrationStatus === value
                  ? 'border-[#1A1A1A] bg-[#F7F8FA]'
                  : 'border-[#E5E7EB] hover:border-[#D1D5DB]'
              }`}
            >
              <div className="flex items-start gap-3">
                <input
                  type="radio"
                  name="registrationStatus"
                  value={value}
                  checked={registrationStatus === value}
                  onChange={(e) => {
                    setRegistrationStatus(e.target.value);
                    updateData({ registrationStatus: e.target.value });
                  }}
                  className="mt-1 w-4 h-4 text-[#1A1A1A]"
                />
                <div>
                  <div className="font-medium text-[#1A1A1A]">{label}</div>
                  <div className="text-xs text-[#6B7280] mt-0.5">{description}</div>
                </div>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Capacity Management */}
      <div>
        <h3 className="text-sm font-medium text-[#1A1A1A] mb-4">Capacity Management</h3>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-medium text-[#6B7280] mb-2">
              Maximum Participants <span className="text-[#EF4444]">*</span>
            </label>
            <input
              type="number"
              value={maxParticipants}
              onChange={(e) => {
                setMaxParticipants(e.target.value);
                updateData({ maxParticipants: e.target.value });
              }}
              placeholder="e.g., 200"
              className="w-full px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#6B7280] mb-2">
              Minimum Participants (optional)
            </label>
            <input
              type="number"
              placeholder="e.g., 50"
              className="w-full px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
            />
          </div>
        </div>

        {/* Waitlist */}
        <div className="mt-4 p-4 bg-[#F7F8FA] border border-[#E5E7EB] rounded-lg">
          <label className="flex items-center justify-between">
            <div>
              <div className="font-medium text-[#1A1A1A]">Enable Waitlist</div>
              <div className="text-xs text-[#6B7280] mt-1">
                Allow participants to join waitlist when event is full
              </div>
            </div>
            <input type="checkbox" className="w-5 h-5 rounded border-[#E5E7EB]" />
          </label>
        </div>
      </div>

      {/* Registration Fee */}
      <div>
        <h3 className="text-sm font-medium text-[#1A1A1A] mb-4">Registration Fee</h3>
        <div className="flex gap-4 mb-4">
          <label className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer flex-1 transition-all hover:border-[#D1D5DB]">
            <input
              type="radio"
              name="isPaid"
              checked={!isPaid}
              onChange={() => {
                setIsPaid(false);
                updateData({ isPaid: false });
              }}
              className="w-4 h-4 text-[#1A1A1A]"
            />
            <div>
              <div className="font-medium text-[#1A1A1A]">Free Event</div>
              <div className="text-xs text-[#6B7280]">No registration fee</div>
            </div>
          </label>

          <label className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer flex-1 transition-all hover:border-[#D1D5DB]">
            <input
              type="radio"
              name="isPaid"
              checked={isPaid}
              onChange={() => {
                setIsPaid(true);
                updateData({ isPaid: true });
              }}
              className="w-4 h-4 text-[#1A1A1A]"
            />
            <div>
              <div className="font-medium text-[#1A1A1A]">Paid Event</div>
              <div className="text-xs text-[#6B7280]">Charge registration fee</div>
            </div>
          </label>
        </div>

        {isPaid && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-medium text-[#6B7280] mb-2">Amount</label>
                <div className="flex gap-2">
                  <select className="px-3 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]">
                    <option>$</option>
                    <option>₹</option>
                    <option>€</option>
                  </select>
                  <input
                    type="number"
                    value={fee}
                    onChange={(e) => {
                      setFee(e.target.value);
                      updateData({ fee: e.target.value });
                    }}
                    placeholder="0.00"
                    className="flex-1 px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#6B7280] mb-2">Payment Gateway</label>
                <select className="w-full px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]">
                  <option>UPI</option>
                  <option>Credit/Debit Card</option>
                  <option>Net Banking</option>
                  <option>All Methods</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="w-4 h-4 rounded border-[#E5E7EB]" />
                <span className="text-sm text-[#1A1A1A]">Enable Early Bird Discount</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="w-4 h-4 rounded border-[#E5E7EB]" />
                <span className="text-sm text-[#1A1A1A]">Enable Group Discount</span>
              </label>
            </div>
          </div>
        )}
      </div>

      {/* Custom Registration Fields */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-medium text-[#1A1A1A]">Custom Registration Fields</h3>
          <button
            onClick={addCustomField}
            className="flex items-center gap-2 px-3 py-1.5 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg text-xs font-medium text-[#1A1A1A] transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Field
          </button>
        </div>

        <div className="space-y-3 mb-4">
          <div className="p-3 bg-[#F7F8FA] border border-[#E5E7EB] rounded-lg text-xs text-[#6B7280]">
            Default fields: Full Name, Roll Number, Email, Phone Number, Branch, Year
          </div>

          {customFields.map((field: any, index: number) => (
            <div key={index} className="p-4 border border-[#E5E7EB] rounded-lg">
              <div className="flex items-start gap-3">
                <div className="flex-1 grid grid-cols-2 gap-3">
                  <select className="px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none">
                    <option>Text Input</option>
                    <option>Dropdown</option>
                    <option>Radio Buttons</option>
                    <option>Checkboxes</option>
                    <option>File Upload</option>
                    <option>Text Area</option>
                  </select>
                  <input
                    type="text"
                    placeholder="Field Label"
                    className="px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none"
                  />
                </div>
                <label className="flex items-center gap-2 pt-2">
                  <input type="checkbox" className="w-4 h-4 rounded border-[#E5E7EB]" />
                  <span className="text-xs text-[#6B7280]">Required</span>
                </label>
                <button className="p-2 hover:bg-[#F7F8FA] rounded transition-colors">
                  <X className="w-4 h-4 text-[#6B7280]" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Confirmation Settings */}
      <div>
        <h3 className="text-sm font-medium text-[#1A1A1A] mb-4">Confirmation Settings</h3>
        <div className="space-y-3">
          <label className="flex items-center justify-between p-4 border border-[#E5E7EB] rounded-lg">
            <div>
              <div className="font-medium text-[#1A1A1A]">Auto-Confirmation</div>
              <div className="text-xs text-[#6B7280] mt-1">Automatically confirm registrations</div>
            </div>
            <input type="checkbox" className="w-5 h-5 rounded border-[#E5E7EB]" defaultChecked />
          </label>

          <label className="flex items-center justify-between p-4 border border-[#E5E7EB] rounded-lg">
            <div>
              <div className="font-medium text-[#1A1A1A]">Send Confirmation Email</div>
              <div className="text-xs text-[#6B7280] mt-1">Email confirmation to participants</div>
            </div>
            <input type="checkbox" className="w-5 h-5 rounded border-[#E5E7EB]" defaultChecked />
          </label>

          <label className="flex items-center justify-between p-4 border border-[#E5E7EB] rounded-lg">
            <div>
              <div className="font-medium text-[#1A1A1A]">Send SMS Notification</div>
              <div className="text-xs text-[#6B7280] mt-1">SMS confirmation to participants</div>
            </div>
            <input type="checkbox" className="w-5 h-5 rounded border-[#E5E7EB]" />
          </label>
        </div>
      </div>
    </div>
  );
}
