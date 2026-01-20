'use client';

import { useState } from 'react';
import { Link2, Mail, MessageSquare, Video, Cloud, Database, CheckCircle, XCircle, Settings } from 'lucide-react';

const integrations = [
    {
        id: 'google-workspace',
        name: 'Google Workspace',
        description: 'Connect with Gmail, Google Calendar, and Drive',
        icon: Mail,
        color: '#4285F4',
        connected: true,
        features: ['Email notifications', 'Calendar sync', 'Drive storage'],
    },
    {
        id: 'microsoft-teams',
        name: 'Microsoft Teams',
        description: 'Enable Teams notifications and meetings',
        icon: Video,
        color: '#5059C9',
        connected: false,
        features: ['Team channels', 'Video calls', 'Chat integration'],
    },
    {
        id: 'slack',
        name: 'Slack',
        description: 'Send notifications to Slack channels',
        icon: MessageSquare,
        color: '#4A154B',
        connected: true,
        features: ['Channel notifications', 'Bot commands', 'Event alerts'],
    },
    {
        id: 'zoom',
        name: 'Zoom',
        description: 'Schedule and manage Zoom meetings',
        icon: Video,
        color: '#2D8CFF',
        connected: false,
        features: ['Meeting scheduling', 'Webinar hosting', 'Recording access'],
    },
    {
        id: 'aws',
        name: 'Amazon Web Services',
        description: 'Cloud storage and database services',
        icon: Cloud,
        color: '#FF9900',
        connected: true,
        features: ['S3 storage', 'RDS database', 'CloudFront CDN'],
    },
    {
        id: 'firebase',
        name: 'Firebase',
        description: 'Real-time database and authentication',
        icon: Database,
        color: '#FFCA28',
        connected: false,
        features: ['Authentication', 'Firestore', 'Cloud messaging'],
    },
];

