'use client';

import { useState } from 'react';
import { Users, Plus, Search, Filter, Download, CheckCircle, Clock, XCircle, Edit, Trash2 } from 'lucide-react';

const teams = [
    {
        id: 1,
        teamName: 'Thunder Strikers',
        sport: 'Cricket',
        sportColor: '#3B82F6',
        captain: 'John Smith',
        captainEmail: 'john.smith@college.edu',
        captainPhone: '+91 98765 43210',
        members: 11,
        yearLevel: 'Mixed',
        status: 'approved',
        registeredDate: '2025-10-15',
        paymentStatus: 'paid',
    },
    {
        id: 2,
        teamName: 'Hoop Masters',
        sport: 'Basketball',
        sportColor: '#F59E0B',
        captain: 'Sarah Johnson',
        captainEmail: 'sarah.j@college.edu',
        captainPhone: '+91 98765 43211',
        members: 5,
        yearLevel: 'III & IV Year',
        status: 'pending',
        registeredDate: '2025-10-20',
        paymentStatus: 'pending',
    },
    {
        id: 3,
        teamName: 'Goal Crushers',
        sport: 'Football',
        sportColor: '#10B981',
        captain: 'Michael Chen',
        captainEmail: 'michael.c@college.edu',
        captainPhone: '+91 98765 43212',
        members: 11,
        yearLevel: 'II Year',
        status: 'approved',
        registeredDate: '2025-10-18',
        paymentStatus: 'paid',
    },
    {
        id: 4,
        teamName: 'Ace Servers',
        sport: 'Volleyball',
        sportColor: '#EF4444',
        captain: 'Emily Davis',
        captainEmail: 'emily.d@college.edu',
        captainPhone: '+91 98765 43213',
        members: 6,
        yearLevel: 'I & II Year',
        status: 'approved',
        registeredDate: '2025-10-22',
        paymentStatus: 'paid',
    },
    {
        id: 5,
        teamName: 'Shuttle Smashers',
        sport: 'Badminton',
        sportColor: '#8B5CF6',
        captain: 'Ryan Korsgaard',
        captainEmail: 'ryan.k@college.edu',
        captainPhone: '+91 98765 43214',
        members: 4,
        yearLevel: 'III Year',
        status: 'rejected',
        registeredDate: '2025-10-25',
        paymentStatus: 'refunded',
    },
    {
        id: 6,
        teamName: 'Court Kings',
        sport: 'Basketball',
        sportColor: '#F59E0B',
        captain: 'David Wilson',
        captainEmail: 'david.w@college.edu',
        captainPhone: '+91 98765 43215',
        members: 5,
        yearLevel: 'IV Year',
        status: 'pending',
        registeredDate: '2025-10-28',
        paymentStatus: 'pending',
    },
];

