import { MapPin, Calendar, Users, IndianRupee, Edit, Eye, Copy, MoreHorizontal } from 'lucide-react';
import { useState } from 'react';
import { ActionMenu } from '../ActionMenu';
import { Toast } from '../Toast';

interface EventGridViewProps {
  searchQuery: string;
  selectedFilter: string;
}

type ToastType = { message: string; type: 'success' | 'error' | 'info' | 'warning' } | null;

const events = [
  {
    id: 1,
    name: 'AI/ML Workshop 2025',
    category: 'Workshops',
    categoryColor: '#8B5CF6',
    poster: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=450&fit=crop',
    venue: 'Seminar Hall A',
    date: 'Nov 15, 2025',
    time: '10:00AM',
    registrations: 145,
    capacity: 200,
    fee: '4532.70/-',
    status: 'Published',
    statusColor: '#10B981',
    views: 1250,
    registrationRate: 73,
    lastUpdated: '2 hours ago',
  },
  {
    id: 2,
    name: 'Hackathon 2025: Code Sprint',
    category: 'Hackathons',
    categoryColor: '#EF4444',
    poster: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&h=450&fit=crop',
    venue: 'Computer Lab 301',
    date: 'Nov 20, 2025',
    time: '9:00AM',
    registrations: 89,
    capacity: 100,
    fee: '6799.95/-',
    status: 'Published',
    statusColor: '#10B981',
    views: 2340,
    registrationRate: 89,
    lastUpdated: '5 hours ago',
  },
  {
    id: 3,
    name: 'Tech Quiz Competition',
    category: 'Quizzes',
    categoryColor: '#F59E0B',
    poster: 'https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=800&h=450&fit=crop',
    venue: 'Main Auditorium',
    date: 'Nov 18, 2025',
    time: '2:00AM',
    registrations: 67,
    capacity: 150,
    fee: 'Free',
    status: 'Published',
    statusColor: '#10B981',
    views: 890,
    registrationRate: 45,
    lastUpdated: '1 day ago',
  },
  {
    id: 4,
    name: 'Robotics Challenge',
    category: 'Technical',
    categoryColor: '#3B82F6',
    poster: 'https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?w=800&h=450&fit=crop',
    venue: 'Robotics Lab',
    date: 'Nov 22, 2025',
    time: '11:00AM',
    registrations: 45,
    capacity: 80,
    fee: '5442.06/-',
    status: 'Scheduled',
    statusColor: '#F59E0B',
    views: 670,
    registrationRate: 56,
    lastUpdated: '3 hours ago',
  },
  {
    id: 5,
    name: 'Gaming Tournament',
    category: 'Fun Games',
    categoryColor: '#10B981',
    poster: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=450&fit=crop',
    venue: 'Gaming Arena',
    date: 'Nov 25, 2025',
    time: '3:00AM',
    registrations: 120,
    capacity: 128,
    fee: '2721.03/-',
    status: 'Published',
    statusColor: '#10B981',
    views: 1890,
    registrationRate: 94,
    lastUpdated: '6 hours ago',
  },
  {
    id: 6,
    name: 'Project Expo 2025',
    category: 'Project Expo',
    categoryColor: '#06B6D4',
    poster: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=450&fit=crop',
    venue: 'Exhibition Hall A',
    date: 'Nov 28, 2025',
    time: '10:00AM',
    registrations: 200,
    capacity: 250,
    fee: 'Free',
    status: 'Published',
    statusColor: '#10B981',
    views: 3450,
    registrationRate: 80,
    lastUpdated: '12 hours ago',
  },
];

