"use client";

import { useMemo } from 'react';
import {
    CheckCircle2,
    XCircle,
    FileText,
    XOctagon,
    Clock,
    MessageSquareQuote,
    CreditCard,
    FileCheck,
    LucideIcon
} from 'lucide-react';

interface Stage {
    id: string;
    title: string;
    description: string;
    icon: LucideIcon;
    status: 'pending' | 'in_progress' | 'rejected' | 'approved';
}

interface ApplicationStagesProps {
    currentStage: string;
    onStageChange: (id: string) => void;
}

export function ApplicationStages({ currentStage, onStageChange }: ApplicationStagesProps) {
    const stages: Stage[] = useMemo(() => [
        {
            id: 'application-info',
            title: "Ariza ma'lumoti",
            description: "1-bosqich",
            icon: FileText,
            status: 'approved',
        },
        {
            id: 'technical-review',
            title: "Texnik ekspertiza",
            description: "2-bosqich",
            icon: XOctagon,
            status: 'approved',
        },
        {
            id: 'plagiarism-check',
            title: "Plagiatga tekshirish",
            description: "3-bosqich",
            icon: Clock,
            status: 'in_progress',
        },
        {
            id: 'review-stage',
            title: "Taqriz bosqichi",
            description: "4-bosqich",
            icon: MessageSquareQuote,
            status: 'rejected',
        },
        {
            id: 'payment-stage',
            title: "To'lov bosqichi",
            description: "5-bosqich",
            icon: CreditCard,
            status: 'approved',
        },
        {
            id: 'final-stage',
            title: "Yakuniy bosqich",
            description: "2nd label",
            icon: FileCheck,
            status: 'pending',
        },
    ], []);

    return (
        <div className="w-full border-b overflow-x-auto">
            <div className="flex min-w-max md:min-w-0">
                {stages.map((stage) => {
                    let Icon = stage.icon;
                    const isActive = currentStage === stage.id;

                    let statusColor = 'text-zinc-500';

                    switch (stage.status) {
                        case 'in_progress':
                            statusColor = 'text-blue-500';
                            Icon = Clock;
                            break;
                        case 'approved':
                            statusColor = 'text-green-500';
                            Icon = CheckCircle2;
                            break;
                        case 'rejected':
                            statusColor = 'text-red-500';
                            Icon = XCircle;
                            break;
                        case 'pending':
                        default:
                            statusColor = 'text-zinc-400';
                            break;
                    }

                    const isLocked = stage.status === 'pending' && !isActive;

                    return (
                        <div
                            key={stage.id}
                            onClick={() => !isLocked && onStageChange(stage.id)}
                            className={`
                                flex flex-col gap-1 px-4 py-4 border-b-2 transition-colors flex-1
                                ${isActive ? 'border-brand bg-brand-foreground' : 'border-transparent'}
                                ${isLocked ? 'opacity-50 cursor-not-allowed bg-zinc-50' : 'cursor-pointer hover:bg-zinc-50'}
                                ${!isActive && !isLocked ? 'hover:bg-zinc-50' : ''}
                            `}
                        >
                            <div className="flex items-center justify-between gap-2">
                                <span className={`font-medium text-base whitespace-nowrap ${statusColor}`}>
                                    {stage.title}
                                </span>
                                <Icon className={`w-6 h-6 shrink-0 ${statusColor} ${stage.status === 'in_progress' ? '' : ''}`} />
                            </div>
                            <div className="flex items-center justify-between mt-1">
                                <span className="text-sm text-zinc-400 whitespace-nowrap">
                                    {stage.description}
                                </span>
                                {/* Status textcha */}
                                {stage.id !== 'application-info' && (
                                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full border ${stage.status === 'in_progress' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                                        stage.status === 'approved' ? 'bg-green-50 text-green-600 border-green-100' :
                                            stage.status === 'rejected' ? 'bg-red-50 text-red-600 border-red-100' :
                                                'bg-zinc-100 text-zinc-500 border-zinc-200'
                                        }`}>
                                        {stage.status === 'in_progress' ? 'Jarayonda' :
                                            stage.status === 'approved' ? 'Tasdiqlandi' :
                                                stage.status === 'rejected' ? 'Rad etildi' : 'Kutilmoqda'}
                                    </span>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
