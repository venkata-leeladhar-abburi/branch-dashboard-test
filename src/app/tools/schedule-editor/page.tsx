'use client';

import { useState } from 'react';
import { Plus, Save, Trash2, Copy, Clock, MapPin, Users, Calendar, AlertCircle } from 'lucide-react';

const initialSchedule = [
    {
        id: 1,
        eventName: 'AI/ML Workshop',
        date: '2025-11-15',
        startTime: '10:00',
        endTime: '13:00',
        venue: 'Computer Lab 1',
        capacity: 200,
        coordinator: 'Dr. Smith',
        status: 'confirmed',
    },
    {
        id: 2,
        eventName: 'Hackathon 2025',
        date: '2025-11-20',
        startTime: '09:00',
        endTime: '09:00',
        venue: 'Main Auditorium',
        capacity: 100,
        coordinator: 'Prof. Johnson',
        status: 'confirmed',
    },
    {
        id: 3,
        eventName: 'Tech Quiz Competition',
        date: '2025-11-08',
        startTime: '14:00',
        endTime: '16:00',
        venue: 'Seminar Hall',
        capacity: 150,
        coordinator: 'Dr. Williams',
        status: 'tentative',
    },
];

export default function QuickScheduleEditorPage() {
    const [scheduleItems, setScheduleItems] = useState(initialSchedule);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [showAddForm, setShowAddForm] = useState(false);
    const [hasChanges, setHasChanges] = useState(false);

    const [newItem, setNewItem] = useState({
        eventName: '',
        date: '',
        startTime: '',
        endTime: '',
        venue: '',
        capacity: '',
        coordinator: '',
        status: 'tentative',
    });

    const handleAddItem = () => {
        const item = {
            id: Math.max(...scheduleItems.map(s => s.id), 0) + 1,
            ...newItem,
            capacity: parseInt(newItem.capacity) || 0,
        };
        setScheduleItems([...scheduleItems, item]);
        setShowAddForm(false);
        setNewItem({
            eventName: '',
            date: '',
            startTime: '',
            endTime: '',
            venue: '',
            capacity: '',
            coordinator: '',
            status: 'tentative',
        });
        setHasChanges(true);
    };

    const handleDeleteItem = (id: number) => {
        setScheduleItems(scheduleItems.filter(item => item.id !== id));
        setHasChanges(true);
    };

    const handleDuplicateItem = (id: number) => {
        const itemToDuplicate = scheduleItems.find(item => item.id === id);
        if (itemToDuplicate) {
            const newItem = {
                ...itemToDuplicate,
                id: Math.max(...scheduleItems.map(s => s.id), 0) + 1,
                eventName: `${itemToDuplicate.eventName} (Copy)`,
            };
            setScheduleItems([...scheduleItems, newItem]);
            setHasChanges(true);
        }
    };

    const handleSave = () => {
        console.log('Saving schedule:', scheduleItems);
        setHasChanges(false);
        // Show success message
    };

    const sortedSchedule = [...scheduleItems].sort((a, b) => {
        const dateA = new Date(a.date + 'T' + a.startTime);
        const dateB = new Date(b.date + 'T' + b.startTime);
        return dateA.getTime() - dateB.getTime();
    });

    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-3">
                    <span>Dashboard</span>
                    <span>›</span>
                    <span>Schedule & Roadmap</span>
                    <span>›</span>
                    <span className="text-[#1A1A1A] font-medium">Quick Schedule Editor</span>
                </div>

                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-[28px] font-semibold text-[#1A1A1A] mb-2">Quick Schedule Editor</h1>
                        <p className="text-sm text-[#6B7280]">Quickly add, edit, and manage event schedules</p>
                    </div>

                    <div className="flex items-center gap-3">
                        {hasChanges && (
                            <div className="flex items-center gap-2 px-4 py-2 bg-[#FEF3C7] border border-[#FDE68A] rounded-lg">
                                <AlertCircle className="w-4 h-4 text-[#F59E0B]" />
                                <span className="text-sm font-medium text-[#92400E]">Unsaved changes</span>
                            </div>
                        )}
                        <button
                            onClick={handleSave}
                            disabled={!hasChanges}
                            className="flex items-center gap-2 px-5 py-3 bg-[#10B981] text-white rounded-lg text-sm font-medium hover:bg-[#059669] transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <Save className="w-5 h-5" />
                            Save Changes
                        </button>
                        <button
                            onClick={() => setShowAddForm(true)}
                            className="flex items-center gap-2 px-5 py-3 bg-[#1A1A1A] text-white rounded-lg text-sm font-medium hover:bg-[#2D2D2D] transition-colors"
                        >
                            <Plus className="w-5 h-5" />
                            Add Event
                        </button>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-4 gap-4 mb-6">
                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="text-sm text-[#6B7280] mb-1">Total Events</div>
                        <div className="text-2xl font-semibold text-[#1A1A1A]">{scheduleItems.length}</div>
                    </div>
                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="text-sm text-[#6B7280] mb-1">Confirmed</div>
                        <div className="text-2xl font-semibold text-[#10B981]">
                            {scheduleItems.filter(s => s.status === 'confirmed').length}
                        </div>
                    </div>
                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="text-sm text-[#6B7280] mb-1">Tentative</div>
                        <div className="text-2xl font-semibold text-[#F59E0B]">
                            {scheduleItems.filter(s => s.status === 'tentative').length}
                        </div>
                    </div>
                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="text-sm text-[#6B7280] mb-1">Total Capacity</div>
                        <div className="text-2xl font-semibold text-[#1A1A1A]">
                            {scheduleItems.reduce((sum, s) => sum + s.capacity, 0)}
                        </div>
                    </div>
                </div>
            </div>

            {/* Add Event Form */}
            {showAddForm && (
                <div className="mb-6 bg-white rounded-xl border-2 border-[#10B981] p-6">
                    <h3 className="text-lg font-semibold text-[#1A1A1A] mb-4">Add New Event</h3>
                    <div className="grid grid-cols-4 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                Event Name <span className="text-[#EF4444]">*</span>
                            </label>
                            <input
                                type="text"
                                value={newItem.eventName}
                                onChange={(e) => setNewItem({ ...newItem, eventName: e.target.value })}
                                placeholder="Enter event name"
                                className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                Date <span className="text-[#EF4444]">*</span>
                            </label>
                            <input
                                type="date"
                                value={newItem.date}
                                onChange={(e) => setNewItem({ ...newItem, date: e.target.value })}
                                className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                Start Time <span className="text-[#EF4444]">*</span>
                            </label>
                            <input
                                type="time"
                                value={newItem.startTime}
                                onChange={(e) => setNewItem({ ...newItem, startTime: e.target.value })}
                                className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                End Time <span className="text-[#EF4444]">*</span>
                            </label>
                            <input
                                type="time"
                                value={newItem.endTime}
                                onChange={(e) => setNewItem({ ...newItem, endTime: e.target.value })}
                                className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                Venue <span className="text-[#EF4444]">*</span>
                            </label>
                            <input
                                type="text"
                                value={newItem.venue}
                                onChange={(e) => setNewItem({ ...newItem, venue: e.target.value })}
                                placeholder="Enter venue"
                                className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                Capacity <span className="text-[#EF4444]">*</span>
                            </label>
                            <input
                                type="number"
                                value={newItem.capacity}
                                onChange={(e) => setNewItem({ ...newItem, capacity: e.target.value })}
                                placeholder="Max participants"
                                className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                Coordinator <span className="text-[#EF4444]">*</span>
                            </label>
                            <input
                                type="text"
                                value={newItem.coordinator}
                                onChange={(e) => setNewItem({ ...newItem, coordinator: e.target.value })}
                                placeholder="Coordinator name"
                                className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                Status
                            </label>
                            <select
                                value={newItem.status}
                                onChange={(e) => setNewItem({ ...newItem, status: e.target.value })}
                                className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                            >
                                <option value="tentative">Tentative</option>
                                <option value="confirmed">Confirmed</option>
                            </select>
                        </div>
                    </div>

                    <div className="flex gap-3 mt-4">
                        <button
                            onClick={() => setShowAddForm(false)}
                            className="px-4 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] hover:bg-[#F7F8FA] transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleAddItem}
                            disabled={!newItem.eventName || !newItem.date || !newItem.startTime || !newItem.endTime}
                            className="px-4 py-2 bg-[#10B981] text-white rounded-lg text-sm font-medium hover:bg-[#059669] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Add Event
                        </button>
                    </div>
                </div>
            )}

            {/* Schedule Table */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-[#E5E7EB] bg-[#F7F8FA]">
                                <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
                                    EVENT NAME ↓
                                </th>
                                <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
                                    DATE & TIME
                                </th>
                                <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
                                    VENUE
                                </th>
                                <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
                                    CAPACITY
                                </th>
                                <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
                                    COORDINATOR
                                </th>
                                <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
                                    STATUS
                                </th>
                                <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
                                    ACTIONS
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {sortedSchedule.map((item) => (
                                <tr
                                    key={item.id}
                                    className="border-b border-[#E5E7EB] hover:bg-[#F7F8FA] transition-colors"
                                >
                                    <td className="py-4 px-6">
                                        <div className="font-medium text-[#1A1A1A]">{item.eventName}</div>
                                    </td>
                                    <td className="py-4 px-6">
                                        <div className="flex items-start gap-2 text-sm">
                                            <div>
                                                <div className="flex items-center gap-2 text-[#1A1A1A] mb-1">
                                                    <Calendar className="w-4 h-4 text-[#6B7280]" />
                                                    <span>
                                                        {new Date(item.date).toLocaleDateString('en-US', {
                                                            month: 'short',
                                                            day: 'numeric',
                                                            year: 'numeric',
                                                        })}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-2 text-[#6B7280]">
                                                    <Clock className="w-4 h-4" />
                                                    <span>
                                                        {item.startTime} - {item.endTime}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-4 px-6">
                                        <div className="flex items-center gap-2 text-sm text-[#6B7280]">
                                            <MapPin className="w-4 h-4" />
                                            <span>{item.venue}</span>
                                        </div>
                                    </td>
                                    <td className="py-4 px-6">
                                        <div className="flex items-center gap-2 text-sm text-[#6B7280]">
                                            <Users className="w-4 h-4" />
                                            <span>{item.capacity}</span>
                                        </div>
                                    </td>
                                    <td className="py-4 px-6 text-sm text-[#6B7280]">{item.coordinator}</td>
                                    <td className="py-4 px-6">
                                        {item.status === 'confirmed' ? (
                                            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#D1FAE5] text-[#065F46] rounded-full text-xs font-semibold">
                                                ✓ Confirmed
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#FEF3C7] text-[#92400E] rounded-full text-xs font-semibold">
                                                ⏱ Tentative
                                            </span>
                                        )}
                                    </td>
                                    <td className="py-4 px-6">
                                        <div className="flex items-center gap-1">
                                            <button
                                                onClick={() => handleDuplicateItem(item.id)}
                                                className="p-1.5 hover:bg-[#E5E7EB] rounded transition-colors"
                                                title="Duplicate"
                                            >
                                                <Copy className="w-4 h-4 text-[#6B7280]" />
                                            </button>
                                            <button
                                                onClick={() => handleDeleteItem(item.id)}
                                                className="p-1.5 hover:bg-[#FEE2E2] rounded transition-colors"
                                                title="Delete"
                                            >
                                                <Trash2 className="w-4 h-4 text-[#EF4444]" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Quick Tips */}
            <div className="mt-6 bg-[#EFF6FF] border border-[#BFDBFE] rounded-xl p-6">
                <h4 className="text-sm font-semibold text-[#1E40AF] mb-3">Quick Tips</h4>
                <ul className="space-y-2 text-sm text-[#1E40AF]">
                    <li className="flex items-start gap-2">
                        <span className="text-[#3B82F6]">•</span>
                        <span>Use the duplicate button to quickly create similar events</span>
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="text-[#3B82F6]">•</span>
                        <span>Events are automatically sorted by date and time</span>
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="text-[#3B82F6]">•</span>
                        <span>Remember to save your changes before leaving the page</span>
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="text-[#3B82F6]">•</span>
                        <span>Confirmed events will be visible on the public calendar</span>
                    </li>
                </ul>
            </div>
        </div>
    );
}
