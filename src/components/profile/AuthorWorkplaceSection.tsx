"use client";

import React, { useState } from 'react';
import { Alert } from 'antd';
import Image from 'next/image';
import avatar from '@/assets/image/icon/avatar.svg';
import { useUserProfile } from '@/lib/api';
import { GradientButton, WorkplaceModal } from '@/components';
import { InfoIcon, PlusIcon } from 'lucide-react';

interface AuthorWorkplaceSectionProps {
    onSuccess?: () => void;
}

export const AuthorWorkplaceSection: React.FC<AuthorWorkplaceSectionProps> = ({
    onSuccess,
}) => {
    const {
        data: mainAuthor,
        isLoading: isLoadingAuthor,
        refetch,
    } = useUserProfile();
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleAddClick = () => {
        setIsModalOpen(true);
    };

    const handleEditClick = () => {
        setIsModalOpen(true);
    };

    const handleSuccess = () => {
        setIsModalOpen(false);
        refetch();
        if (onSuccess) {
            onSuccess();
        }
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
    };

    const organizationName =
        mainAuthor?.data?.job?.organization_name || undefined;
    const positionName = mainAuthor?.data?.job?.position_name || undefined;
    const hasWorkplace = organizationName && positionName;

    if (isLoadingAuthor) {
        return (
            <div className="w-full">
                <div className="text-sm text-gray-500">

                </div>
            </div>
        );
    }

    return (
        <>
            {hasWorkplace ? (
                <div className="max-w-[820px]">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-2 border border-blue bg-blue/10 p-4 rounded">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <Image src={avatar} alt="avatar" width={32} height={32} />
                                <div>
                                    <div className="text-base font-medium text-black">
                                        {mainAuthor?.data?.full_name}
                                    </div>
                                    <div className="text-base text-gray-light-6 font-normal">
                                        Science ID: {' '}
                                        <span className="text-black font-medium">
                                            {mainAuthor?.data?.science_id}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col gap-2 max-w-[320px] mt-2 sm:mt-0">
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-gray-light-6 font-normal">
                                    Tashkilot:
                                </span>
                                <span className="text-sm text-gray-light-6 line-clamp-1 font-medium">
                                    {organizationName}
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-gray-light-6 font-normal">
                                    Lavozasi:
                                </span>
                                <div className="flex items-center justify-between gap-2 w-full min-w-0">
                                    <span className="text-sm text-gray-light-6 line-clamp-1 font-medium">
                                        {positionName}
                                    </span>
                                    <button
                                        type="button"
                                        className="text-sm underline text-blue cursor-pointer"
                                        onClick={handleEditClick}
                                    >
                                        Tahrirlash
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="bg-yellow-light border rounded-lg">
                    <Alert
                        title={<div className="text-primary font-semibold text-lg">Eslatma</div>}
                        description={
                            <div>
                                <p className="mb-4 text-sm text-gray-foreground font-medium">
                                    Iltimos tashkilot va lavozim ma’lumotlarini kiriting. Ushbu ma’lumotlar maqola topshirishda muallif haqida rasmiy ma’lumot sifatida ko‘rsatiladi. Masalan: Toshkent davlat transport universiteti (Katta ilmiy xodim, Dotsent, Tadqiqotchi, O‘qituvchi, Talaba...)
                                </p>
                                <GradientButton
                                    type="button"
                                    onClick={handleAddClick}
                                    rightIcon={<PlusIcon />}
                                >
                                    Tashkilot qo‘shish
                                </GradientButton>
                            </div>
                        }
                        type="warning"
                        icon={
                            <InfoIcon size={32} className="text-white bg-primary rounded-full" />
                        }
                        showIcon
                        className="mb-4"
                    />
                </div>
            )}

            <WorkplaceModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                onSuccess={handleSuccess}
                refetch={refetch}
            />
        </>
    );
};
