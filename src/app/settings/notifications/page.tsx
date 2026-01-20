'use client';

import { useState } from 'react';
import { Bell, Mail, Smartphone, Save } from 'lucide-react';

const notificationCategories = [
    {
        id: 'events',
        name: 'Event Notifications',
        description: 'Notifications about event creation, updates, and registrations',
        settings: [
            { id: 'event_created', label: 'New event created', email: true, push: true, sms: false },
            { id: 'event_updated', label: 'Event details updated', email: true, push: false, sms: false },
            { id: 'new_registration', label: 'New registration received', email: true, push: true, sms: false },
            { id: 'registration_approved', label: 'Registration approved/rejected', email: true, push: false, sms: false },
            { id: 'event_reminder', label: 'Event starting soon', email: true, push: true, sms: true },
        ],
    },
    {
        id: 'sports',
        name: 'Sports Notifications',
        description: 'Updates about sports events, matches, and results',
        settings: [
            { id: 'match_scheduled', label: 'Match scheduled', email: true, push: true, sms: false },
            { id: 'live_score_updates', label: 'Live score updates', email: false, push: true, sms: false },
            { id: 'match_results', label: 'Match results published', email: true, push: true, sms: false },
            { id: 'team_registration', label: 'New team registration', email: true, push: false, sms: false },
        ],
    },
    {
        id: 'achievements',
        name: 'Achievement Notifications',
        description: 'Notifications about awards, placements, and recognitions',
        settings: [
            { id: 'new_achievement', label: 'New achievement added', email: true, push: true, sms: false },
            { id: 'placement_update', label: 'Placement record updated', email: true, push: false, sms: false },
            { id: 'award_announcement', label: 'Award announcement', email: true, push: true, sms: false },
        ],
    },
    {
        id: 'content',
        name: 'Content Updates',
        description: 'Updates about announcements, galleries, and media',
        settings: [
            { id: 'new_announcement', label: 'New announcement posted', email: true, push: true, sms: false },
            { id: 'gallery_updated', label: 'Gallery updated', email: false, push: false, sms: false },
            { id: 'winner_announced', label: 'Winner announced', email: true, push: true, sms: true },
        ],
    },
    {
        id: 'system',
        name: 'System Notifications',
        description: 'Important system updates and security alerts',
        settings: [
            { id: 'security_alert', label: 'Security alerts', email: true, push: true, sms: true },
            { id: 'system_maintenance', label: 'System maintenance scheduled', email: true, push: false, sms: false },
            { id: 'backup_completed', label: 'Backup completed', email: true, push: false, sms: false },
            { id: 'new_user_added', label: 'New user added to system', email: true, push: false, sms: false },
        ],
    },
];

