'use client';

import { useState } from 'react';
import { CheckCircle, Circle, Clock, Calendar, Target, TrendingUp, Download, Edit } from 'lucide-react';

const phases = [
    {
        id: 1,
        name: 'Pre-Event Phase',
        status: 'completed',
        startDate: '2025-10-01',
        endDate: '2025-10-31',
        progress: 100,
        milestones: [
            {
                id: 1,
                title: 'Event Planning & Concept',
                status: 'completed',
                dueDate: '2025-10-05',
                assignee: 'Admin Team',
                tasks: ['Define event objectives', 'Create event timeline', 'Budget allocation'],
            },
            {
                id: 2,
                title: 'Registration Portal Setup',
                status: 'completed',
                dueDate: '2025-10-15',
                assignee: 'Tech Team',
                tasks: ['Portal development', 'Payment gateway integration', 'Testing'],
            },
            {
                id: 3,
                title: 'Marketing Campaign Launch',
                status: 'completed',
                dueDate: '2025-10-20',
                assignee: 'Marketing Team',
                tasks: ['Poster design', 'Social media campaign', 'Email notifications'],
            },
        ],
    },
    {
        id: 2,
        name: 'Registration Phase',
        status: 'in-progress',
        startDate: '2025-11-01',
        endDate: '2025-11-15',
        progress: 65,
        milestones: [
            {
                id: 4,
                title: 'Early Bird Registration',
                status: 'completed',
                dueDate: '2025-11-05',
                assignee: 'Registration Team',
                tasks: ['Open registration', 'Monitor applications', 'Send confirmations'],
            },
            {
                id: 5,
                title: 'Regular Registration',
                status: 'in-progress',
                dueDate: '2025-11-12',
                assignee: 'Registration Team',
                tasks: ['Process applications', 'Handle payments', 'Update capacity'],
            },
            {
                id: 6,
                title: 'Registration Closure',
                status: 'pending',
                dueDate: '2025-11-15',
                assignee: 'Registration Team',
                tasks: ['Close registration', 'Final participant list', 'Send pre-event info'],
            },
        ],
    },
    {
        id: 3,
        name: 'Event Preparation',
        status: 'pending',
        startDate: '2025-11-16',
        endDate: '2025-11-24',
        progress: 20,
        milestones: [
            {
                id: 7,
                title: 'Venue Setup & Logistics',
                status: 'pending',
                dueDate: '2025-11-18',
                assignee: 'Logistics Team',
                tasks: ['Book venues', 'Arrange equipment', 'Seating arrangements'],
            },
            {
                id: 8,
                title: 'Volunteer Training',
                status: 'pending',
                dueDate: '2025-11-20',
                assignee: 'Coordinator Team',
                tasks: ['Recruit volunteers', 'Conduct training', 'Assign responsibilities'],
            },
            {
                id: 9,
                title: 'Final Preparations',
                status: 'pending',
                dueDate: '2025-11-24',
                assignee: 'All Teams',
                tasks: ['Equipment testing', 'Dry run', 'Emergency protocols'],
            },
        ],
    },
    {
        id: 4,
        name: 'Event Execution',
        status: 'pending',
        startDate: '2025-11-25',
        endDate: '2025-11-28',
        progress: 0,
        milestones: [
            {
                id: 10,
                title: 'Day 1 - Workshops',
                status: 'pending',
                dueDate: '2025-11-25',
                assignee: 'Event Team',
                tasks: ['Registration desk', 'Workshop sessions', 'Live updates'],
            },
            {
                id: 11,
                title: 'Day 2 - Competitions',
                status: 'pending',
                dueDate: '2025-11-26',
                assignee: 'Event Team',
                tasks: ['Competition management', 'Judging coordination', 'Live scoring'],
            },
            {
                id: 12,
                title: 'Day 3 - Finals & Prize Distribution',
                status: 'pending',
                dueDate: '2025-11-28',
                assignee: 'Event Team',
                tasks: ['Final rounds', 'Winner announcement', 'Certificate distribution'],
            },
        ],
    },
    {
        id: 5,
        name: 'Post-Event Phase',
        status: 'pending',
        startDate: '2025-11-29',
        endDate: '2025-12-10',
        progress: 0,
        milestones: [
            {
                id: 13,
                title: 'Feedback Collection',
                status: 'pending',
                dueDate: '2025-12-02',
                assignee: 'Admin Team',
                tasks: ['Send feedback forms', 'Collect responses', 'Analyze data'],
            },
            {
                id: 14,
                title: 'Content Publication',
                status: 'pending',
                dueDate: '2025-12-05',
                assignee: 'Media Team',
                tasks: ['Upload photos', 'Publish highlights', 'Winner announcements'],
            },
            {
                id: 15,
                title: 'Final Report',
                status: 'pending',
                dueDate: '2025-12-10',
                assignee: 'Admin Team',
                tasks: ['Compile report', 'Budget review', 'Archive documentation'],
            },
        ],
    },
];

