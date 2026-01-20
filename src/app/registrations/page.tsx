'use client';

import { useState } from 'react';
import { Search, Download, Mail, Plus, Filter, MoreHorizontal, Eye, Edit, X as XIcon, CheckCircle, UserCheck, Clock, ListChecks } from 'lucide-react';
import { ActionMenu } from '@/components/ActionMenu';
import { Toast } from '@/components/Toast';
import { ConfirmDialog } from '@/components/ConfirmDialog';
import { Modal } from '@/components/Modal';
import { useToast } from '@/hooks/useToast';

const registrations = [
    {
        id: 'REG001',
        studentName: 'Ryan Korsgaard',
        rollNumber: 'CS2021001',
        branch: 'CSE',
        year: 'III',
        eventName: 'AI/ML Workshop',
        eventCategory: 'Workshops',
        categoryColor: '#8B5CF6',
        registrationDate: '2025-11-05T10:30:00',
        status: 'confirmed',
        email: 'ryan.k@university.edu',
        phone: '+1 234-567-8901',
        paymentAmount: '$50',
        paymentStatus: 'paid',
        attendance: 'present',
    },
    {
        id: 'REG002',
        studentName: 'Madelyn Lubin',
        rollNumber: 'CS2021045',
        branch: 'CSE',
        year: 'III',
        eventName: 'Hackathon 2025',
        eventCategory: 'Hackathons',
        categoryColor: '#EF4444',
        registrationDate: '2025-11-04T14:20:00',
        status: 'confirmed',
        email: 'madelyn.l@university.edu',
        phone: '+1 234-567-8902',
        paymentAmount: '$75',
        paymentStatus: 'paid',
        attendance: 'present',
    },
    {
        id: 'REG003',
        studentName: 'Abram Bergson',
        rollNumber: 'CS2022078',
        branch: 'CSE',
        year: 'II',
        eventName: 'Tech Quiz',
        eventCategory: 'Quizzes',
        categoryColor: '#F59E0B',
        registrationDate: '2025-11-03T09:15:00',
        status: 'pending',
        email: 'abram.b@university.edu',
        phone: '+1 234-567-8903',
        paymentAmount: 'Free',
        paymentStatus: 'n/a',
        attendance: 'pending',
    },
    {
        id: 'REG004',
        studentName: 'Philip Mango',
        rollNumber: 'CS2021089',
        branch: 'CSE',
        year: 'III',
        eventName: 'Robotics Challenge',
        eventCategory: 'Technical',
        categoryColor: '#3B82F6',
        registrationDate: '2025-11-02T16:45:00',
        status: 'waitlisted',
        email: 'philip.m@university.edu',
        phone: '+1 234-567-8904',
        paymentAmount: '$60',
        paymentStatus: 'paid',
        attendance: 'pending',
    },
    {
        id: 'REG005',
        studentName: 'Sarah Johnson',
        rollNumber: 'CS2023012',
        branch: 'CSE',
        year: 'I',
        eventName: 'Gaming Tournament',
        eventCategory: 'Fun Games',
        categoryColor: '#10B981',
        registrationDate: '2025-11-01T11:20:00',
        status: 'confirmed',
        email: 'sarah.j@university.edu',
        phone: '+1 234-567-8905',
        paymentAmount: '$30',
        paymentStatus: 'paid',
        attendance: 'absent',
    },
    {
        id: 'REG006',
        studentName: 'Michael Chen',
        rollNumber: 'CS2022034',
        branch: 'CSE',
        year: 'II',
        eventName: 'Project Expo',
        eventCategory: 'Project Expo',
        categoryColor: '#06B6D4',
        registrationDate: '2025-10-31T13:30:00',
        status: 'cancelled',
        email: 'michael.c@university.edu',
        phone: '+1 234-567-8906',
        paymentAmount: 'Free',
        paymentStatus: 'refunded',
        attendance: 'n/a',
    },
];

