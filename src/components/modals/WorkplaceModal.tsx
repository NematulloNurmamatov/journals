'use client';

import React, {
    useState,
    useRef,
    useCallback,
} from 'react';
import { Modal, Input, Button, Spin, message } from 'antd';
import { LoadingOutlined } from '@ant-design/icons';
import trueIcon from '@/assets/image/icon/true.svg';
import searchIcon from '@/assets/image/icon/search-normal.svg';
import { useCreateOrganizationQuery, useOrganizationQuery } from '@/lib/api';
import Image from 'next/image';

interface WorkplaceModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
    refetch: () => void;
}

const WorkplaceModal: React.FC<WorkplaceModalProps> = ({
    isOpen,
    onClose,
    onSuccess,
    refetch,
}) => {
    const {
        resData: organizations,
        setName,
        isLoading: isLoadingOrganizations,
        isFetching,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
    } = useOrganizationQuery();

    const { mutate: createOrganization, isPending: isCreating } =
        useCreateOrganizationQuery();

    const [selectedOrganizationId, setSelectedOrganizationId] = useState<
        number | null
    >(null);
    const [position, setPosition] = useState<string>('');
    const [searchTerm, setSearchTerm] = useState<string>('');

    const listContainerRef = useRef<HTMLDivElement>(null);

    const handleSave = () => {
        if (selectedOrganizationId && position.trim()) {
            createOrganization(
                {
                    organization_id: selectedOrganizationId,
                    position_name: position.trim(),
                },
                {
                    onSuccess: () => {
                        message.success('Muvaffaqiyatli saqlandi');
                        handleClose();
                        onSuccess();
                        refetch();
                    },
                    onError: (
                        error: Error & {
                            response?: { data?: { message?: string } };
                        }
                    ) => {
                        message.error(
                            error?.response?.data?.message ||
                            'Xatolik yuz berdi'
                        );
                    },
                }
            );
        }
    };

    const handleClose = () => {
        onClose();
        setSelectedOrganizationId(null);
        setPosition('');
        setSearchTerm('');
    };

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSearchTerm(value);
        setName(value);
    };

    const handleScroll = useCallback(
        (e: React.UIEvent<HTMLDivElement>) => {
            const target = e.currentTarget;
            const bottom =
                target.scrollHeight - target.scrollTop <=
                target.clientHeight + 50;

            if (bottom && hasNextPage && !isFetchingNextPage) {
                fetchNextPage();
            }
        },
        [hasNextPage, isFetchingNextPage, fetchNextPage]
    );

    const selectedOrganization = organizations.find(
        (org) => org.id === selectedOrganizationId
    );

    const isDataLoading = isLoadingOrganizations || isFetching;

    return (
        <Modal
            title="Ish joyi"
            open={isOpen}
            onCancel={handleClose}
            width={600}
            footer={[
                <Button
                    key="submit"
                    type="primary"
                    onClick={handleSave}
                    disabled={
                        !selectedOrganizationId ||
                        !position.trim() ||
                        isCreating
                    }
                    loading={isCreating}
                    className="w-full bg-bright-blue hover:bg-bright-blue"
                    size="large"
                >
                    {isCreating ? 'Saqlash' : 'Saqlash'}
                </Button>,
            ]}
        >
            <div className="mb-6 border border-gray-200 p-3 rounded">
                <Input
                    placeholder="Ish joyini qidirish"
                    value={searchTerm}
                    onChange={handleSearch}
                    prefix={
                        <Image
                            src={searchIcon}
                            alt="search"
                            className="w-4 h-4"
                        />
                    }
                    suffix={
                        isDataLoading ? (
                            <Spin
                                indicator={
                                    <LoadingOutlined
                                        style={{ fontSize: 16 }}
                                        spin
                                    />
                                }
                            />
                        ) : null
                    }
                    size="large"
                    className="rounded"
                    disabled={isCreating}
                />

                <div
                    ref={listContainerRef}
                    onScroll={handleScroll}
                    className="mt-3 h-[300px] md:h-[500px] overflow-y-auto"
                >
                    {isLoadingOrganizations ? (
                        <div className="flex justify-center items-center py-8">
                            <Spin
                                indicator={
                                    <LoadingOutlined
                                        style={{ fontSize: 24 }}
                                        spin
                                    />
                                }
                            />
                        </div>
                    ) : organizations.length === 0 ? (
                        <div className="text-center py-6 text-gray-500">
                            {searchTerm
                                ? "Ma'lumot topilmadi"
                                : 'Ish joyi topilmadi'}
                        </div>
                    ) : (
                        <>
                            <div className="space-y-0">
                                {organizations.map((org) => (
                                    <div
                                        key={org.id}
                                        onClick={() =>
                                            !isCreating &&
                                            setSelectedOrganizationId(org.id)
                                        }
                                        className={`cursor-pointer hover:bg-gray-50 transition-colors px-3 ${selectedOrganizationId === org.id
                                            ? 'text-blue bg-blue-50'
                                            : ''
                                            } ${isCreating
                                                ? 'opacity-50 cursor-not-allowed'
                                                : ''
                                            }`}
                                        style={{
                                            border: 'none',
                                            padding: '12px',
                                        }}
                                    >
                                        <div className="flex items-center justify-between w-full">
                                            <span className="text-sm">
                                                {org.name}
                                            </span>
                                            {selectedOrganizationId ===
                                                org.id && (
                                                    <Image
                                                        src={trueIcon}
                                                        alt="selected"
                                                        className="w-5 h-5"
                                                    />
                                                )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                            {isFetchingNextPage && (
                                <div className="flex justify-center items-center py-4">
                                    <Spin
                                        indicator={
                                            <LoadingOutlined
                                                style={{ fontSize: 20 }}
                                                spin
                                            />
                                        }
                                    />
                                    <span className="ml-2 text-sm text-gray-500">
                                        Yuklanmoqda...
                                    </span>
                                </div>
                            )}
                            {!hasNextPage && organizations.length > 10 && (
                                <div className="text-center py-3 text-xs text-gray-400">
                                    Barcha ma&apos;lumotlar yuklandi
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Lavozasi
                    <span className="text-red-500 ml-1">*</span>
                </label>
                <Input
                    placeholder="Lavozasi"
                    value={position}
                    onChange={(e) => setPosition(e.target.value)}
                    size="large"
                    className="rounded"
                    disabled={isCreating}
                    maxLength={100}
                />
                {selectedOrganization && (
                    <div className="mt-2 text-xs text-gray-500">
                        Tanlangan: <strong>{selectedOrganization.name}</strong>
                    </div>
                )}
            </div>
        </Modal>
    );
};

export default WorkplaceModal;