export default function TimelineRoadmapPage() {
    const [expandedPhase, setExpandedPhase] = useState<number | null>(2);

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'completed':
                return '#10B981';
            case 'in-progress':
                return '#3B82F6';
            case 'pending':
                return '#9CA3AF';
            default:
                return '#6B7280';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'completed':
                return <CheckCircle className="w-6 h-6 text-white" />;
            case 'in-progress':
                return <Clock className="w-6 h-6 text-white" />;
            default:
                return <Circle className="w-6 h-6 text-white" />;
        }
    };

    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-3">
                    <span>Dashboard</span>
                    <span>›</span>
                    <span>Schedule & Roadmap</span>
                    <span>›</span>
                    <span className="text-[#1A1A1A] font-medium">Timeline & Roadmap</span>
                </div>

                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-[28px] font-semibold text-[#1A1A1A] mb-2">Event Timeline & Roadmap</h1>
                        <p className="text-sm text-[#6B7280]">Track festival progress and upcoming milestones</p>
                    </div>

                    <div className="flex items-center gap-3">
                        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] hover:bg-[#F7F8FA] transition-colors">
                            <Download className="w-4 h-4" />
                            Export Roadmap
                        </button>
                        <button className="flex items-center gap-2 px-5 py-3 bg-[#1A1A1A] text-white rounded-lg text-sm font-medium hover:bg-[#2D2D2D] transition-colors">
                            <Edit className="w-5 h-5" />
                            Edit Roadmap
                        </button>
                    </div>
                </div>

                {/* Progress Overview */}
                <div className="grid grid-cols-4 gap-4 mb-8">
                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-10 h-10 bg-[#D1FAE5] rounded-lg flex items-center justify-center">
                                <CheckCircle className="w-5 h-5 text-[#10B981]" />
                            </div>
                            <div>
                                <div className="text-sm text-[#6B7280]">Completed</div>
                                <div className="text-xl font-semibold text-[#1A1A1A]">
                                    {phases.filter(p => p.status === 'completed').length}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-10 h-10 bg-[#DBEAFE] rounded-lg flex items-center justify-center">
                                <Clock className="w-5 h-5 text-[#3B82F6]" />
                            </div>
                            <div>
                                <div className="text-sm text-[#6B7280]">In Progress</div>
                                <div className="text-xl font-semibold text-[#1A1A1A]">
                                    {phases.filter(p => p.status === 'in-progress').length}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-10 h-10 bg-[#F3F4F6] rounded-lg flex items-center justify-center">
                                <Circle className="w-5 h-5 text-[#9CA3AF]" />
                            </div>
                            <div>
                                <div className="text-sm text-[#6B7280]">Pending</div>
                                <div className="text-xl font-semibold text-[#1A1A1A]">
                                    {phases.filter(p => p.status === 'pending').length}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-10 h-10 bg-[#FEF3C7] rounded-lg flex items-center justify-center">
                                <TrendingUp className="w-5 h-5 text-[#F59E0B]" />
                            </div>
                            <div>
                                <div className="text-sm text-[#6B7280]">Overall Progress</div>
                                <div className="text-xl font-semibold text-[#1A1A1A]">
                                    {Math.round(phases.reduce((sum, p) => sum + p.progress, 0) / phases.length)}%
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Timeline */}
            <div className="relative">
                {/* Vertical Line */}
                <div className="absolute left-12 top-0 bottom-0 w-0.5 bg-[#E5E7EB]" />

                {/* Phases */}
                <div className="space-y-6">
                    {phases.map((phase, phaseIndex) => (
                        <div key={phase.id} className="relative">
                            {/* Phase Header */}
                            <div className="flex items-start gap-6">
                                {/* Icon */}
                                <div
                                    className="relative z-10 w-24 h-24 rounded-2xl flex items-center justify-center shadow-lg"
                                    style={{ backgroundColor: getStatusColor(phase.status) }}
                                >
                                    {getStatusIcon(phase.status)}
                                </div>

                                {/* Phase Card */}
                                <div className="flex-1">
                                    <div
                                        className={`bg-white rounded-xl border-2 overflow-hidden transition-all ${expandedPhase === phase.id ? 'border-[#1A1A1A] shadow-lg' : 'border-[#E5E7EB]'
                                            }`}
                                    >
                                        {/* Phase Header */}
                                        <div
                                            className="p-6 cursor-pointer hover:bg-[#F7F8FA] transition-colors"
                                            onClick={() => setExpandedPhase(expandedPhase === phase.id ? null : phase.id)}
                                        >
                                            <div className="flex items-center justify-between mb-4">
                                                <div>
                                                    <div className="flex items-center gap-3 mb-2">
                                                        <h3 className="text-xl font-bold text-[#1A1A1A]">
                                                            Phase {phaseIndex + 1}: {phase.name}
                                                        </h3>
                                                        <span
                                                            className="px-3 py-1 rounded-full text-xs font-semibold text-white capitalize"
                                                            style={{ backgroundColor: getStatusColor(phase.status) }}
                                                        >
                                                            {phase.status.replace('-', ' ')}
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center gap-4 text-sm text-[#6B7280]">
                                                        <div className="flex items-center gap-2">
                                                            <Calendar className="w-4 h-4" />
                                                            <span>
                                                                {new Date(phase.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                                                {' - '}
                                                                {new Date(phase.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                                            </span>
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            <Target className="w-4 h-4" />
                                                            <span>{phase.milestones.length} Milestones</span>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="text-right">
                                                    <div className="text-3xl font-bold text-[#1A1A1A] mb-1">
                                                        {phase.progress}%
                                                    </div>
                                                    <div className="text-xs text-[#6B7280]">Complete</div>
                                                </div>
                                            </div>

                                            {/* Progress Bar */}
                                            <div className="h-3 bg-[#F3F4F6] rounded-full overflow-hidden">
                                                <div
                                                    className="h-full rounded-full transition-all duration-500"
                                                    style={{
                                                        width: `${phase.progress}%`,
                                                        backgroundColor: getStatusColor(phase.status),
                                                    }}
                                                />
                                            </div>
                                        </div>

                                        {/* Expanded Milestones */}
                                        {expandedPhase === phase.id && (
                                            <div className="border-t border-[#E5E7EB] p-6 bg-[#FAFAFA]">
                                                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-4">
                                                    Milestones & Tasks
                                                </h4>
                                                <div className="space-y-4">
                                                    {phase.milestones.map((milestone) => (
                                                        <div
                                                            key={milestone.id}
                                                            className="bg-white rounded-lg border border-[#E5E7EB] p-4"
                                                        >
                                                            <div className="flex items-start justify-between mb-3">
                                                                <div className="flex-1">
                                                                    <div className="flex items-center gap-3 mb-2">
                                                                        <div
                                                                            className="w-8 h-8 rounded-full flex items-center justify-center"
                                                                            style={{ backgroundColor: `${getStatusColor(milestone.status)}20` }}
                                                                        >
                                                                            {milestone.status === 'completed' ? (
                                                                                <CheckCircle className="w-4 h-4" style={{ color: getStatusColor(milestone.status) }} />
                                                                            ) : milestone.status === 'in-progress' ? (
                                                                                <Clock className="w-4 h-4" style={{ color: getStatusColor(milestone.status) }} />
                                                                            ) : (
                                                                                <Circle className="w-4 h-4" style={{ color: getStatusColor(milestone.status) }} />
                                                                            )}
                                                                        </div>
                                                                        <h5 className="text-base font-semibold text-[#1A1A1A]">
                                                                            {milestone.title}
                                                                        </h5>
                                                                    </div>
                                                                    <div className="flex items-center gap-4 text-sm text-[#6B7280] ml-11">
                                                                        <span>Due: {new Date(milestone.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                                                                        <span>•</span>
                                                                        <span>Assignee: {milestone.assignee}</span>
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            {/* Tasks */}
                                                            <ul className="ml-11 space-y-1">
                                                                {milestone.tasks.map((task, index) => (
                                                                    <li key={index} className="flex items-center gap-2 text-sm text-[#6B7280]">
                                                                        <div className="w-1.5 h-1.5 bg-[#6B7280] rounded-full" />
                                                                        <span>{task}</span>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
