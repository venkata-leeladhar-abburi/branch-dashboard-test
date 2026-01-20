'use client';

import { useState } from 'react';
import { Shield, Users, Plus, Search, Edit, Trash2, Key, Lock } from 'lucide-react';

const roles = [
    {
        id: 1,
        name: 'Super Admin',
        description: 'Full access to all features and settings',
        users: 2,
        color: '#EF4444',
        permissions: {
            events: { view: true, create: true, edit: true, delete: true },
            registrations: { view: true, create: true, edit: true, delete: true },
            sports: { view: true, create: true, edit: true, delete: true },
            content: { view: true, create: true, edit: true, delete: true },
            settings: { view: true, create: true, edit: true, delete: true },
        },
    },
    {
        id: 2,
        name: 'Admin',
        description: 'Manage events, registrations, and content',
        users: 5,
        color: '#F59E0B',
        permissions: {
            events: { view: true, create: true, edit: true, delete: false },
            registrations: { view: true, create: true, edit: true, delete: false },
            sports: { view: true, create: true, edit: true, delete: false },
            content: { view: true, create: true, edit: true, delete: false },
            settings: { view: true, create: false, edit: false, delete: false },
        },
    },
    {
        id: 3,
        name: 'Event Coordinator',
        description: 'Create and manage events',
        users: 12,
        color: '#3B82F6',
        permissions: {
            events: { view: true, create: true, edit: true, delete: false },
            registrations: { view: true, create: false, edit: true, delete: false },
            sports: { view: true, create: false, edit: false, delete: false },
            content: { view: true, create: true, edit: true, delete: false },
            settings: { view: false, create: false, edit: false, delete: false },
        },
    },
    {
        id: 4,
        name: 'Viewer',
        description: 'Read-only access to dashboard',
        users: 25,
        color: '#6B7280',
        permissions: {
            events: { view: true, create: false, edit: false, delete: false },
            registrations: { view: true, create: false, edit: false, delete: false },
            sports: { view: true, create: false, edit: false, delete: false },
            content: { view: true, create: false, edit: false, delete: false },
            settings: { view: false, create: false, edit: false, delete: false },
        },
    },
];

const users = [
    { id: 1, name: 'Dr. Sarah Johnson', email: 'sarah.j@college.edu', role: 'Super Admin', status: 'active', lastActive: '2 mins ago' },
    { id: 2, name: 'Prof. Michael Chen', email: 'michael.c@college.edu', role: 'Super Admin', status: 'active', lastActive: '1 hour ago' },
    { id: 3, name: 'Dr. Emily Davis', email: 'emily.d@college.edu', role: 'Admin', status: 'active', lastActive: '5 mins ago' },
    { id: 4, name: 'Prof. David Wilson', email: 'david.w@college.edu', role: 'Admin', status: 'active', lastActive: '3 hours ago' },
    { id: 5, name: 'Ryan Korsgaard', email: 'ryan.k@college.edu', role: 'Event Coordinator', status: 'active', lastActive: '10 mins ago' },
    { id: 6, name: 'Madelyn Lubin', email: 'madelyn.l@college.edu', role: 'Event Coordinator', status: 'inactive', lastActive: '2 days ago' },
];