export function EventGridView({ searchQuery, selectedFilter }: EventGridViewProps) {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [toast, setToast] = useState<ToastType>(null);

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.venue.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedFilter === 'All' || event.category === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <>
      <div className="grid grid-cols-3 gap-6">
        {filteredEvents.map((event) => (
          <div
            key={event.id}
            className="group"
          >
            {/* Outer Container with Light Gray Background */}
            <div className="bg-[#F0F1F3] rounded-[28px] p-4 p-[10px]">
              {/* Title Above Card on Gray Background */}
              <h3 className="text-[17px] font-semibold text-[#5F6368] mb-[12px] px-2 mt-[8px] mr-[0px] ml-[0px]">
                {event.name}
              </h3>

              {/* White Card */}
              <div 
                className="bg-white rounded-[24px] overflow-hidden hover:shadow-lg transition-all"
                onMouseEnter={() => setHoveredCard(event.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Image Container with Padding */}
                <div className="p-4">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] bg-[#F7F8FA]">
                    <img
                      src={event.poster}
                      alt={event.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    
                    {/* Category Badge - Bottom Right */}
                    <div
                      className="absolute bottom-3 right-3 px-4 py-2 rounded-[12px] text-[13px] font-semibold text-white shadow-lg"
                      style={{ backgroundColor: event.categoryColor }}
                    >
                      {event.category}
                    </div>
                  </div>
                </div>

                {/* Event Details */}
                <div className="px-6 pb-5">
                  {/* Quick Info Icons */}
                  <div className="space-y-3 mb-5">
                    <div className="flex items-center gap-3 text-[14px] text-[#5F6368]">
                      <MapPin className="w-[18px] h-[18px] flex-shrink-0" />
                      <span>{event.venue}</span>
                    </div>
                    <div className="flex items-center gap-3 text-[14px] text-[#5F6368]">
                      <Calendar className="w-[18px] h-[18px] flex-shrink-0" />
                      <span>{event.date} • {event.time}</span>
                    </div>
                    <div className="flex items-center gap-3 text-[14px] text-[#5F6368]">
                      <Users className="w-[18px] h-[18px] flex-shrink-0" />
                      <span>{event.registrations}/{event.capacity} registered</span>
                    </div>
                    <div className="flex items-center gap-3 text-[14px] text-[#5F6368]">
                      <IndianRupee className="w-[18px] h-[18px] flex-shrink-0" />
                      <span>{event.fee}</span>
                    </div>
                  </div>

                  {/* Status and Progress */}
                  <div className="mb-5">
                    <div className="flex items-center justify-between mb-2.5">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: event.statusColor }}
                        ></div>
                        <span className="text-[14px] font-medium text-[#5F6368]">{event.status}</span>
                      </div>
                      <span className="text-[14px] font-semibold text-[#5F6368]">
                        {event.registrationRate}%
                      </span>
                    </div>
                    <div className="h-[6px] bg-[#F3F4F6] rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${event.registrationRate}%`,
                          backgroundColor: event.categoryColor,
                        }}
                      ></div>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-[#E8EAED] mb-4"></div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => setToast({ message: `Editing ${event.name}`, type: 'info' })}
                      className="flex items-center justify-center gap-2 px-5 py-3 bg-[#F8F9FA] hover:bg-[#F0F1F3] rounded-[12px] text-[14px] font-medium text-[#1A1A1A] transition-colors"
                    >
                      <Edit className="w-[18px] h-[18px]" />
                      Edit
                    </button>
                    <button 
                      onClick={() => setToast({ message: `Viewing details for ${event.name}`, type: 'info' })}
                      className="flex items-center justify-center gap-2 px-5 py-3 bg-[#F8F9FA] hover:bg-[#F0F1F3] rounded-[12px] text-[14px] font-medium text-[#1A1A1A] transition-colors"
                    >
                      <Eye className="w-[18px] h-[18px]" />
                      View
                    </button>
                    <button 
                      onClick={() => setToast({ message: 'Event duplicated successfully', type: 'success' })}
                      className="p-3 bg-[#F8F9FA] hover:bg-[#F0F1F3] rounded-[12px] transition-colors"
                    >
                      <Copy className="w-[18px] h-[18px] text-[#5F6368]" />
                    </button>
                    <ActionMenu
                      actions={[
                        {
                          label: 'View Details',
                          icon: 'view',
                          onClick: () => setToast({ message: `Opening ${event.name} details`, type: 'info' })
                        },
                        {
                          label: 'Edit Event',
                          icon: 'edit',
                          onClick: () => setToast({ message: `Editing ${event.name}`, type: 'info' })
                        },
                        {
                          label: 'Duplicate Event',
                          icon: 'copy',
                          onClick: () => setToast({ message: 'Event duplicated successfully', type: 'success' })
                        },
                        {
                          label: 'Share Event',
                          icon: 'share',
                          onClick: () => setToast({ message: 'Share link copied to clipboard', type: 'success' })
                        },
                        { divider: true } as any,
                        {
                          label: 'View Registrations',
                          icon: 'users',
                          onClick: () => setToast({ message: 'Opening registrations', type: 'info' })
                        },
                        {
                          label: 'Download Report',
                          icon: 'download',
                          onClick: () => setToast({ message: 'Downloading event report...', type: 'info' })
                        },
                        { divider: true } as any,
                        {
                          label: 'Archive Event',
                          icon: 'archive',
                          onClick: () => setToast({ message: 'Event archived', type: 'warning' })
                        },
                        {
                          label: 'Delete Event',
                          icon: 'delete',
                          onClick: () => setToast({ message: 'Event deleted', type: 'error' }),
                          danger: true
                        },
                      ]}
                      size="sm"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </>
  );
}