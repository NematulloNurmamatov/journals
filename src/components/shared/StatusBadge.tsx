"use client";

import React from 'react';
import { StageStatus } from '@/types';

interface StatusBadgeProps {
    stage: number;
    status: number;
    className?: string;
}

const STAGE_COLORS = {
    bg: 'bg-gray-light',
    text: 'text-primary-blue',
    border: 'border-gray-light',
    dot: 'bg-primary-blue',
};

const getStageInfo = (stage: number) => {
    switch (stage) {
        case 10:
            return {
                name: 'Texnik ekspertiza',
                colors: STAGE_COLORS,
            };
        case 20:
            return {
                name: 'Taqriz bosqichi',
                colors: STAGE_COLORS,
            };
        case 30:
            return {
                name: 'To\'lov bosqichi',
                colors: STAGE_COLORS,
            };
        case 40:
            return {
                name: 'Yakuniy bosqich',
                colors: STAGE_COLORS,
            };
        default:
            return {
                name: 'Noma\'lum',
                colors: STAGE_COLORS,
            };
    }
};

const STATUS_COLORS: { [key: number]: string } = {
  [StageStatus.Pending]: "bg-orange-500",
  [StageStatus.Completed]: "bg-green-500",
  [StageStatus.Rejected]: "bg-red-500",
};

const getStatusInfo = (status: number) => {
    switch (status) {
        case StageStatus.Pending:
            return { label: 'Jarayonda', pulse: true };
        case StageStatus.Completed:
            return { label: 'Tasdiqlandi', pulse: false };
        case StageStatus.Rejected:
            return { label: 'Rad etildi', pulse: false };
        default:
            return { label: 'Jarayonda', pulse: true };
    }
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({
    stage,
    status,
    className = '',
}) => {
    const stageInfo = getStageInfo(stage);
    const statusInfo = getStatusInfo(status);
    const statusBg = STATUS_COLORS[status] ?? "bg-gray-500";

    return (
        <div
            className={`flex items-center justify-between px-2 py-1 gap-2 rounded-md border ${stageInfo.colors.bg} ${stageInfo.colors.text} ${stageInfo.colors.border} ${className}`}
        >
            <div className="flex">
                <span className="text-sm font-normal">{stageInfo.name}</span>
            </div>
            <div
                className={`flex items-center gap-1 px-2 py-1 rounded-md ${statusBg}`}
            >
                <div
                    className={`w-1 h-1 rounded-md bg-white ${statusInfo.pulse ? 'animate-pulse' : ''
                        }`}
                />
                <span className="text-sm text-white font-normal">
                    {statusInfo.label}
                </span>
            </div>
        </div>
    );
};

