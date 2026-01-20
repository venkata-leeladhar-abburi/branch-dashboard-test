'use client';

import { useState } from 'react';
import { CheckCircle, XCircle, Eye, Clock, AlertCircle } from 'lucide-react';

const pendingRegistrations = [
    {
        id: 'REG003',
        studentName: 'Abram Bergson',
        rollNumber: 'CS2022078',
        branch: 'CSE',
        year: 'II',
        email: 'abram.b@university.edu',
        phone: '+1 234-567-8903',
        eventName: 'Tech Quiz Competition',
        eventCategory: 'Quizzes',
        categoryColor: '#F59E0B',
        registrationDate: '2025-11-03T09:15:00',
        waitingDays: 3,
        formResponses: {
            'Why do you want to participate?': 'I am passionate about technology and want to test my knowledge',
            'Previous quiz experience': 'Participated in 2 inter-college quizzes',
            'Team preference': 'Individual',
        },
        eligibility: 'Eligible',
    },
    {
        id: 'REG007',
        studentName: 'Emily Rodriguez',
        rollNumber: 'CS2023045',
        branch: 'CSE',
        year: 'I',
        email: 'emily.r@university.edu',
        phone: '+1 234-567-8907',
        eventName: 'AI/ML Workshop',
        eventCategory: 'Workshops',
        categoryColor: '#8B5CF6',
        registrationDate: '2025-11-02T14:30:00',
        waitingDays: 4,
        formResponses: {
            'Programming experience': 'Python, Java - 1 year',
            'Laptop availability': 'Yes, own laptop',
            'Prior ML knowledge': 'Basic understanding from online courses',
        },
        eligibility: 'Eligible',
    },
    {
        id: 'REG008',
        studentName: 'James Wilson',
        rollNumber: 'CS2021067',
        branch: 'CSE',
        year: 'III',
        email: 'james.w@university.edu',
        phone: '+1 234-567-8908',
        eventName: 'Hackathon 2025',
        eventCategory: 'Hackathons',
        categoryColor: '#EF4444',
        registrationDate: '2025-11-01T11:00:00',
        waitingDays: 5,
        formResponses: {
            'Team name': 'Code Warriors',
            'Team members': 'James Wilson, Alex Brown, Sara Lee',
            'Project idea': 'AI-powered study assistant',
            'Tech stack': 'React, Node.js, Python, TensorFlow',
        },
        eligibility: 'Eligible',
    },
    {
        id: 'REG009',
        studentName: 'Olivia Martinez',
        rollNumber: 'CS2024012',
        branch: 'CSE',
        year: 'I',
        email: 'olivia.m@university.edu',
        phone: '+1 234-567-8909',
        eventName: 'Robotics Challenge',
        eventCategory: 'Technical',
        categoryColor: '#3B82F6',
        registrationDate: '2025-10-31T16:45:00',
        waitingDays: 6,
        formResponses: {
            'Robotics experience': 'School level robotics club',
            'Required components': 'Arduino, sensors available',
        },
        eligibility: 'Not Eligible - First year students not allowed',
    },
];

