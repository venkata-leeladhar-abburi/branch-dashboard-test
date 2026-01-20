import { Edit, Eye, Copy, MoreHorizontal } from 'lucide-react';
import { ActionMenu } from '../ActionMenu';
import { Toast } from '../Toast';
import { useToast } from '../../hooks/useToast';

interface EventListViewProps {
  searchQuery: string;
  selectedFilter: string;
}

const events = [
  {
    id: 1,
    name: 'AI/ML Workshop 2025',
    category: 'Workshops',
    categoryColor: '#8B5CF6',
    thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=100&h=60&fit=crop',
    dateTime: 'Nov 15, 2025 • 10:00 AM',
    venue: 'Seminar Hall A',
    registrations: 145,
    capacity: 200,
    status: 'Published',
    statusColor: '#10B981',
    lastModified: '2 hours ago',
  },
  {
    id: 2,
    name: 'Hackathon 2025: Code Sprint',
    category: 'Hackathons',
    categoryColor: '#EF4444',
    thumbnail: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=100&h=60&fit=crop',
    dateTime: 'Nov 20, 2025 • 9:00 AM',
    venue: 'Computer Lab 301',
    registrations: 89,
    capacity: 100,
    status: 'Published',
    statusColor: '#10B981',
    lastModified: '5 hours ago',
  },
  {
    id: 3,
    name: 'Tech Quiz Competition',
    category: 'Quizzes',
    categoryColor: '#F59E0B',
    thumbnail: 'https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=100&h=60&fit=crop',
    dateTime: 'Nov 18, 2025 • 2:00 PM',
    venue: 'Main Auditorium',
    registrations: 67,
    capacity: 150,
    status: 'Published',
    statusColor: '#10B981',
    lastModified: '1 day ago',
  },
  {
    id: 4,
    name: 'Robotics Challenge',
    category: 'Technical',
    categoryColor: '#3B82F6',
    thumbnail: 'https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?w=100&h=60&fit=crop',
    dateTime: 'Nov 22, 2025 • 11:00 AM',
    venue: 'Robotics Lab',
    registrations: 45,
    capacity: 80,
    status: 'Scheduled',
    statusColor: '#F59E0B',
    lastModified: '3 hours ago',
  },
  {
    id: 5,
    name: 'Gaming Tournament',
    category: 'Fun Games',
    categoryColor: '#10B981',
    thumbnail: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=100&h=60&fit=crop',
    dateTime: 'Nov 25, 2025 • 3:00 PM',
    venue: 'Gaming Arena',
    registrations: 120,
    capacity: 128,
    status: 'Published',
    statusColor: '#10B981',
    lastModified: '6 hours ago',
  },
];