export default function AllRegistrationsPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [selectedRegistrations, setSelectedRegistrations] = useState<string[]>([]);
    // const [showFilters, setShowFilters] = useState(false); // Unused in original but state existed
    const [viewingRegistration, setViewingRegistration] = useState<typeof registrations[0] | null>(null);
    const [confirmDialog, setConfirmDialog] = useState<{
        isOpen: boolean;
        title: string;
        message: string;
        type: 'danger' | 'success' | 'info' | 'warning';
        onConfirm: () => void;
    } | null>(null);

    const { toast, showToast, hideToast } = useToast();

    const statusOptions = ['All', 'Confirmed', 'Pending', 'Waitlisted', 'Cancelled'];

    const filteredRegistrations = registrations.filter(reg => {
        const matchesSearch = reg.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            reg.rollNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
            reg.eventName.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === 'All' || reg.status === statusFilter.toLowerCase();
        return matchesSearch && matchesStatus;
    });

    const toggleSelectAll = () => {
        if (selectedRegistrations.length === filteredRegistrations.length) {
            setSelectedRegistrations([]);
        } else {
            setSelectedRegistrations(filteredRegistrations.map(r => r.id));
        }
    };

    const toggleSelect = (id: string) => {
        setSelectedRegistrations(prev =>
            prev.includes(id) ? prev.filter(r => r !== id) : [...prev, id]
        );
    };

    const handleExport = () => {
        if (selectedRegistrations.length > 0) {
            showToast(`Exporting ${selectedRegistrations.length} registration(s) to CSV...`, 'success');
        } else {
            showToast('Exporting all registrations to CSV...', 'info');
        }
    };

    const handleSendNotification = () => {
        if (selectedRegistrations.length === 0) {
            showToast('Please select at least one registration', 'warning');
            return;
        }
        showToast(`Sending notification to ${selectedRegistrations.length} participant(s)...`, 'success');
    };

    const handleApprove = (id: string, name: string) => {
        setConfirmDialog({
            isOpen: true,
            title: 'Confirm Registration',
            message: `Are you sure you want to approve ${name}'s registration?`,
            type: 'success',
            onConfirm: () => {
                showToast(`${name}'s registration has been confirmed`, 'success');
                setConfirmDialog(null);
            }
        });
    };

    const handleReject = (id: string, name: string) => {
        setConfirmDialog({
            isOpen: true,
            title: 'Reject Registration',
            message: `Are you sure you want to reject ${name}'s registration? This action cannot be undone.`,
            type: 'danger',
            onConfirm: () => {
                showToast(`${name}'s registration has been rejected`, 'error');
                setConfirmDialog(null);
            }
        });
    };

    const handleDelete = (id: string, name: string) => {
        setConfirmDialog({
            isOpen: true,
            title: 'Delete Registration',
            message: `Are you sure you want to permanently delete ${name}'s registration? This action cannot be undone.`,
            type: 'danger',
            onConfirm: () => {
                showToast(`${name}'s registration has been deleted`, 'error');
                setConfirmDialog(null);
            }
        });
    };

    const getStatusBadge = (status: string) => {
        const styles = {
            confirmed: 'bg-[#D1FAE5] text-[#065F46]',
            pending: 'bg-[#FEF3C7] text-[#92400E]',
            waitlisted: 'bg-[#DBEAFE] text-[#1E40AF]',
            cancelled: 'bg-[#FEE2E2] text-[#991B1B]',
        };
        const icons = {
            confirmed: '✓',
            pending: '⏱',
            waitlisted: '📋',
            cancelled: '✕',
        };
        return (
            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${styles[status as keyof typeof styles]}`}>
                <span>{icons[status as keyof typeof icons]}</span>
                <span className="capitalize">{status}</span>
            </span>
        );
    };

    const confirmedCount = registrations.filter(r => r.status === 'confirmed').length;
    const pendingCount = registrations.filter(r => r.status === 'pending').length;
    const waitlistedCount = registrations.filter(r => r.status === 'waitlisted').length;

    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-3">
                    <span>Dashboard</span>
                    <span>›</span>
                    <span>Registrations</span>
                    <span>›</span>
                    <span className="text-[#1A1A1A] font-medium">All Registrations</span>
                </div>

                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-[28px] font-semibold text-[#1A1A1A] mb-2">All Registrations</h1>
                        <p className="text-sm text-[#6B7280]">Manage all event registrations and participant data</p>
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            onClick={handleExport}
                            className="flex items-center gap-2 px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] hover:bg-[#F7F8FA] transition-colors"
                        >
                            <Download className="w-4 h-4" />
                            Export {selectedRegistrations.length > 0 && `(${selectedRegistrations.length})`}
                        </button>
                        <button
                            onClick={handleSendNotification}
                            className="flex items-center gap-2 px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] hover:bg-[#F7F8FA] transition-colors"
                        >
                            <Mail className="w-4 h-4" />
                            Send Notification
                        </button>
                        <button
                            onClick={() => showToast('Opening registration form...', 'info')}
                            className="flex items-center gap-2 px-5 py-2.5 bg-[#10B981] text-white rounded-lg text-sm font-medium hover:bg-[#059669] transition-colors shadow-sm"
                        >
                            <Plus className="w-5 h-5" />
                            Add Registration
                        </button>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-4 gap-4 mb-6">
                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4 hover:shadow-md transition-shadow cursor-pointer">
                        <div className="flex items-center justify-between mb-2">
                            <div className="text-sm text-[#6B7280]">Total Registrations</div>
                            <ListChecks className="w-5 h-5 text-[#6B7280]" />
                        </div>
                        <div className="text-2xl font-semibold text-[#1A1A1A]">{registrations.length}</div>
                        <div className="text-xs text-[#10B981] mt-1">All time</div>
                    </div>
                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4 hover:shadow-md transition-shadow cursor-pointer">
                        <div className="flex items-center justify-between mb-2">
                            <div className="text-sm text-[#6B7280]">Confirmed</div>
                            <UserCheck className="w-5 h-5 text-[#10B981]" />
                        </div>
                        <div className="text-2xl font-semibold text-[#1A1A1A]">{confirmedCount}</div>
                        <div className="text-xs text-[#10B981] mt-1">+{confirmedCount} this week</div>
                    </div>
                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4 hover:shadow-md transition-shadow cursor-pointer">
                        <div className="flex items-center justify-between mb-2">
                            <div className="text-sm text-[#6B7280]">Pending Approval</div>
                            <Clock className="w-5 h-5 text-[#F59E0B]" />
                        </div>
                        <div className="text-2xl font-semibold text-[#1A1A1A]">{pendingCount}</div>
                        <div className="text-xs text-[#F59E0B] mt-1">Needs review</div>
                    </div>
                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4 hover:shadow-md transition-shadow cursor-pointer">
                        <div className="flex items-center justify-between mb-2">
                            <div className="text-sm text-[#6B7280]">Waitlisted</div>
                            <ListChecks className="w-5 h-5 text-[#3B82F6]" />
                        </div>
                        <div className="text-2xl font-semibold text-[#1A1A1A]">{waitlistedCount}</div>
                        <div className="text-xs text-[#3B82F6] mt-1">Waiting for slots</div>
                    </div>
                </div>

                {/* Filters and Search */}
                <div className="flex items-center gap-3 mb-6">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
                        <input
                            type="text"
                            placeholder="Search by name, roll number, or event..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A] focus:border-transparent"
                        />
                    </div>

                    <div className="flex items-center gap-2">
                        {statusOptions.map((status) => (
                            <button
                                key={status}
                                onClick={() => setStatusFilter(status)}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${statusFilter === status
                                        ? 'bg-[#1A1A1A] text-white'
                                        : 'bg-white border border-[#E5E7EB] text-[#6B7280] hover:bg-[#F7F8FA]'
                                    }`}
                            >
                                {status}
                            </button>
                        ))}
                    </div>
                </div>

                {selectedRegistrations.length > 0 && (
                    <div className="bg-[#DBEAFE] border border-[#3B82F6] rounded-lg p-4 mb-6 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <CheckCircle className="w-5 h-5 text-[#3B82F6]" />
                            <span className="text-sm font-medium text-[#1A1A1A]">
                                {selectedRegistrations.length} registration(s) selected
                            </span>
                        </div>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => showToast('Approving selected registrations...', 'success')}
                                className="px-4 py-2 bg-[#10B981] text-white rounded-lg text-sm font-medium hover:bg-[#059669] transition-colors"
                            >
                                Approve All
                            </button>
                            <button
                                onClick={() => showToast('Moving to waitlist...', 'info')}
                                className="px-4 py-2 bg-white border border-[#E5E7EB] text-[#1A1A1A] rounded-lg text-sm font-medium hover:bg-[#F7F8FA] transition-colors"
                            >
                                Move to Waitlist
                            </button>
                            <button
                                onClick={() => setSelectedRegistrations([])}
                                className="px-4 py-2 bg-white border border-[#E5E7EB] text-[#1A1A1A] rounded-lg text-sm font-medium hover:bg-[#F7F8FA] transition-colors"
                            >
                                Clear Selection
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Table */}
            <div className="bg-white rounded-lg border border-[#E5E7EB] overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-[#F7F8FA] border-b border-[#E5E7EB]">
                            <tr>
                                <th className="px-6 py-4 text-left">
                                    <input
                                        type="checkbox"
                                        checked={selectedRegistrations.length === filteredRegistrations.length && filteredRegistrations.length > 0}
                                        onChange={toggleSelectAll}
                                        className="w-4 h-4 rounded border-[#E5E7EB] text-[#1A1A1A] focus:ring-2 focus:ring-[#1A1A1A] cursor-pointer"
                                    />
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-[#6B7280] uppercase tracking-wider">
                                    Reg ID
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-[#6B7280] uppercase tracking-wider">
                                    Student Details
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-[#6B7280] uppercase tracking-wider">
                                    Event
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-[#6B7280] uppercase tracking-wider">
                                    Registration Date
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-[#6B7280] uppercase tracking-wider">
                                    Status
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-[#6B7280] uppercase tracking-wider">
                                    Payment
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-[#6B7280] uppercase tracking-wider">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E5E7EB]">
                            {filteredRegistrations.map((reg) => (
                                <tr key={reg.id} className="hover:bg-[#F7F8FA] transition-colors">
                                    <td className="px-6 py-4">
                                        <input
                                            type="checkbox"
                                            checked={selectedRegistrations.includes(reg.id)}
                                            onChange={() => toggleSelect(reg.id)}
                                            className="w-4 h-4 rounded border-[#E5E7EB] text-[#1A1A1A] focus:ring-2 focus:ring-[#1A1A1A] cursor-pointer"
                                        />
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-sm font-medium text-[#1A1A1A]">{reg.id}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-sm font-medium text-[#1A1A1A]">{reg.studentName}</div>
                                        <div className="text-xs text-[#6B7280]">{reg.rollNumber} • Year {reg.year}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-sm font-medium text-[#1A1A1A]">{reg.eventName}</div>
                                        <div className="flex items-center gap-1.5 mt-1">
                                            <div
                                                className="w-2 h-2 rounded-full"
                                                style={{ backgroundColor: reg.categoryColor }}
                                            ></div>
                                            <span className="text-xs text-[#6B7280]">{reg.eventCategory}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-sm text-[#6B7280]">
                                            {new Date(reg.registrationDate).toLocaleDateString('en-US', {
                                                month: 'short',
                                                day: 'numeric',
                                                year: 'numeric',
                                            })}
                                        </div>
                                        <div className="text-xs text-[#9CA3AF]">
                                            {new Date(reg.registrationDate).toLocaleTimeString('en-US', {
                                                hour: '2-digit',
                                                minute: '2-digit',
                                            })}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        {getStatusBadge(reg.status)}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-sm font-medium text-[#1A1A1A]">{reg.paymentAmount}</div>
                                        <div className="text-xs text-[#6B7280] capitalize">{reg.paymentStatus}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <button
                                                onClick={() => setViewingRegistration(reg)}
                                                className="p-2 hover:bg-[#F3F4F6] rounded-lg transition-colors"
                                                title="View Details"
                                            >
                                                <Eye className="w-4 h-4 text-[#6B7280]" />
                                            </button>
                                            <ActionMenu
                                                actions={[
                                                    {
                                                        label: 'View Details',
                                                        icon: 'view',
                                                        onClick: () => setViewingRegistration(reg)
                                                    },
                                                    {
                                                        label: 'Edit Registration',
                                                        icon: 'edit',
                                                        onClick: () => showToast(`Editing ${reg.studentName}'s registration`, 'info')
                                                    },
                                                    {
                                                        label: 'Send Email',
                                                        icon: 'send',
                                                        onClick: () => showToast(`Sending email to ${reg.email}`, 'success')
                                                    },
                                                    { divider: true } as any,
                                                    ...(reg.status === 'pending' ? [
                                                        {
                                                            label: 'Approve Registration',
                                                            icon: 'approve',
                                                            onClick: () => handleApprove(reg.id, reg.studentName)
                                                        },
                                                        {
                                                            label: 'Reject Registration',
                                                            icon: 'reject',
                                                            onClick: () => handleReject(reg.id, reg.studentName),
                                                            danger: true
                                                        },
                                                        { divider: true } as any,
                                                    ] : []),
                                                    {
                                                        label: 'Move to Waitlist',
                                                        icon: 'pending',
                                                        onClick: () => showToast(`Moved ${reg.studentName} to waitlist`, 'info')
                                                    },
                                                    {
                                                        label: 'Download Certificate',
                                                        icon: 'download',
                                                        onClick: () => showToast('Generating certificate...', 'success')
                                                    },
                                                    { divider: true } as any,
                                                    {
                                                        label: 'Delete Registration',
                                                        icon: 'delete',
                                                        onClick: () => handleDelete(reg.id, reg.studentName),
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
                </div>

                {filteredRegistrations.length === 0 && (
                    <div className="text-center py-12">
                        <p className="text-[#6B7280]">No registrations found matching your criteria</p>
                        <button
                            onClick={() => {
                                setSearchQuery('');
                                setStatusFilter('All');
                            }}
                            className="mt-4 text-sm text-[#3B82F6] hover:underline"
                        >
                            Clear filters
                        </button>
                    </div>
                )}
            </div>

            {/* Registration Details Modal */}
            {viewingRegistration && (
                <Modal
                    isOpen={true}
                    onClose={() => setViewingRegistration(null)}
                    title="Registration Details"
                    size="lg"
                    footer={
                        <div className="flex justify-end gap-3">
                            <button
                                onClick={() => setViewingRegistration(null)}
                                className="px-4 py-2 bg-white border border-[#E5E7EB] text-[#1A1A1A] rounded-lg font-medium hover:bg-[#F7F8FA] transition-colors"
                            >
                                Close
                            </button>
                            <button
                                onClick={() => {
                                    showToast('Registration details exported', 'success');
                                    setViewingRegistration(null);
                                }}
                                className="px-4 py-2 bg-[#10B981] text-white rounded-lg font-medium hover:bg-[#059669] transition-colors"
                            >
                                Export PDF
                            </button>
                        </div>
                    }
                >
                    <div className="space-y-6">
                        {/* Student Information */}
                        <div>
                            <h3 className="text-sm font-semibold text-[#1A1A1A] mb-3 uppercase tracking-wider">Student Information</h3>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-xs text-[#6B7280]">Full Name</label>
                                    <p className="text-sm font-medium text-[#1A1A1A] mt-1">{viewingRegistration.studentName}</p>
                                </div>
                                <div>
                                    <label className="text-xs text-[#6B7280]">Roll Number</label>
                                    <p className="text-sm font-medium text-[#1A1A1A] mt-1">{viewingRegistration.rollNumber}</p>
                                </div>
                                <div>
                                    <label className="text-xs text-[#6B7280]">Branch</label>
                                    <p className="text-sm font-medium text-[#1A1A1A] mt-1">{viewingRegistration.branch}</p>
                                </div>
                                <div>
                                    <label className="text-xs text-[#6B7280]">Year</label>
                                    <p className="text-sm font-medium text-[#1A1A1A] mt-1">Year {viewingRegistration.year}</p>
                                </div>
                                <div>
                                    <label className="text-xs text-[#6B7280]">Email</label>
                                    <p className="text-sm font-medium text-[#1A1A1A] mt-1">{viewingRegistration.email}</p>
                                </div>
                                <div>
                                    <label className="text-xs text-[#6B7280]">Phone</label>
                                    <p className="text-sm font-medium text-[#1A1A1A] mt-1">{viewingRegistration.phone}</p>
                                </div>
                            </div>
                        </div>

                        {/* Event Information */}
                        <div className="pt-4 border-t border-[#E5E7EB]">
                            <h3 className="text-sm font-semibold text-[#1A1A1A] mb-3 uppercase tracking-wider">Event Information</h3>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-xs text-[#6B7280]">Event Name</label>
                                    <p className="text-sm font-medium text-[#1A1A1A] mt-1">{viewingRegistration.eventName}</p>
                                </div>
                                <div>
                                    <label className="text-xs text-[#6B7280]">Category</label>
                                    <p className="text-sm font-medium text-[#1A1A1A] mt-1">{viewingRegistration.eventCategory}</p>
                                </div>
                                <div>
                                    <label className="text-xs text-[#6B7280]">Registration ID</label>
                                    <p className="text-sm font-medium text-[#1A1A1A] mt-1">{viewingRegistration.id}</p>
                                </div>
                                <div>
                                    <label className="text-xs text-[#6B7280]">Registration Date</label>
                                    <p className="text-sm font-medium text-[#1A1A1A] mt-1">
                                        {new Date(viewingRegistration.registrationDate).toLocaleString()}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Payment & Status */}
                        <div className="pt-4 border-t border-[#E5E7EB]">
                            <h3 className="text-sm font-semibold text-[#1A1A1A] mb-3 uppercase tracking-wider">Payment & Status</h3>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-xs text-[#6B7280]">Payment Amount</label>
                                    <p className="text-sm font-medium text-[#1A1A1A] mt-1">{viewingRegistration.paymentAmount}</p>
                                </div>
                                <div>
                                    <label className="text-xs text-[#6B7280]">Payment Status</label>
                                    <p className="text-sm font-medium text-[#1A1A1A] mt-1 capitalize">{viewingRegistration.paymentStatus}</p>
                                </div>
                                <div>
                                    <label className="text-xs text-[#6B7280]">Registration Status</label>
                                    <div className="mt-1">{getStatusBadge(viewingRegistration.status)}</div>
                                </div>
                                <div>
                                    <label className="text-xs text-[#6B7280]">Attendance</label>
                                    <p className="text-sm font-medium text-[#1A1A1A] mt-1 capitalize">{viewingRegistration.attendance}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </Modal>
            )}

            {/* Confirm Dialog */}
            {confirmDialog && (
                <ConfirmDialog
                    isOpen={confirmDialog.isOpen}
                    onClose={() => setConfirmDialog(null)}
                    onConfirm={confirmDialog.onConfirm}
                    title={confirmDialog.title}
                    message={confirmDialog.message}
                    type={confirmDialog.type}
                />
            )}

            {/* Toast Notifications */}
            {toast && <Toast {...toast} onClose={hideToast} />}
        </div>
    );
}
