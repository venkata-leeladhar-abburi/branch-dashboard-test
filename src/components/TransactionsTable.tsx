import { Search, Plus, MoreHorizontal, Download, Mail } from 'lucide-react';

const registrations = [
  {
    id: '#REG001',
    studentName: 'Ryan Korsgaard',
    eventName: 'AI/ML Workshop',
    status: 'Success',
    registrationDate: '2025-11-05',
    contact: '+1 234-567-8901',
    paymentAmount: '$50',
  },
  {
    id: '#REG002',
    studentName: 'Madelyn Lubin',
    eventName: 'Hackathon 2025',
    status: 'Success',
    registrationDate: '2025-11-04',
    contact: '+1 234-567-8902',
    paymentAmount: '$75',
  },
  {
    id: '#REG003',
    studentName: 'Abram Bergson',
    eventName: 'Code Sprint',
    status: 'Pending',
    registrationDate: '2025-11-03',
    contact: '+1 234-567-8903',
    paymentAmount: '$40',
  },
  {
    id: '#REG004',
    studentName: 'Philip Mango',
    eventName: 'Tech Quiz Competition',
    status: 'Refunded',
    registrationDate: '2025-11-02',
    contact: '+1 234-567-8904',
    paymentAmount: '$30',
  },
  {
    id: '#REG005',
    studentName: 'Sarah Johnson',
    eventName: 'Robotics Challenge',
    status: 'Cancelled',
    registrationDate: '2025-11-01',
    contact: '+1 234-567-8905',
    paymentAmount: '$60',
  },
];

export function TransactionsTable() {
  return (
    <div className="bg-white rounded-xl border border-[#E5E7EB]">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-[#E5E7EB]">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-semibold text-[#6B7280] tracking-wide">RECENT REGISTRATIONS</h3>
          <div className="w-5 h-5 rounded-full bg-[#F7F8FA] flex items-center justify-center">
            <span className="text-[10px] text-[#6B7280]">ⓘ</span>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
            <input
              type="text"
              placeholder="Search registrations..."
              className="pl-10 pr-4 py-2 bg-[#F7F8FA] border border-[#E5E7EB] rounded-lg text-sm w-[240px] focus:outline-none focus:ring-2 focus:ring-[#1A1A1A] focus:border-transparent"
            />
          </div>
          
          <button className="flex items-center gap-2 px-4 py-2 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] text-[#1A1A1A] rounded-lg text-sm font-medium transition-colors">
            <Download className="w-4 h-4" />
            Export
          </button>

          <button className="flex items-center gap-2 px-4 py-2 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] text-[#1A1A1A] rounded-lg text-sm font-medium transition-colors">
            <Mail className="w-4 h-4" />
            Send Notification
          </button>
          
          <button className="flex items-center gap-2 px-4 py-2 bg-[#1A1A1A] text-white rounded-lg text-sm font-medium hover:bg-[#2D2D2D] transition-colors">
            <Plus className="w-4 h-4" />
            Add Registration
          </button>
          
          <button className="p-2 hover:bg-[#F7F8FA] rounded-lg transition-colors">
            <MoreHorizontal className="w-5 h-5 text-[#6B7280]" />
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#E5E7EB]">
              <th className="text-left py-3 px-6">
                <input type="checkbox" className="w-4 h-4 rounded border-[#E5E7EB]" />
              </th>
              <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
                ID ↓
              </th>
              <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
                STUDENT NAME ↓
              </th>
              <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
                EVENT NAME ↓
              </th>
              <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
                STATUS ↓
              </th>
              <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
                REGISTRATION DATE ↓
              </th>
              <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
                CONTACT
              </th>
              <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
                PAYMENT AMOUNT ↓
              </th>
              <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
                ACTIONS
              </th>
            </tr>
          </thead>
          <tbody>
            {registrations.map((registration, index) => (
              <tr
                key={registration.id}
                className="border-b border-[#E5E7EB] hover:bg-[#F7F8FA] transition-colors"
              >
                <td className="py-4 px-6">
                  <input type="checkbox" className="w-4 h-4 rounded border-[#E5E7EB]" />
                </td>
                <td className="py-4 px-6 text-sm text-[#6B7280]">{registration.id}</td>
                <td className="py-4 px-6 text-sm font-medium text-[#1A1A1A]">{registration.studentName}</td>
                <td className="py-4 px-6 text-sm text-[#6B7280]">{registration.eventName}</td>
                <td className="py-4 px-6">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                      registration.status === 'Success'
                        ? 'bg-[#D1FAE5] text-[#065F46]'
                        : registration.status === 'Pending'
                        ? 'bg-[#FEF3C7] text-[#92400E]'
                        : registration.status === 'Refunded'
                        ? 'bg-[#DBEAFE] text-[#1E40AF]'
                        : 'bg-[#FEE2E2] text-[#991B1B]'
                    }`}
                  >
                    <div
                      className={`w-1.5 h-1.5 rounded-full ${
                        registration.status === 'Success'
                          ? 'bg-[#10B981]'
                          : registration.status === 'Pending'
                          ? 'bg-[#F59E0B]'
                          : registration.status === 'Refunded'
                          ? 'bg-[#3B82F6]'
                          : 'bg-[#EF4444]'
                      }`}
                    ></div>
                    {registration.status === 'Success' && '✓ Success'}
                    {registration.status === 'Pending' && '⏱ Pending'}
                    {registration.status === 'Refunded' && '↩ Refunded'}
                    {registration.status === 'Cancelled' && '✕ Cancelled'}
                  </span>
                </td>
                <td className="py-4 px-6 text-sm text-[#1A1A1A]">
                  {new Date(registration.registrationDate).toLocaleDateString('en-US', { 
                    month: 'short', 
                    day: 'numeric', 
                    year: 'numeric' 
                  })}
                </td>
                <td className="py-4 px-6 text-sm text-[#6B7280]">{registration.contact}</td>
                <td className="py-4 px-6 text-sm font-semibold text-[#1A1A1A]">{registration.paymentAmount}</td>
                <td className="py-4 px-6">
                  <button className="p-1 hover:bg-[#E5E7EB] rounded transition-colors">
                    <MoreHorizontal className="w-5 h-5 text-[#6B7280]" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between px-6 py-4 border-t border-[#E5E7EB]">
        <div className="text-sm text-[#6B7280]">
          Showing 1-5 of 147 registrations
        </div>
        <div className="flex items-center gap-2">
          <select className="px-3 py-1.5 bg-[#F7F8FA] border border-[#E5E7EB] rounded-lg text-sm text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]">
            <option>10 per page</option>
            <option>25 per page</option>
            <option>50 per page</option>
          </select>
          <div className="flex gap-1">
            <button className="px-3 py-1.5 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] transition-colors">
              Previous
            </button>
            <button className="px-3 py-1.5 bg-[#1A1A1A] text-white rounded-lg text-sm font-medium">
              1
            </button>
            <button className="px-3 py-1.5 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] transition-colors">
              2
            </button>
            <button className="px-3 py-1.5 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] transition-colors">
              3
            </button>
            <button className="px-3 py-1.5 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] transition-colors">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}