export default function TeamRegistrationPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [filterSport, setFilterSport] = useState('All');
    const [filterStatus, setFilterStatus] = useState('All');
    const [showAddForm, setShowAddForm] = useState(false);

    const sports = ['All', 'Cricket', 'Basketball', 'Football', 'Volleyball', 'Badminton'];
    const statuses = ['All', 'pending', 'approved', 'rejected'];

    const filteredTeams = teams.filter(team => {
        const matchesSearch = team.teamName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            team.captain.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesSport = filterSport === 'All' || team.sport === filterSport;
        const matchesStatus = filterStatus === 'All' || team.status === filterStatus;
        return matchesSearch && matchesSport && matchesStatus;
    });

    const stats = {
        total: teams.length,
        approved: teams.filter(t => t.status === 'approved').length,
        pending: teams.filter(t => t.status === 'pending').length,
        rejected: teams.filter(t => t.status === 'rejected').length,
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'approved':
                return <CheckCircle className="w-4 h-4" />;
            case 'pending':
                return <Clock className="w-4 h-4" />;
            case 'rejected':
                return <XCircle className="w-4 h-4" />;
            default:
                return null;
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'approved':
                return { bg: '#D1FAE5', text: '#065F46' };
            case 'pending':
                return { bg: '#FEF3C7', text: '#92400E' };
            case 'rejected':
                return { bg: '#FEE2E2', text: '#991B1B' };
            default:
                return { bg: '#F3F4F6', text: '#1F2937' };
        }
    };

    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-3">
                    <span>Dashboard</span>
                    <span>›</span>
                    <span>Sports</span>
                    <span>›</span>
                    <span className="text-[#1A1A1A] font-medium">Team Registration</span>
                </div>

                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-[28px] font-semibold text-[#1A1A1A] mb-2">Team Registration</h1>
                        <p className="text-sm text-[#6B7280]">Manage sports team registrations and approvals</p>
                    </div>

                    <div className="flex items-center gap-3">
                        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] hover:bg-[#F7F8FA] transition-colors">
                            <Download className="w-4 h-4" />
                            Export List
                        </button>
                        <button
                            onClick={() => setShowAddForm(true)}
                            className="flex items-center gap-2 px-5 py-3 bg-[#10B981] text-white rounded-lg text-sm font-medium hover:bg-[#059669] transition-colors shadow-sm"
                        >
                            <Plus className="w-5 h-5" />
                            Register Team
                        </button>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-4 gap-4 mb-6">
                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-[#DBEAFE] rounded-lg flex items-center justify-center">
                                <Users className="w-5 h-5 text-[#3B82F6]" />
                            </div>
                            <div>
                                <div className="text-sm text-[#6B7280]">Total Teams</div>
                                <div className="text-2xl font-semibold text-[#1A1A1A]">{stats.total}</div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-[#D1FAE5] rounded-lg flex items-center justify-center">
                                <CheckCircle className="w-5 h-5 text-[#10B981]" />
                            </div>
                            <div>
                                <div className="text-sm text-[#6B7280]">Approved</div>
                                <div className="text-2xl font-semibold text-[#10B981]">{stats.approved}</div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-[#FEF3C7] rounded-lg flex items-center justify-center">
                                <Clock className="w-5 h-5 text-[#F59E0B]" />
                            </div>
                            <div>
                                <div className="text-sm text-[#6B7280]">Pending</div>
                                <div className="text-2xl font-semibold text-[#F59E0B]">{stats.pending}</div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-[#FEE2E2] rounded-lg flex items-center justify-center">
                                <XCircle className="w-5 h-5 text-[#EF4444]" />
                            </div>
                            <div>
                                <div className="text-sm text-[#6B7280]">Rejected</div>
                                <div className="text-2xl font-semibold text-[#EF4444]">{stats.rejected}</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Filters */}
                <div className="flex items-center gap-4 mb-6">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7280]" />
                        <input
                            type="text"
                            placeholder="Search by team name or captain..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                        />
                    </div>

                    <div className="flex items-center gap-3">
                        <select
                            value={filterSport}
                            onChange={(e) => setFilterSport(e.target.value)}
                            className="px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#10B981] cursor-pointer"
                        >
                            {sports.map(sport => (
                                <option key={sport} value={sport}>{sport === 'All' ? 'All Sports' : sport}</option>
                            ))}
                        </select>

                        <select
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            className="px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#10B981] cursor-pointer"
                        >
                            {statuses.map(status => (
                                <option key={status} value={status} className="capitalize">
                                    {status === 'All' ? 'All Status' : status.charAt(0).toUpperCase() + status.slice(1)}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {/* Teams Table */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-[#E5E7EB] bg-[#F7F8FA]">
                                <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">TEAM NAME</th>
                                <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">SPORT</th>
                                <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">CAPTAIN</th>
                                <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">MEMBERS</th>
                                <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">YEAR LEVEL</th>
                                <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">STATUS</th>
                                <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">PAYMENT</th>
                                <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">ACTIONS</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredTeams.map((team) => (
                                <tr key={team.id} className="border-b border-[#E5E7EB] hover:bg-[#F7F8FA] transition-colors">
                                    <td className="py-4 px-6">
                                        <div className="font-semibold text-[#1A1A1A]">{team.teamName}</div>
                                        <div className="text-xs text-[#6B7280]">
                                            Reg: {new Date(team.registeredDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                        </div>
                                    </td>
                                    <td className="py-4 px-6">
                                        <span
                                            className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold text-white"
                                            style={{ backgroundColor: team.sportColor }}
                                        >
                                            {team.sport}
                                        </span>
                                    </td>
                                    <td className="py-4 px-6">
                                        <div className="text-sm text-[#1A1A1A] font-medium">{team.captain}</div>
                                        <div className="text-xs text-[#6B7280]">{team.captainEmail}</div>
                                    </td>
                                    <td className="py-4 px-6">
                                        <div className="flex items-center gap-2">
                                            <Users className="w-4 h-4 text-[#6B7280]" />
                                            <span className="text-sm font-semibold text-[#1A1A1A]">{team.members}</span>
                                        </div>
                                    </td>
                                    <td className="py-4 px-6 text-sm text-[#6B7280]">{team.yearLevel}</td>
                                    <td className="py-4 px-6">
                                        <span
                                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold capitalize"
                                            style={{
                                                backgroundColor: getStatusColor(team.status).bg,
                                                color: getStatusColor(team.status).text,
                                            }}
                                        >
                                            {getStatusIcon(team.status)}
                                            {team.status}
                                        </span>
                                    </td>
                                    <td className="py-4 px-6">
                                        <span
                                            className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${team.paymentStatus === 'paid'
                                                    ? 'bg-[#D1FAE5] text-[#065F46]'
                                                    : team.paymentStatus === 'pending'
                                                        ? 'bg-[#FEF3C7] text-[#92400E]'
                                                        : 'bg-[#F3F4F6] text-[#6B7280]'
                                                }`}
                                        >
                                            {team.paymentStatus}
                                        </span>
                                    </td>
                                    <td className="py-4 px-6">
                                        <div className="flex items-center gap-1">
                                            {team.status === 'pending' && (
                                                <>
                                                    <button
                                                        className="p-1.5 hover:bg-[#D1FAE5] rounded transition-colors"
                                                        title="Approve"
                                                    >
                                                        <CheckCircle className="w-4 h-4 text-[#10B981]" />
                                                    </button>
                                                    <button
                                                        className="p-1.5 hover:bg-[#FEE2E2] rounded transition-colors"
                                                        title="Reject"
                                                    >
                                                        <XCircle className="w-4 h-4 text-[#EF4444]" />
                                                    </button>
                                                </>
                                            )}
                                            <button
                                                className="p-1.5 hover:bg-[#E5E7EB] rounded transition-colors"
                                                title="Edit"
                                            >
                                                <Edit className="w-4 h-4 text-[#6B7280]" />
                                            </button>
                                            <button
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

            {/* Registration Form Modal */}
            {showAddForm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-8">
                    <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="p-6 border-b border-[#E5E7EB]">
                            <h3 className="text-xl font-semibold text-[#1A1A1A]">Register New Team</h3>
                        </div>

                        <div className="p-6">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                        Team Name <span className="text-[#EF4444]">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Enter team name"
                                        className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                        Sport <span className="text-[#EF4444]">*</span>
                                    </label>
                                    <select className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]">
                                        <option>Select sport</option>
                                        <option>Cricket</option>
                                        <option>Basketball</option>
                                        <option>Football</option>
                                        <option>Volleyball</option>
                                        <option>Badminton</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                        Captain Name <span className="text-[#EF4444]">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Full name"
                                        className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                        Captain Email <span className="text-[#EF4444]">*</span>
                                    </label>
                                    <input
                                        type="email"
                                        placeholder="email@college.edu"
                                        className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                        Captain Phone <span className="text-[#EF4444]">*</span>
                                    </label>
                                    <input
                                        type="tel"
                                        placeholder="+91 XXXXX XXXXX"
                                        className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                        Number of Members <span className="text-[#EF4444]">*</span>
                                    </label>
                                    <input
                                        type="number"
                                        placeholder="0"
                                        className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                                    />
                                </div>

                                <div className="col-span-2">
                                    <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                        Year Level
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="e.g., III Year, Mixed, I & II Year"
                                        className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-3 p-6 border-t border-[#E5E7EB]">
                            <button
                                onClick={() => setShowAddForm(false)}
                                className="flex-1 px-4 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] hover:bg-[#F7F8FA] transition-colors"
                            >
                                Cancel
                            </button>
                            <button className="flex-1 px-4 py-2 bg-[#10B981] text-white rounded-lg text-sm font-medium hover:bg-[#059669] transition-colors">
                                Register Team
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
