'use client';

import { useState } from 'react';
import { User, Mail, Phone, MapPin, Calendar, Shield, Key, Save, Upload, Camera } from 'lucide-react';

export default function AdminProfilePage() {
    const [activeTab, setActiveTab] = useState('profile');

    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-3">
                    <span>Dashboard</span>
                    <span>›</span>
                    <span>Settings</span>
                    <span>›</span>
                    <span className="text-[#1A1A1A] font-medium">Admin Profile</span>
                </div>

                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-[28px] font-semibold text-[#1A1A1A] mb-2">Admin Profile</h1>
                        <p className="text-sm text-[#6B7280]">Manage your personal information and account settings</p>
                    </div>

                    <button className="flex items-center gap-2 px-5 py-3 bg-[#10B981] text-white rounded-lg text-sm font-medium hover:bg-[#059669] transition-colors shadow-sm">
                        <Save className="w-5 h-5" />
                        Save Changes
                    </button>
                </div>
            </div>

            {/* Profile Header */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 mb-6">
                <div className="flex items-center gap-6">
                    {/* Avatar */}
                    <div className="relative">
                        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] flex items-center justify-center text-white text-3xl font-bold">
                            SJ
                        </div>
                        <button className="absolute bottom-0 right-0 w-8 h-8 bg-[#10B981] rounded-full flex items-center justify-center text-white hover:bg-[#059669] transition-colors shadow-lg">
                            <Camera className="w-4 h-4" />
                        </button>
                    </div>

                    {/* Info */}
                    <div className="flex-1">
                        <h2 className="text-2xl font-bold text-[#1A1A1A] mb-1">Dr. Sarah Johnson</h2>
                        <p className="text-sm text-[#6B7280] mb-3">HOD - Computer Science & Engineering</p>
                        <div className="flex items-center gap-4 text-sm text-[#6B7280]">
                            <div className="flex items-center gap-2">
                                <Mail className="w-4 h-4" />
                                <span>sarah.johnson@college.edu</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Shield className="w-4 h-4" />
                                <span className="px-2 py-0.5 bg-[#DBEAFE] text-[#1E40AF] rounded-full text-xs font-semibold">
                                    Super Admin
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] overflow-hidden">
                <div className="border-b border-[#E5E7EB]">
                    <div className="flex">
                        <button
                            onClick={() => setActiveTab('profile')}
                            className={`px-6 py-3 text-sm font-medium transition-colors ${activeTab === 'profile'
                                    ? 'text-[#1A1A1A] border-b-2 border-[#10B981] bg-[#F7F8FA]'
                                    : 'text-[#6B7280] hover:text-[#1A1A1A]'
                                }`}
                        >
                            Personal Information
                        </button>
                        <button
                            onClick={() => setActiveTab('security')}
                            className={`px-6 py-3 text-sm font-medium transition-colors ${activeTab === 'security'
                                    ? 'text-[#1A1A1A] border-b-2 border-[#10B981] bg-[#F7F8FA]'
                                    : 'text-[#6B7280] hover:text-[#1A1A1A]'
                                }`}
                        >
                            Security
                        </button>
                        <button
                            onClick={() => setActiveTab('preferences')}
                            className={`px-6 py-3 text-sm font-medium transition-colors ${activeTab === 'preferences'
                                    ? 'text-[#1A1A1A] border-b-2 border-[#10B981] bg-[#F7F8FA]'
                                    : 'text-[#6B7280] hover:text-[#1A1A1A]'
                                }`}
                        >
                            Preferences
                        </button>
                    </div>
                </div>

                <div className="p-6">
                    {/* Personal Information Tab */}
                    {activeTab === 'profile' && (
                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                    First Name <span className="text-[#EF4444]">*</span>
                                </label>
                                <input
                                    type="text"
                                    defaultValue="Sarah"
                                    className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                    Last Name <span className="text-[#EF4444]">*</span>
                                </label>
                                <input
                                    type="text"
                                    defaultValue="Johnson"
                                    className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                    <div className="flex items-center gap-2">
                                        <Mail className="w-4 h-4 text-[#6B7280]" />
                                        Email Address
                                    </div>
                                </label>
                                <input
                                    type="email"
                                    defaultValue="sarah.johnson@college.edu"
                                    className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                    <div className="flex items-center gap-2">
                                        <Phone className="w-4 h-4 text-[#6B7280]" />
                                        Phone Number
                                    </div>
                                </label>
                                <input
                                    type="tel"
                                    defaultValue="+91 98765 43210"
                                    className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                    Designation
                                </label>
                                <input
                                    type="text"
                                    defaultValue="Head of Department"
                                    className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                    Employee ID
                                </label>
                                <input
                                    type="text"
                                    defaultValue="EMP-2024-001"
                                    className="w-full px-4 py-2.5 bg-[#F7F8FA] border border-[#E5E7EB] rounded-lg text-sm text-[#6B7280]"
                                    disabled
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                    Department
                                </label>
                                <select className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]">
                                    <option>Computer Science & Engineering</option>
                                    <option>Electronics & Communication</option>
                                    <option>Mechanical Engineering</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                    <div className="flex items-center gap-2">
                                        <Calendar className="w-4 h-4 text-[#6B7280]" />
                                        Date of Joining
                                    </div>
                                </label>
                                <input
                                    type="date"
                                    defaultValue="2020-06-15"
                                    className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                                />
                            </div>

                            <div className="col-span-2">
                                <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                    <div className="flex items-center gap-2">
                                        <MapPin className="w-4 h-4 text-[#6B7280]" />
                                        Address
                                    </div>
                                </label>
                                <textarea
                                    rows={3}
                                    defaultValue="123, Faculty Quarters, College Campus, Bangalore - 560001"
                                    className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981] resize-none"
                                />
                            </div>

                            <div className="col-span-2">
                                <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                    Bio
                                </label>
                                <textarea
                                    rows={4}
                                    defaultValue="Dr. Sarah Johnson is an accomplished professor with over 15 years of experience in Computer Science. She specializes in Artificial Intelligence and Machine Learning."
                                    className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981] resize-none"
                                />
                            </div>
                        </div>
                    )}

                    {/* Security Tab */}
                    {activeTab === 'security' && (
                        <div className="space-y-6">
                            {/* Change Password */}
                            <div className="bg-[#F7F8FA] rounded-lg p-6">
                                <h3 className="text-base font-semibold text-[#1A1A1A] mb-4 flex items-center gap-2">
                                    <Key className="w-5 h-5" />
                                    Change Password
                                </h3>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="col-span-2">
                                        <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                            Current Password
                                        </label>
                                        <input
                                            type="password"
                                            placeholder="Enter current password"
                                            className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                            New Password
                                        </label>
                                        <input
                                            type="password"
                                            placeholder="Enter new password"
                                            className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                            Confirm New Password
                                        </label>
                                        <input
                                            type="password"
                                            placeholder="Confirm new password"
                                            className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                                        />
                                    </div>

                                    <div className="col-span-2">
                                        <button className="px-6 py-2.5 bg-[#1A1A1A] text-white rounded-lg text-sm font-medium hover:bg-[#2D2D2D] transition-colors">
                                            Update Password
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Two-Factor Authentication */}
                            <div className="bg-[#F7F8FA] rounded-lg p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-base font-semibold text-[#1A1A1A] flex items-center gap-2">
                                        <Shield className="w-5 h-5" />
                                        Two-Factor Authentication
                                    </h3>
                                    <span className="px-3 py-1 bg-[#FEF3C7] text-[#92400E] rounded-full text-xs font-semibold">
                                        Not Enabled
                                    </span>
                                </div>
                                <p className="text-sm text-[#6B7280] mb-4">
                                    Add an extra layer of security to your account by enabling two-factor authentication.
                                </p>
                                <button className="px-6 py-2.5 bg-[#10B981] text-white rounded-lg text-sm font-medium hover:bg-[#059669] transition-colors">
                                    Enable 2FA
                                </button>
                            </div>

                            {/* Active Sessions */}
                            <div className="bg-[#F7F8FA] rounded-lg p-6">
                                <h3 className="text-base font-semibold text-[#1A1A1A] mb-4">Active Sessions</h3>

                                <div className="space-y-3">
                                    <div className="bg-white rounded-lg p-4 flex items-center justify-between">
                                        <div>
                                            <div className="text-sm font-semibold text-[#1A1A1A] mb-1">Chrome on Windows</div>
                                            <div className="text-xs text-[#6B7280]">Bangalore, India • Last active: Now</div>
                                        </div>
                                        <span className="px-2.5 py-1 bg-[#D1FAE5] text-[#065F46] rounded-full text-xs font-semibold">
                                            Current
                                        </span>
                                    </div>

                                    <div className="bg-white rounded-lg p-4 flex items-center justify-between">
                                        <div>
                                            <div className="text-sm font-semibold text-[#1A1A1A] mb-1">Safari on MacBook</div>
                                            <div className="text-xs text-[#6B7280]">Bangalore, India • 2 hours ago</div>
                                        </div>
                                        <button className="px-3 py-1 bg-[#FEE2E2] text-[#EF4444] rounded-lg text-xs font-semibold hover:bg-[#FECACA] transition-colors">
                                            Revoke
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Preferences Tab */}
                    {activeTab === 'preferences' && (
                        <div className="space-y-6">
                            {/* Language & Region */}
                            <div className="bg-[#F7F8FA] rounded-lg p-6">
                                <h3 className="text-base font-semibold text-[#1A1A1A] mb-4">Language & Region</h3>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                            Language
                                        </label>
                                        <select className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]">
                                            <option>English</option>
                                            <option>Hindi</option>
                                            <option>Kannada</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                            Timezone
                                        </label>
                                        <select className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]">
                                            <option>IST (GMT+5:30)</option>
                                            <option>PST (GMT-8:00)</option>
                                            <option>EST (GMT-5:00)</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            {/* Display Preferences */}
                            <div className="bg-[#F7F8FA] rounded-lg p-6">
                                <h3 className="text-base font-semibold text-[#1A1A1A] mb-4">Display</h3>

                                <div className="space-y-4">
                                    <div className="flex items-center justify-between py-3">
                                        <div>
                                            <div className="text-sm font-medium text-[#1A1A1A] mb-1">Dark Mode</div>
                                            <div className="text-xs text-[#6B7280]">Use dark theme across the dashboard</div>
                                        </div>
                                        <label className="relative inline-flex items-center cursor-pointer">
                                            <input type="checkbox" className="sr-only peer" />
                                            <div className="w-11 h-6 bg-[#E5E7EB] peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#D1FAE5] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#10B981]"></div>
                                        </label>
                                    </div>

                                    <div className="flex items-center justify-between py-3">
                                        <div>
                                            <div className="text-sm font-medium text-[#1A1A1A] mb-1">Compact View</div>
                                            <div className="text-xs text-[#6B7280]">Show more content on screen</div>
                                        </div>
                                        <label className="relative inline-flex items-center cursor-pointer">
                                            <input type="checkbox" className="sr-only peer" />
                                            <div className="w-11 h-6 bg-[#E5E7EB] peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#D1FAE5] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#10B981]"></div>
                                        </label>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
