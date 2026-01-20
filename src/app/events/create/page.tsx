'use client';

import { useState } from 'react';
import { ChevronLeft, Check } from 'lucide-react';
import { BasicDetailsStep } from '@/components/events/steps/BasicDetailsStep';
import { EventInformationStep } from '@/components/events/steps/EventInformationStep';
import { RegistrationSettingsStep } from '@/components/events/steps/RegistrationSettingsStep';
import { MediaAssetsStep } from '@/components/events/steps/MediaAssetsStep';
import { ReviewPublishStep } from '@/components/events/steps/ReviewPublishStep';
import { Toast } from '@/components/Toast';
import { ConfirmDialog } from '@/components/ConfirmDialog';
import { useToast } from '@/hooks/useToast';
import { useRouter } from 'next/navigation';

const steps = [
    { id: 1, name: 'Basic Details', component: BasicDetailsStep },
    { id: 2, name: 'Event Information', component: EventInformationStep },
    { id: 3, name: 'Registration Settings', component: RegistrationSettingsStep },
    { id: 4, name: 'Media & Assets', component: MediaAssetsStep },
    { id: 5, name: 'Review & Publish', component: ReviewPublishStep },
];

export default function CreateEventPage() {
    const [currentStep, setCurrentStep] = useState(1);
    const [eventData, setEventData] = useState({});
    const { toast, showToast, hideToast } = useToast();
    const [showConfirm, setShowConfirm] = useState(false);
    const router = useRouter();

    const CurrentStepComponent = steps[currentStep - 1].component;

    const nextStep = () => {
        if (currentStep < steps.length) {
            setCurrentStep(currentStep + 1);
            showToast('Progress saved', 'success');
        }
    };

    const previousStep = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handleSaveDraft = () => {
        showToast('Event saved as draft successfully', 'success');
    };

    const handlePublish = () => {
        setShowConfirm(true);
    };

    const confirmPublish = () => {
        setShowConfirm(false);
        showToast('Event published successfully! 🎉 Redirecting...', 'success');
        setTimeout(() => {
            router.push('/events');
        }, 2000);
    };

    return (
        <div className="min-h-screen bg-[#F7F8FA]">
            <div className="max-w-7xl mx-auto p-8">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-3">
                        <span>Dashboard</span>
                        <span>›</span>
                        <span>Events Management</span>
                        <span>›</span>
                        <span className="text-[#1A1A1A] font-medium">Create New Event</span>
                    </div>

                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => router.back()}
                            className="p-2 hover:bg-white rounded-lg border border-[#E5E7EB] transition-colors"
                        >
                            <ChevronLeft className="w-5 h-5 text-[#6B7280]" />
                        </button>
                        <h1 className="text-[28px] font-semibold text-[#1A1A1A]">Create New Event</h1>
                    </div>
                </div>

                {/* Progress Stepper */}
                <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 mb-6">
                    <div className="flex items-center justify-between">
                        {steps.map((step, index) => (
                            <div key={step.id} className="flex items-center flex-1">
                                <div className="flex items-center gap-3">
                                    <div
                                        className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm transition-all ${currentStep > step.id
                                                ? 'bg-[#10B981] text-white'
                                                : currentStep === step.id
                                                    ? 'bg-[#1A1A1A] text-white'
                                                    : 'bg-[#F7F8FA] text-[#6B7280] border-2 border-[#E5E7EB]'
                                            }`}
                                    >
                                        {currentStep > step.id ? <Check className="w-5 h-5" /> : step.id}
                                    </div>
                                    <div>
                                        <div
                                            className={`text-sm font-semibold ${currentStep >= step.id ? 'text-[#1A1A1A]' : 'text-[#6B7280]'
                                                }`}
                                        >
                                            {step.name}
                                        </div>
                                        <div className="text-xs text-[#9CA3AF]">Step {step.id} of {steps.length}</div>
                                    </div>
                                </div>
                                {index < steps.length - 1 && (
                                    <div className="flex-1 mx-4">
                                        <div
                                            className={`h-0.5 transition-all ${currentStep > step.id ? 'bg-[#10B981]' : 'bg-[#E5E7EB]'
                                                }`}
                                        ></div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Step Content */}
                <div className="bg-white rounded-xl border border-[#E5E7EB] p-8 mb-6">
                    <CurrentStepComponent
                        data={eventData}
                        updateData={(newData: any) => setEventData({ ...eventData, ...newData })}
                    />
                </div>

                {/* Navigation Buttons */}
                <div className="flex items-center justify-between">
                    <button
                        onClick={previousStep}
                        disabled={currentStep === 1}
                        className={`flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-medium transition-colors ${currentStep === 1
                                ? 'bg-[#F7F8FA] text-[#9CA3AF] cursor-not-allowed'
                                : 'bg-white border border-[#E5E7EB] text-[#1A1A1A] hover:bg-[#F7F8FA]'
                            }`}
                    >
                        <ChevronLeft className="w-4 h-4" />
                        Previous
                    </button>

                    <div className="flex items-center gap-3">
                        <button
                            onClick={handleSaveDraft}
                            className="px-6 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] hover:bg-[#F7F8FA] transition-colors"
                        >
                            Save as Draft
                        </button>

                        {currentStep < steps.length ? (
                            <button
                                onClick={nextStep}
                                className="px-6 py-3 bg-[#1A1A1A] text-white rounded-lg text-sm font-medium hover:bg-[#2D2D2D] transition-colors"
                            >
                                Continue
                            </button>
                        ) : (
                            <button
                                onClick={handlePublish}
                                className="px-6 py-3 bg-[#10B981] text-white rounded-lg text-sm font-medium hover:bg-[#059669] transition-colors"
                            >
                                Publish Event
                            </button>
                        )}
                    </div>
                </div>

                {/* Confirm Dialog */}
                <ConfirmDialog
                    isOpen={showConfirm}
                    onClose={() => setShowConfirm(false)}
                    onConfirm={confirmPublish}
                    title="Ready to Publish Your Event?"
                    message="Your event will be visible to all students and registrations will open immediately. Are you ready to publish?"
                    type="success"
                />

                {/* Toast Notifications */}
                {toast && <Toast {...toast} onClose={hideToast} />}
            </div>
        </div>
    );
}