export default function AccessControlPage() {
    const [activeTab, setActiveTab] = useState('roles');
    const [showCreateRole, setShowCreateRole] = useState(false);

    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-3">
                    <span>Dashboard</span>
                    <span>›</span>
                    <span>Settings</span>
                    <span>›</span>
                    <span className="text-[#1A1A1A] font-medium">Access Control</span>
                </div>

                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-[28px] font-semibold text-[#1A1A1A] mb-2">Access Control</h1>
                        <p className="text-sm text-[#6B7280]">Manage user roles, permissions, and access levels</p>
                    </div>

                    <button
                        onClick={() => setShowCreateRole(true)}
                        className="flex items-center gap-2 px-5 py-3 bg-[#10B981] text-white rounded-lg text-sm font-medium hover:bg-[#059669] transition-colors shadow-sm"
                    >
                        <Plus className="w-5 h-5" />
                        {activeTab === 'roles' ? 'Create Role' : 'Add User'}
                    </button>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-4 mb-8">
                <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#DBEAFE] rounded-lg flex items-center justify-center">
                            <Users className="w-5 h-5 text-[#3B82F6]" />
                        </div>
                        <div>
                            <div className="text-sm text-[#6B7280]">Total Users</div>
                            <div className="text-2xl font-semibold text-[#1A1A1A]">44</div>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#D1FAE5] rounded-lg flex items-center justify-center">
                            <Shield className="w-5 h-5 text-[#10B981]" />
                        </div>
                        <div>
                            <div className="text-sm text-[#6B7280]">Active Roles</div>
                            <div className="text-2xl font-semibold text-[#1A1A1A]">4</div>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#FEF3C7] rounded-lg flex items-center justify-center">
                            <Key className="w-5 h-5 text-[#F59E0B]" />
                        </div>
                        <div>
                            <div className="text-sm text-[#6B7280]">Active Sessions</div>
                            <div className="text-2xl font-semibold text-[#1A1A1A]">38</div>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#FEE2E2] rounded-lg flex items-center justify-center">
                            <Lock className="w-5 h-5 text-[#EF4444]" />
                        </div>
                        <div>
                            <div className="text-sm text-[#6B7280]">Locked Accounts</div>
                            <div className="text-2xl font-semibold text-[#EF4444]">2</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] overflow-hidden">
                <div className="border-b border-[#E5E7EB]">
                    <div className="flex">
                        <button
                            onClick={() => setActiveTab('roles')}
                            className={`px-6 py-3 text-sm font-medium transition-colors ${activeTab === 'roles'
                                    ? 'text-[#1A1A1A] border-b-2 border-[#10B981] bg-[#F7F8FA]'
                                    : 'text-[#6B7280] hover:text-[#1A1A1A]'
                                }`}
                        >
                            Roles & Permissions
                        </button>
                        <button
                            onClick={() => setActiveTab('users')}
                            className={`px-6 py-3 text-sm font-medium transition-colors ${activeTab === 'users'
                                    ? 'text-[#1A1A1A] border-b-2 border-[#10B981] bg-[#F7F8FA]'
                                    : 'text-[#6B7280] hover:text-[#1A1A1A]'
                                }`}
                        >
                            Users
                        </button>
                    </div>
                </div>

                <div className="p-6">
                    {/* Roles Tab */}
                    {activeTab === 'roles' && (
                        <div className="space-y-6">
                            {roles.map((role) => (
                                <div key={role.id} className="bg-[#F7F8FA] rounded-xl p-6">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center gap-4">
                                            <div
                                                className="w-12 h-12 rounded-lg flex items-center justify-center"
                                                style={{ backgroundColor: `${role.color}20` }}
                                            >
                                                <Shield className="w-6 h-6" style={{ color: role.color }} />
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-3 mb-1">
                                                    <h3 className="text-lg font-bold text-[#1A1A1A]">{role.name}</h3>
                                                    <span className="px-2.5 py-1 bg-white border border-[#E5E7EB] rounded-full text-xs font-semibold text-[#6B7280]">
                                                        {role.users} users
                                                    </span>
                                                </div>
                                                <p className="text-sm text-[#6B7280]">{role.description}</p>
                                            </div>
                                        </div>

                                        <div className="flex gap-2">
                                            <button className="p-2 bg-white hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg transition-colors">
                                                <Edit className="w-4 h-4 text-[#6B7280]" />
                                            </button>
                                            {role.id > 2 && (
                                                <button className="p-2 bg-[#FEE2E2] hover:bg-[#FECACA] rounded-lg transition-colors">
                                                    <Trash2 className="w-4 h-4 text-[#EF4444]" />
                                                </button>
                                            )}
                                        </div>
                                    </div>

                                    {/* Permissions Table */}
                                    <div className="bg-white rounded-lg overflow-hidden">
                                        <table className="w-full">
                                            <thead>
                                                <tr className="border-b border-[#E5E7EB]">
                                                    <th className="text-left py-2 px-4 text-xs font-semibold text-[#6B7280]">MODULE</th>
                                                    <th className="text-center py-2 px-4 text-xs font-semibold text-[#6B7280]">VIEW</th>
                                                    <th className="text-center py-2 px-4 text-xs font-semibold text-[#6B7280]">CREATE</th>
                                                    <th className="text-center py-2 px-4 text-xs font-semibold text-[#6B7280]">EDIT</th>
                                                    <th className="text-center py-2 px-4 text-xs font-semibold text-[#6B7280]">DELETE</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {Object.entries(role.permissions).map(([module, perms]: [string, any]) => (
                                                    <tr key={module} className="border-b border-[#E5E7EB] last:border-0">
                                                        <td className="py-2 px-4 text-sm font-medium text-[#1A1A1A] capitalize">{module}</td>
                                                        <td className="py-2 px-4 text-center">
                                                            {perms.view ? (
                                                                <div className="w-5 h-5 bg-[#D1FAE5] rounded-full mx-auto flex items-center justify-center">
                                                                    <div className="w-2 h-2 bg-[#10B981] rounded-full" />
                                                                </div>
                                                            ) : (
                                                                <div className="w-5 h-5 bg-[#F3F4F6] rounded-full mx-auto" />
                                                            )}
                                                        </td>
                                                        <td className="py-2 px-4 text-center">
                                                            {perms.create ? (
                                                                <div className="w-5 h-5 bg-[#D1FAE5] rounded-full mx-auto flex items-center justify-center">
                                                                    <div className="w-2 h-2 bg-[#10B981] rounded-full" />
                                                                </div>
                                                            ) : (
                                                                <div className="w-5 h-5 bg-[#F3F4F6] rounded-full mx-auto" />
                                                            )}
                                                        </td>
                                                        <td className="py-2 px-4 text-center">
                                                            {perms.edit ? (
                                                                <div className="w-5 h-5 bg-[#D1FAE5] rounded-full mx-auto flex items-center justify-center">
                                                                    <div className="w-2 h-2 bg-[#10B981] rounded-full" />
                                                                </div>
                                                            ) : (
                                                                <div className="w-5 h-5 bg-[#F3F4F6] rounded-full mx-auto" />
                                                            )}
                                                        </td>
                                                        <td className="py-2 px-4 text-center">
                                                            {perms.delete ? (
                                                                <div className="w-5 h-5 bg-[#D1FAE5] rounded-full mx-auto flex items-center justify-center">
                                                                    <div className="w-2 h-2 bg-[#10B981] rounded-full" />
                                                                </div>
                                                            ) : (
                                                                <div className="w-5 h-5 bg-[#F3F4F6] rounded-full mx-auto" />
                                                            )}
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Users Tab */}
                    {activeTab === 'users' && (
                        <div>
                            {/* Search */}
                            <div className="mb-6">
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7280]" />
                                    <input
                                        type="text"
                                        placeholder="Search users..."
                                        className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                                    />
                                </div>
                            </div>

                            {/* Users Table */}
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b border-[#E5E7EB] bg-[#F7F8FA]">
                                            <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">USER</th>
                                            <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">ROLE</th>
                                            <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">STATUS</th>
                                            <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">LAST ACTIVE</th>
                                            <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">ACTIONS</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {users.map((user) => (
                                            <tr key={user.id} className="border-b border-[#E5E7EB] hover:bg-[#F7F8FA] transition-colors">
                                                <td className="py-4 px-6">
                                                    <div>
                                                        <div className="text-sm font-semibold text-[#1A1A1A]">{user.name}</div>
                                                        <div className="text-xs text-[#6B7280]">{user.email}</div>
                                                    </div>
                                                </td>
                                                <td className="py-4 px-6">
                                                    <span className="inline-block px-2.5 py-1 bg-[#F7F8FA] border border-[#E5E7EB] rounded-full text-xs font-semibold text-[#1A1A1A]">
                                                        {user.role}
                                                    </span>
                                                </td>
                                                <td className="py-4 px-6">
                                                    <span
                                                        className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold ${user.status === 'active'
                                                                ? 'bg-[#D1FAE5] text-[#065F46]'
                                                                : 'bg-[#F3F4F6] text-[#6B7280]'
                                                            }`}
                                                    >
                                                        {user.status}
                                                    </span>
                                                </td>
                                                <td className="py-4 px-6 text-sm text-[#6B7280]">{user.lastActive}</td>
                                                <td className="py-4 px-6">
                                                    <div className="flex gap-1">
                                                        <button className="p-1.5 hover:bg-[#E5E7EB] rounded transition-colors">
                                                            <Edit className="w-4 h-4 text-[#6B7280]" />
                                                        </button>
                                                        <button className="p-1.5 hover:bg-[#FEE2E2] rounded transition-colors">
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
                    )}
                </div>
            </div>
        </div>
    );
}