export default function IntegrationSettingsPage() {
    const [selectedIntegration, setSelectedIntegration] = useState<string | null>(null);

    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-3">
                    <span>Dashboard</span>
                    <span>›</span>
                    <span>Settings</span>
                    <span>›</span>
                    <span className="text-[#1A1A1A] font-medium">Integrations</span>
                </div>

                <div>
                    <h1 className="text-[28px] font-semibold text-[#1A1A1A] mb-2">Integration Settings</h1>
                    <p className="text-sm text-[#6B7280]">Connect external services and manage API integrations</p>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-4 mb-8">
                <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#DBEAFE] rounded-lg flex items-center justify-center">
                            <Link2 className="w-5 h-5 text-[#3B82F6]" />
                        </div>
                        <div>
                            <div className="text-sm text-[#6B7280]">Total Integrations</div>
                            <div className="text-2xl font-semibold text-[#1A1A1A]">{integrations.length}</div>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#D1FAE5] rounded-lg flex items-center justify-center">
                            <CheckCircle className="w-5 h-5 text-[#10B981]" />
                        </div>
                        <div>
                            <div className="text-sm text-[#6B7280]">Connected</div>
                            <div className="text-2xl font-semibold text-[#10B981]">
                                {integrations.filter(i => i.connected).length}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#F3F4F6] rounded-lg flex items-center justify-center">
                            <XCircle className="w-5 h-5 text-[#6B7280]" />
                        </div>
                        <div>
                            <div className="text-sm text-[#6B7280]">Not Connected</div>
                            <div className="text-2xl font-semibold text-[#6B7280]">
                                {integrations.filter(i => !i.connected).length}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#FEF3C7] rounded-lg flex items-center justify-center">
                            <Settings className="w-5 h-5 text-[#F59E0B]" />
                        </div>
                        <div>
                            <div className="text-sm text-[#6B7280]">API Calls (Today)</div>
                            <div className="text-2xl font-semibold text-[#1A1A1A]">1,247</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Integrations Grid */}
            <div className="grid grid-cols-2 gap-6 mb-8">
                {integrations.map((integration) => {
                    const Icon = integration.icon;
                    return (
                        <div
                            key={integration.id}
                            className={`bg-white rounded-xl border-2 p-6 transition-all cursor-pointer ${integration.connected
                                    ? 'border-[#10B981] hover:shadow-lg'
                                    : 'border-[#E5E7EB] hover:border-[#9CA3AF]'
                                }`}
                            onClick={() => setSelectedIntegration(integration.id)}
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center gap-4">
                                    <div
                                        className="w-14 h-14 rounded-xl flex items-center justify-center"
                                        style={{ backgroundColor: `${integration.color}15` }}
                                    >
                                        <Icon className="w-7 h-7" style={{ color: integration.color }} />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-[#1A1A1A] mb-1">{integration.name}</h3>
                                        <p className="text-sm text-[#6B7280]">{integration.description}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2">
                                    {integration.connected ? (
                                        <span className="flex items-center gap-1.5 px-3 py-1.5 bg-[#D1FAE5] text-[#065F46] rounded-full text-xs font-semibold">
                                            <CheckCircle className="w-4 h-4" />
                                            Connected
                                        </span>
                                    ) : (
                                        <span className="flex items-center gap-1.5 px-3 py-1.5 bg-[#F3F4F6] text-[#6B7280] rounded-full text-xs font-semibold">
                                            <XCircle className="w-4 h-4" />
                                            Not Connected
                                        </span>
                                    )}
                                </div>
                            </div>

                            {/* Features */}
                            <div className="mb-4">
                                <div className="text-xs font-semibold text-[#6B7280] mb-2">KEY FEATURES</div>
                                <div className="flex flex-wrap gap-2">
                                    {integration.features.map((feature, index) => (
                                        <span
                                            key={index}
                                            className="px-2.5 py-1 bg-[#F7F8FA] border border-[#E5E7EB] rounded-full text-xs text-[#1A1A1A]"
                                        >
                                            {feature}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex gap-2">
                                {integration.connected ? (
                                    <>
                                        <button className="flex-1 px-4 py-2 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] transition-colors">
                                            Configure
                                        </button>
                                        <button className="flex-1 px-4 py-2 bg-[#FEE2E2] hover:bg-[#FECACA] text-[#EF4444] rounded-lg text-sm font-medium transition-colors">
                                            Disconnect
                                        </button>
                                    </>
                                ) : (
                                    <button
                                        className="flex-1 px-4 py-2 bg-[#10B981] hover:bg-[#059669] text-white rounded-lg text-sm font-medium transition-colors"
                                        style={{ backgroundColor: integration.color }}
                                    >
                                        Connect
                                    </button>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* API Settings */}
            <div className="grid grid-cols-2 gap-6">
                {/* API Keys */}
                <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
                    <h3 className="text-lg font-semibold text-[#1A1A1A] mb-4">API Keys</h3>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                Public API Key
                            </label>
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value="pk_live_51Hx..."
                                    readOnly
                                    className="flex-1 px-4 py-2.5 bg-[#F7F8FA] border border-[#E5E7EB] rounded-lg text-sm text-[#6B7280]"
                                />
                                <button className="px-4 py-2 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] transition-colors">
                                    Copy
                                </button>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                Secret API Key
                            </label>
                            <div className="flex gap-2">
                                <input
                                    type="password"
                                    value="sk_live_51Hx..."
                                    readOnly
                                    className="flex-1 px-4 py-2.5 bg-[#F7F8FA] border border-[#E5E7EB] rounded-lg text-sm text-[#6B7280]"
                                />
                                <button className="px-4 py-2 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] transition-colors">
                                    Show
                                </button>
                            </div>
                        </div>

                        <button className="w-full px-4 py-2 bg-[#1A1A1A] hover:bg-[#2D2D2D] text-white rounded-lg text-sm font-medium transition-colors">
                            Generate New Keys
                        </button>
                    </div>
                </div>

                {/* Webhooks */}
                <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
                    <h3 className="text-lg font-semibold text-[#1A1A1A] mb-4">Webhooks</h3>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                Webhook URL
                            </label>
                            <input
                                type="url"
                                placeholder="https://your-domain.com/webhook"
                                className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                Events to Subscribe
                            </label>
                            <div className="space-y-2">
                                {['event.created', 'registration.new', 'match.scheduled', 'winner.announced'].map((event) => (
                                    <label key={event} className="flex items-center gap-2">
                                        <input
                                            type="checkbox"
                                            className="w-4 h-4 text-[#10B981] bg-white border-[#E5E7EB] rounded focus:ring-[#10B981]"
                                        />
                                        <span className="text-sm text-[#1A1A1A]">{event}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <button className="w-full px-4 py-2 bg-[#10B981] hover:bg-[#059669] text-white rounded-lg text-sm font-medium transition-colors">
                            Add Webhook
                        </button>
                    </div>
                </div>
            </div>

            {/* Developer Documentation */}
            <div className="mt-6 bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] rounded-xl p-6 text-white">
                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="text-xl font-bold mb-2">Developer Documentation</h3>
                        <p className="text-sm opacity-90">
                            Learn how to integrate with our API and build custom solutions
                        </p>
                    </div>
                    <button className="px-6 py-3 bg-white text-[#3B82F6] rounded-lg text-sm font-semibold hover:bg-opacity-90 transition-all">
                        View Docs
                    </button>
                </div>
            </div>
        </div>
    );
}
