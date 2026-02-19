"use client";

import { ProfilePageTitle } from '@/components/layouts/profile/profile-page-title';
import { useState } from 'react';
import { useParams } from 'next/navigation';
import {
    ApplicationStages,
    ApplicationInfoStage,
    TechnicalExpertStage,
    ReviewStage,
    PaymentStage,
    FinalStage,
    PlagiarismCheckStage
} from './components';

export function MyApplicationDetail() {
    const { id } = useParams();
    const [currentStage, setCurrentStage] = useState('application-info');

    console.log(id);

    const renderStageComponent = () => {
        switch (currentStage) {
            case 'application-info':
                return <ApplicationInfoStage />;
            case 'technical-review':
                return <TechnicalExpertStage />;
            case 'plagiarism-check':
                return <PlagiarismCheckStage />;
            case 'review-stage':
                return <ReviewStage />;
            case 'payment-stage':
                return <PaymentStage />;
            case 'final-stage':
                return <FinalStage />;
            default:
                return <ApplicationInfoStage />;
        }
    };

    return (
        <div className="space-y-5 py-4">
            <ProfilePageTitle title={`Ariza ma'lumotlari`} showBackButton />

            <div className="space-y-5">
                <ApplicationStages currentStage={currentStage} onStageChange={setCurrentStage} />

                <div>
                    {renderStageComponent()}
                </div>
            </div>
        </div>
    );
}
