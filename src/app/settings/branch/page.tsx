'use client';

import { useState } from 'react';
import { Building2, Mail, Phone, MapPin, Globe, Save, Upload } from 'lucide-react';

export default function BranchSettingsPage() {
    const [hasChanges, setHasChanges] = useState(false);

    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-3">
                    <span>Dashboard</span>
                    <span>›</span>
                    <span>Settings</span>
                    <span>›</span>
                    <span className="text-[#1A1A1A] font-medium">Branch Settings</span>
                </div>

                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-[28px] font-semibold text-[#1A1A1A] mb-2">Branch Settings</h1>
                        <p className="text-sm text-[#6B7280]">Configure department information and preferences</p>
                    </div>

                    <button className="flex items-center gap-2 px-5 py-3 bg-[#10B981] text-white rounded-lg text-sm font-medium hover:bg-[#059669] transition-colors shadow-sm">
                        <Save className="w-5 h-5" />
                        Save Changes
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-3 gap-6">
                {/* Main Settings */}
                <div className="col-span-2 space-y-6">
                    {/* Basic Information */}
                    <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
                        <h3 className="text-lg font-semibold text-[#1A1A1A] mb-6">Basic Information</h3>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                    Department Name <span className="text-[#EF4444]">*</span>
                                </label>
                                <input
                                    type="text"
                                    defaultValue="Computer Science & Engineering"
                                    className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                    Short Name
                                </label>
                                <input
                                    type="text"
                                    defaultValue="CSE"
                                    className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                    Head of Department
                                </label>
                                <input
                                    type="text"
                                    defaultValue="Dr. Sarah Johnson"
                                    className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                    Established Year
                                </label>
                                <input
                                    type="number"
                                    defaultValue="1995"
                                    className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                    Description
                                </label>
                                <textarea
                                    rows={4}
                                    defaultValue="The Department of Computer Science & Engineering is dedicated to excellence in teaching, research, and innovation."
                                    className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981] resize-none"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Contact Information */}
                    <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
                        <h3 className="text-lg font-semibold text-[#1A1A1A] mb-6">Contact Information</h3>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                    <div className="flex items-center gap-2">
                                        <Mail className="w-4 h-4 text-[#6B7280]" />
                                        Official Email
                                    </div>
                                </label>
                                <input
                                    type="email"
                                    defaultValue="cse@college.edu"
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
                                    defaultValue="+91 80 1234 5678"
                                    className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                    <div className="flex items-center gap-2">
                                        <Phone className="w-4 h-4 text-[#6B7280]" />
                                        Alternate Phone
                                    </div>
                                </label>
                                <input
                                    type="tel"
                                    defaultValue="+91 80 1234 5679"
                                    className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                    <div className="flex items-center gap-2">
                                        <MapPin className="w-4 h-4 text-[#6B7280]" />
                                        Office Address
                                    </div>
                                </label>
                                <textarea
                                    rows={3}
                                    defaultValue="Department of CSE, Block A, 3rd Floor, College of Engineering, Bangalore - 560001"
                                    className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981] resize-none"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                    <div className="flex items-center gap-2">
                                        <Globe className="w-4 h-4 text-[#6B7280]" />
                                        Website URL
                                    </div>
                                </label>
                                <input
                                    type="url"
                                    defaultValue="https://cse.college.edu"
                                    className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Social Media Links */}
                    <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
                        <h3 className="text-lg font-semibold text-[#1A1A1A] mb-6">Social Media</h3>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                    LinkedIn
                                </label>
                                <input
                                    type="url"
                                    placeholder="https://linkedin.com/company/..."
                                    defaultValue="https://linkedin.com/company/cse-dept"
                                    className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                    Twitter
                                </label>
                                <input
                                    type="url"
                                    placeholder="https://twitter.com/..."
                                    defaultValue="https://twitter.com/cse_dept"
                                    className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                    Instagram
                                </label>
                                <input
                                    type="url"
                                    placeholder="https://instagram.com/..."
                                    defaultValue="https://instagram.com/cse_dept"
                                    className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                    Facebook
                                </label>
                                <input
                                    type="url"
                                    placeholder="https://facebook.com/..."
                                    defaultValue="https://facebook.com/cse.dept"
                                    className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Event Settings */}
                    <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
                        <h3 className="text-lg font-semibold text-[#1A1A1A] mb-6">Event Settings</h3>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                    Default Registration Capacity
                                </label>
                                <input
                                    type="number"
                                    defaultValue="200"
                                    className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                    Default Event Duration (hours)
                                </label>
                                <input
                                    type="number"
                                    defaultValue="2"
                                    className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                                />
                            </div>

                            <div className="flex items-center justify-between py-3">
                                <div>
                                    <div className="text-sm font-medium text-[#1A1A1A] mb-1">Auto-approve Registrations</div>
                                    <div className="text-xs text-[#6B7280]">Automatically approve all event registrations</div>
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" className="sr-only peer" />
                                    <div className="w-11 h-6 bg-[#E5E7EB] peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#D1FAE5] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#10B981]"></div>
                                </label>
                            </div>

                            <div className="flex items-center justify-between py-3">
                                <div>
                                    <div className="text-sm font-medium text-[#1A1A1A] mb-1">Enable Waitlist</div>
                                    <div className="text-xs text-[#6B7280]">Allow waitlist when events reach capacity</div>
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" defaultChecked className="sr-only peer" />
                                    <div className="w-11 h-6 bg-[#E5E7EB] peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#D1FAE5] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#10B981]"></div>
                                </label>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Department Logo */}
                    <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
                        <h3 className="text-base font-semibold text-[#1A1A1A] mb-4">Department Logo</h3>

                        <div className="text-center">
                            <div className="w-32 h-32 mx-auto mb-4 bg-[#F7F8FA] rounded-lg flex items-center justify-center border-2 border-dashed border-[#E5E7EB]">
                                <Building2 className="w-12 h-12 text-[#9CA3AF]" />
                            </div>

                            <button className="flex items-center gap-2 px-4 py-2 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] transition-colors mx-auto">
                                <Upload className="w-4 h-4" />
                                Upload Logo
                            </button>

                            <p className="text-xs text-[#6B7280] mt-3">
                                Recommended: 500x500px, PNG or JPG
                            </p>
                        </div>
                    </div>

                    {/* Quick Stats */}
                    <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
                        <h3 className="text-base font-semibold text-[#1A1A1A] mb-4">Department Statistics</h3>

                        <div className="space-y-3">
                            <div className="flex items-center justify-between py-2 border-b border-[#E5E7EB]">
                                <span className="text-sm text-[#6B7280]">Total Faculty</span>
                                <span className="text-sm font-semibold text-[#1A1A1A]">45</span>
                            </div>
                            <div className="flex items-center justify-between py-2 border-b border-[#E5E7EB]">
                                <span className="text-sm text-[#6B7280]">Total Students</span>
                                <span className="text-sm font-semibold text-[#1A1A1A]">465</span>
                            </div>
                            <div className="flex items-center justify-between py-2 border-b border-[#E5E7EB]">
                                <span className="text-sm text-[#6B7280]">Active Events</span>
                                <span className="text-sm font-semibold text-[#1A1A1A]">8</span>
                            </div>
                            <div className="flex items-center justify-between py-2">
                                <span className="text-sm text-[#6B7280]">Accreditations</span>
                                <span className="text-sm font-semibold text-[#1A1A1A]">NBA, NAAC A+</span>
                            </div>
                        </div>
                    </div>

                    {/* Danger Zone */}
                    <div className="bg-white rounded-xl border-2 border-[#FEE2E2] p-6">
                        <h3 className="text-base font-semibold text-[#EF4444] mb-4">Danger Zone</h3>

                        <div className="space-y-3">
                            <button className="w-full px-4 py-2 bg-white border border-[#FCA5A5] text-[#EF4444] rounded-lg text-sm font-medium hover:bg-[#FEF2F2] transition-colors">
                                Reset to Defaults
                            </button>
                            <button className="w-full px-4 py-2 bg-[#EF4444] text-white rounded-lg text-sm font-medium hover:bg-[#DC2626] transition-colors">
                                Archive Department
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