export default function PendingApprovalsPage() {
    const [selectedRegistration, setSelectedRegistration] = useState<any>(null);
    const [rejectionReason, setRejectionReason] = useState('');
    const [showRejectModal, setShowRejectModal] = useState(false);

    const handleApprove = (id: string) => {
        console.log('Approve registration:', id);
        // Handle approval logic
    };

    const handleReject = (id: string) => {
        setSelectedRegistration(pendingRegistrations.find(r => r.id === id));
        setShowRejectModal(true);
    };

    const confirmReject = () => {
        console.log('Reject registration:', selectedRegistration?.id, 'Reason:', rejectionReason);
        setShowRejectModal(false);
        setRejectionReason('');
        setSelectedRegistration(null);
    };

    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-3">
                    <span>Dashboard</span>
                    <span>›</span>
                    <span>Registrations</span>
                    <span>›</span>
                    <span className="text-[#1A1A1A] font-medium">Pending Approvals</span>
                </div>

                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-[28px] font-semibold text-[#1A1A1A] mb-2">Pending Approvals</h1>
                        <p className="text-sm text-[#6B7280]">Review and approve registration requests</p>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="px-4 py-2 bg-[#FEF3C7] border border-[#FDE68A] rounded-lg">
                            <div className="flex items-center gap-2">
                                <Clock className="w-5 h-5 text-[#F59E0B]" />
                                <div>
                                    <div className="text-sm font-semibold text-[#92400E]">
                                        {pendingRegistrations.length} Pending
                                    </div>
                                    <div className="text-xs text-[#92400E]">Requires your action</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Pending Registrations Cards */}
            <div className="space-y-4">
                {pendingRegistrations.map((reg) => (
                    <div
                        key={reg.id}
                        className="bg-white rounded-xl border border-[#E5E7EB] overflow-hidden hover:shadow-md transition-all"
                    >
                        <div className="p-6">
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-[#F7F8FA] rounded-full flex items-center justify-center">
                                        <span className="text-lg font-bold text-[#1A1A1A]">
                                            {reg.studentName.split(' ').map(n => n[0]).join('')}
                                        </span>
                                    </div>

                                    <div>
                                        <h3 className="text-lg font-semibold text-[#1A1A1A] mb-1">
                                            {reg.studentName}
                                        </h3>
                                        <div className="flex items-center gap-3 text-sm text-[#6B7280] mb-2">
                                            <span>{reg.rollNumber}</span>
                                            <span>•</span>
                                            <span>{reg.branch} - Year {reg.year}</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-sm text-[#6B7280]">
                                            <span>{reg.email}</span>
                                            <span>•</span>
                                            <span>{reg.phone}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="text-right">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Clock className="w-4 h-4 text-[#F59E0B]" />
                                        <span className="text-sm text-[#6B7280]">
                                            Waiting for {reg.waitingDays} days
                                        </span>
                                    </div>
                                    <div className="text-xs text-[#6B7280]">
                                        Registered: {new Date(reg.registrationDate).toLocaleDateString('en-US', {
                                            month: 'short',
                                            day: 'numeric',
                                            hour: '2-digit',
                                            minute: '2-digit',
                                        })}
                                    </div>
                                </div>
                            </div>

                            {/* Event Info */}
                            <div className="flex items-center gap-3 mb-4 pb-4 border-b border-[#E5E7EB]">
                                <div className="text-sm text-[#6B7280]">Applied for:</div>
                                <div className="flex items-center gap-2">
                                    <span className="text-sm font-semibold text-[#1A1A1A]">
                                        {reg.eventName}
                                    </span>
                                    <span
                                        className="px-2 py-0.5 rounded text-xs font-semibold text-white"
                                        style={{ backgroundColor: reg.categoryColor }}
                                    >
                                        {reg.eventCategory}
                                    </span>
                                </div>
                            </div>

                            {/* Form Responses */}
                            <div className="mb-4">
                                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-3">Registration Details</h4>
                                <div className="grid grid-cols-2 gap-4">
                                    {Object.entries(reg.formResponses).map(([question, answer]) => (
                                        <div key={question} className="p-3 bg-[#F7F8FA] rounded-lg">
                                            <div className="text-xs text-[#6B7280] mb-1">{question}</div>
                                            <div className="text-sm text-[#1A1A1A]">{answer}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Eligibility Status */}
                            <div className="mb-4">
                                {reg.eligibility === 'Eligible' ? (
                                    <div className="flex items-center gap-2 px-3 py-2 bg-[#D1FAE5] rounded-lg">
                                        <CheckCircle className="w-5 h-5 text-[#065F46]" />
                                        <span className="text-sm font-medium text-[#065F46]">
                                            Meets all eligibility criteria
                                        </span>
                                    </div>
                                ) : (
                                    <div className="flex items-center gap-2 px-3 py-2 bg-[#FEE2E2] rounded-lg">
                                        <AlertCircle className="w-5 h-5 text-[#991B1B]" />
                                        <span className="text-sm font-medium text-[#991B1B]">
                                            {reg.eligibility}
                                        </span>
                                    </div>
                                )}
                            </div>

                            {/* Actions */}
                            <div className="flex items-center gap-3">
                                <button
                                    onClick={() => handleApprove(reg.id)}
                                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-[#10B981] text-white rounded-lg text-sm font-medium hover:bg-[#059669] transition-colors"
                                >
                                    <CheckCircle className="w-5 h-5" />
                                    Approve Registration
                                </button>
                                <button
                                    onClick={() => handleReject(reg.id)}
                                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-white border-2 border-[#EF4444] text-[#EF4444] rounded-lg text-sm font-medium hover:bg-[#FEE2E2] transition-colors"
                                >
                                    <XCircle className="w-5 h-5" />
                                    Reject Registration
                                </button>
                                <button className="p-3 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg transition-colors">
                                    <Eye className="w-5 h-5 text-[#6B7280]" />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Rejection Modal */}
            {showRejectModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl max-w-md w-full p-6">
                        <h3 className="text-xl font-semibold text-[#1A1A1A] mb-4">
                            Reject Registration
                        </h3>
                        <p className="text-sm text-[#6B7280] mb-4">
                            Are you sure you want to reject the registration for <strong>{selectedRegistration?.studentName}</strong>?
                        </p>

                        <div className="mb-6">
                            <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                Rejection Reason <span className="text-[#EF4444]">*</span>
                            </label>
                            <select
                                value={rejectionReason}
                                onChange={(e) => setRejectionReason(e.target.value)}
                                className="w-full px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A] mb-3"
                            >
                                <option value="">Select a reason</option>
                                <option value="eligibility">Does not meet eligibility criteria</option>
                                <option value="full">Event capacity is full</option>
                                <option value="incomplete">Incomplete information</option>
                                <option value="duplicate">Duplicate registration</option>
                                <option value="other">Other reason</option>
                            </select>

                            {rejectionReason === 'other' && (
                                <textarea
                                    placeholder="Please specify the reason..."
                                    rows={3}
                                    className="w-full px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A] resize-none"
                                />
                            )}
                        </div>

                        <div className="flex gap-3">
                            <button
                                onClick={() => {
                                    setShowRejectModal(false);
                                    setRejectionReason('');
                                    setSelectedRegistration(null);
                                }}
                                className="flex-1 px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] hover:bg-[#F7F8FA] transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={confirmReject}
                                disabled={!rejectionReason}
                                className="flex-1 px-4 py-2.5 bg-[#EF4444] text-white rounded-lg text-sm font-medium hover:bg-[#DC2626] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Confirm Rejection
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