export function EventListView({ searchQuery, selectedFilter }: EventListViewProps) {
  const { toast, showToast, hideToast } = useToast();
  
  const filteredEvents = events.filter(event => {
    const matchesSearch = event.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.venue.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedFilter === 'All' || event.category === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="bg-white rounded-xl border border-[#E5E7EB] overflow-hidden">
      <table className="w-full">
        <thead>
          <tr className="border-b border-[#E5E7EB] bg-[#F7F8FA]">
            <th className="text-left py-3 px-6">
              <input type="checkbox" className="w-4 h-4 rounded border-[#E5E7EB]" />
            </th>
            <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
              EVENT NAME ↓
            </th>
            <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
              CATEGORY
            </th>
            <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
              DATE & TIME
            </th>
            <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
              VENUE
            </th>
            <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
              REGISTRATIONS
            </th>
            <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
              STATUS
            </th>
            <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
              LAST MODIFIED
            </th>
            <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
              ACTIONS
            </th>
          </tr>
        </thead>
        <tbody>
          {filteredEvents.map((event) => (
            <tr
              key={event.id}
              className="border-b border-[#E5E7EB] hover:bg-[#F7F8FA] transition-colors"
            >
              <td className="py-4 px-6">
                <input type="checkbox" className="w-4 h-4 rounded border-[#E5E7EB]" />
              </td>
              <td className="py-4 px-6">
                <div className="flex items-center gap-3">
                  <img
                    src={event.thumbnail}
                    alt={event.name}
                    className="w-16 h-10 object-cover rounded"
                  />
                  <span className="text-sm font-medium text-[#1A1A1A]">{event.name}</span>
                </div>
              </td>
              <td className="py-4 px-6">
                <span
                  className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold text-white"
                  style={{ backgroundColor: event.categoryColor }}
                >
                  {event.category}
                </span>
              </td>
              <td className="py-4 px-6 text-sm text-[#6B7280]">{event.dateTime}</td>
              <td className="py-4 px-6 text-sm text-[#6B7280]">{event.venue}</td>
              <td className="py-4 px-6">
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#1A1A1A] font-semibold">
                      {event.registrations}/{event.capacity}
                    </span>
                    <span className="text-[#6B7280]">
                      {Math.round((event.registrations / event.capacity) * 100)}%
                    </span>
                  </div>
                  <div className="h-1.5 bg-[#F3F4F6] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${(event.registrations / event.capacity) * 100}%`,
                        backgroundColor: event.categoryColor,
                      }}
                    ></div>
                  </div>
                </div>
              </td>
              <td className="py-4 px-6">
                <div className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: event.statusColor }}
                  ></div>
                  <span className="text-xs font-medium text-[#6B7280]">{event.status}</span>
                </div>
              </td>
              <td className="py-4 px-6 text-sm text-[#6B7280]">{event.lastModified}</td>
              <td className="py-4 px-6">
                <div className="flex items-center gap-1">
                  <button 
                    onClick={() => showToast(`Editing ${event.name}`, 'info')}
                    className="p-1.5 hover:bg-[#E5E7EB] rounded transition-colors" 
                    title="Edit"
                  >
                    <Edit className="w-4 h-4 text-[#6B7280]" />
                  </button>
                  <button 
                    onClick={() => showToast(`Viewing ${event.name}`, 'info')}
                    className="p-1.5 hover:bg-[#E5E7EB] rounded transition-colors" 
                    title="View"
                  >
                    <Eye className="w-4 h-4 text-[#6B7280]" />
                  </button>
                  <button 
                    onClick={() => showToast('Event duplicated successfully', 'success')}
                    className="p-1.5 hover:bg-[#E5E7EB] rounded transition-colors" 
                    title="Duplicate"
                  >
                    <Copy className="w-4 h-4 text-[#6B7280]" />
                  </button>
                  <ActionMenu
                    actions={[
                      {
                        label: 'View Details',
                        icon: 'view',
                        onClick: () => showToast(`Opening ${event.name} details`, 'info')
                      },
                      {
                        label: 'Edit Event',
                        icon: 'edit',
                        onClick: () => showToast(`Editing ${event.name}`, 'info')
                      },
                      {
                        label: 'Duplicate Event',
                        icon: 'copy',
                        onClick: () => showToast('Event duplicated successfully', 'success')
                      },
                      { divider: true } as any,
                      {
                        label: 'View Registrations',
                        icon: 'users',
                        onClick: () => showToast('Opening registrations', 'info')
                      },
                      {
                        label: 'Download Report',
                        icon: 'download',
                        onClick: () => showToast('Downloading event report...', 'info')
                      },
                      { divider: true } as any,
                      {
                        label: 'Archive Event',
                        icon: 'archive',
                        onClick: () => showToast('Event archived', 'warning')
                      },
                      {
                        label: 'Delete Event',
                        icon: 'delete',
                        onClick: () => showToast('Event deleted', 'error'),
                        danger: true
                      },
                    ]}
                    size="sm"
                  />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {toast && <Toast {...toast} onClose={hideToast} />}
    </div>
  );
}