export default function NotificationSettingsPage() {
    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-3">
                    <span>Dashboard</span>
                    <span>›</span>
                    <span>Settings</span>
                    <span>›</span>
                    <span className="text-[#1A1A1A] font-medium">Notification Settings</span>
                </div>

                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-[28px] font-semibold text-[#1A1A1A] mb-2">Notification Settings</h1>
                        <p className="text-sm text-[#6B7280]">Manage how and when you receive notifications</p>
                    </div>

                    <button className="flex items-center gap-2 px-5 py-3 bg-[#10B981] text-white rounded-lg text-sm font-medium hover:bg-[#059669] transition-colors shadow-sm">
                        <Save className="w-5 h-5" />
                        Save Preferences
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-3 gap-6">
                {/* Main Settings */}
                <div className="col-span-2 space-y-6">
                    {/* Notification Channels */}
                    <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
                        <h3 className="text-lg font-semibold text-[#1A1A1A] mb-6">Notification Channels</h3>

                        <div className="space-y-4">
                            <div className="flex items-center justify-between py-3 border-b border-[#E5E7EB]">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-[#DBEAFE] rounded-lg flex items-center justify-center">
                                        <Mail className="w-5 h-5 text-[#3B82F6]" />
                                    </div>
                                    <div>
                                        <div className="text-sm font-medium text-[#1A1A1A] mb-1">Email Notifications</div>
                                        <div className="text-xs text-[#6B7280]">sarah.johnson@college.edu</div>
                                    </div>
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" defaultChecked className="sr-only peer" />
                                    <div className="w-11 h-6 bg-[#E5E7EB] peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#D1FAE5] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#10B981]"></div>
                                </label>
                            </div>

                            <div className="flex items-center justify-between py-3 border-b border-[#E5E7EB]">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-[#FEF3C7] rounded-lg flex items-center justify-center">
                                        <Bell className="w-5 h-5 text-[#F59E0B]" />
                                    </div>
                                    <div>
                                        <div className="text-sm font-medium text-[#1A1A1A] mb-1">Push Notifications</div>
                                        <div className="text-xs text-[#6B7280]">Browser and mobile app notifications</div>
                                    </div>
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" defaultChecked className="sr-only peer" />
                                    <div className="w-11 h-6 bg-[#E5E7EB] peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#D1FAE5] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#10B981]"></div>
                                </label>
                            </div>

                            <div className="flex items-center justify-between py-3">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-[#D1FAE5] rounded-lg flex items-center justify-center">
                                        <Smartphone className="w-5 h-5 text-[#10B981]" />
                                    </div>
                                    <div>
                                        <div className="text-sm font-medium text-[#1A1A1A] mb-1">SMS Notifications</div>
                                        <div className="text-xs text-[#6B7280]">+91 98765 43210</div>
                                    </div>
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" className="sr-only peer" />
                                    <div className="w-11 h-6 bg-[#E5E7EB] peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#D1FAE5] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#10B981]"></div>
                                </label>
                            </div>
                        </div>
                    </div>

                    {/* Category Settings */}
                    {notificationCategories.map((category) => (
                        <div key={category.id} className="bg-white rounded-xl border border-[#E5E7EB] p-6">
                            <div className="mb-4">
                                <h3 className="text-base font-semibold text-[#1A1A1A] mb-1">{category.name}</h3>
                                <p className="text-sm text-[#6B7280]">{category.description}</p>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b border-[#E5E7EB]">
                                            <th className="text-left py-2 px-4 text-xs font-semibold text-[#6B7280]">NOTIFICATION TYPE</th>
                                            <th className="text-center py-2 px-4 text-xs font-semibold text-[#6B7280]">EMAIL</th>
                                            <th className="text-center py-2 px-4 text-xs font-semibold text-[#6B7280]">PUSH</th>
                                            <th className="text-center py-2 px-4 text-xs font-semibold text-[#6B7280]">SMS</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {category.settings.map((setting) => (
                                            <tr key={setting.id} className="border-b border-[#E5E7EB] last:border-0">
                                                <td className="py-3 px-4 text-sm text-[#1A1A1A]">{setting.label}</td>
                                                <td className="py-3 px-4 text-center">
                                                    <input
                                                        type="checkbox"
                                                        defaultChecked={setting.email}
                                                        className="w-4 h-4 text-[#10B981] bg-white border-[#E5E7EB] rounded focus:ring-[#10B981] focus:ring-2"
                                                    />
                                                </td>
                                                <td className="py-3 px-4 text-center">
                                                    <input
                                                        type="checkbox"
                                                        defaultChecked={setting.push}
                                                        className="w-4 h-4 text-[#10B981] bg-white border-[#E5E7EB] rounded focus:ring-[#10B981] focus:ring-2"
                                                    />
                                                </td>
                                                <td className="py-3 px-4 text-center">
                                                    <input
                                                        type="checkbox"
                                                        defaultChecked={setting.sms}
                                                        className="w-4 h-4 text-[#10B981] bg-white border-[#E5E7EB] rounded focus:ring-[#10B981] focus:ring-2"
                                                    />
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Quiet Hours */}
                    <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
                        <h3 className="text-base font-semibold text-[#1A1A1A] mb-4">Quiet Hours</h3>

                        <div className="space-y-4">
                            <div className="flex items-center justify-between mb-4">
                                <div>
                                    <div className="text-sm font-medium text-[#1A1A1A] mb-1">Enable Quiet Hours</div>
                                    <div className="text-xs text-[#6B7280]">Pause notifications during specific times</div>
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" defaultChecked className="sr-only peer" />
                                    <div className="w-11 h-6 bg-[#E5E7EB] peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#D1FAE5] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#10B981]"></div>
                                </label>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#1A1A1A] mb-2">Start Time</label>
                                <input
                                    type="time"
                                    defaultValue="22:00"
                                    className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#1A1A1A] mb-2">End Time</label>
                                <input
                                    type="time"
                                    defaultValue="08:00"
                                    className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Digest Settings */}
                    <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
                        <h3 className="text-base font-semibold text-[#1A1A1A] mb-4">Email Digest</h3>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-[#1A1A1A] mb-2">Frequency</label>
                                <select className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]">
                                    <option>Never</option>
                                    <option>Daily</option>
                                    <option>Weekly</option>
                                    <option>Monthly</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#1A1A1A] mb-2">Delivery Time</label>
                                <input
                                    type="time"
                                    defaultValue="09:00"
                                    className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                                />
                            </div>

                            <p className="text-xs text-[#6B7280]">
                                Receive a summary of all notifications in a single email
                            </p>
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
                        <h3 className="text-base font-semibold text-[#1A1A1A] mb-4">Quick Actions</h3>

                        <div className="space-y-2">
                            <button className="w-full px-4 py-2 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] transition-colors">
                                Enable All Notifications
                            </button>
                            <button className="w-full px-4 py-2 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] transition-colors">
                                Disable All Notifications
                            </button>
                            <button className="w-full px-4 py-2 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] transition-colors">
                                Reset to Defaults
                            </button>
                        </div>
                    </div>

                    {/* Notification History */}
                    <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
                        <h3 className="text-base font-semibold text-[#1A1A1A] mb-4">Recent Notifications</h3>

                        <div className="space-y-3">
                            <div className="flex items-start gap-3">
                                <div className="w-2 h-2 bg-[#10B981] rounded-full mt-2 flex-shrink-0" />
                                <div>
                                    <div className="text-xs font-semibold text-[#1A1A1A] mb-1">New Registration</div>
                                    <div className="text-xs text-[#6B7280]">2 minutes ago</div>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="w-2 h-2 bg-[#3B82F6] rounded-full mt-2 flex-shrink-0" />
                                <div>
                                    <div className="text-xs font-semibold text-[#1A1A1A] mb-1">Event Updated</div>
                                    <div className="text-xs text-[#6B7280]">1 hour ago</div>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="w-2 h-2 bg-[#F59E0B] rounded-full mt-2 flex-shrink-0" />
                                <div>
                                    <div className="text-xs font-semibold text-[#1A1A1A] mb-1">Match Scheduled</div>
                                    <div className="text-xs text-[#6B7280]">3 hours ago</div>
                                </div>
                            </div>
                        </div>

                        <button className="w-full mt-4 px-4 py-2 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] transition-colors">
                            View All
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
