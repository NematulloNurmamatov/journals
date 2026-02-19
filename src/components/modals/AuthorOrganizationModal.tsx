'use client';

import React, {
    useState,
    useEffect,
    useRef,
    useCallback,
    UIEvent,
    ChangeEvent,
} from 'react';
import { Modal, Input, Button, Spin, message, Alert } from 'antd';
import { LoadingOutlined } from '@ant-design/icons';
import trueIcon from '@/assets/image/icon/true.svg';
import searchIcon from '@/assets/image/icon/search-normal.svg';
import { useOrganizationQuery } from '@/lib/api';
import { useAppDispatch } from '@/redux';
import { updateAuthorOrganization } from '@/redux';
import { useAuthorAffiliationMutate } from '@/lib/api';
import Image from 'next/image';

interface AuthorOrganizationModalProps {
    open: boolean;
    onCancel: () => void;
    authorId: number;
    authorName: string;
    authorScienceId: string;
    onComplete: () => void;
}

const AuthorOrganizationModal: React.FC<AuthorOrganizationModalProps> = ({
    open,
    onCancel,
    authorId,
    authorName,
    authorScienceId,
    onComplete,
}) => {
    const dispatch = useAppDispatch();
    const { mutate: createAuthorAffiliationMutate, isPending: isSaving } =
        useAuthorAffiliationMutate();
    const {
        resData: organizations,
        setName,
        isLoading: isLoadingOrganizations,
        isFetching,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
    } = useOrganizationQuery();

    const [selectedOrganizationId, setSelectedOrganizationId] = useState<
        number | null
    >(null);
    const [positionName, setPositionName] = useState('');
    const [searchTerm, setSearchTerm] = useState('');

    const listContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (open) {
            setSelectedOrganizationId(null);
            setPositionName('');
            setSearchTerm('');
        }
    }, [open]);

    const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSearchTerm(value);
        setName(value);
    };

    const handleScroll = useCallback(
        (e: UIEvent<HTMLDivElement>) => {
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

    const handleSave = () => {
        if (!selectedOrganizationId) {
            message.warning('Select an organization');
            return;
        }

        if (!positionName.trim()) {
            message.warning('Enter a position');
            return;
        }

        const selectedOrg = organizations.find(
            (org) => org.id === selectedOrganizationId
        );

        if (selectedOrg) {
            createAuthorAffiliationMutate(
                {
                    author_id: authorId,
                    organization_id: selectedOrg.id,
                    position_name: positionName.trim(),
                },
                {
                    onSuccess: (response) => {
                        dispatch(
                            updateAuthorOrganization({
                                authorId,
                                organization: {
                                    id: selectedOrg.id,
                                    name: selectedOrg.name,
                                },
                                position_name: positionName.trim(),
                                affiliation_id: response?.data?.id,
                            })
                        );
                        message.success('Author affiliation created successfully');
                        onComplete();
                    },
                    onError: (error) => {
                        console.error(
                            'Error creating author affiliation:',
                            error
                        );
                        message.error('Error creating author affiliation');
                    },
                }
            );
        }
    };

    const handleClose = () => {
        onCancel();
        setSelectedOrganizationId(null);
        setPositionName('');
        setSearchTerm('');
    };

    const isDataLoading = isLoadingOrganizations || isFetching;

    return (
        <Modal
            title="Ish joyi va lavozimni kiriting"
            open={open}
            onCancel={handleClose}
            width={600}
            footer={null}
            closeIcon={
                <span className="text-2xl text-gray-600 hover:text-gray-800">
                    ×
                </span>
            }
        >
            <div className="mb-6">
                <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-lg">
                    <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
                        <span className="text-gray-500 text-xl">👤</span>
                    </div>
                    <div>
                        <div className="font-semibold text-gray-900 text-base">
                            {authorName}
                        </div>
                        <div className="text-sm text-gray-600">
                            Science ID: {authorScienceId}
                        </div>
                    </div>
                </div>
            </div>

            <div className="mb-6">
                <Input
                    placeholder="Search for an organization"
                    value={searchTerm}
                    onChange={handleSearch}
                    prefix={
                        <Image
                            src={searchIcon}
                            alt="search"
                            width={20}
                            height={20}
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
                    className="rounded-lg"
                    disabled={isSaving}
                />

                <div
                    ref={listContainerRef}
                    onScroll={handleScroll}
                    className="mt-3 max-h-[280px] overflow-y-auto border border-gray-200 rounded-lg"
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
                                ? 'No organizations found'
                                : 'No organizations found'
                            }
                        </div>
                    ) : (
                        <>
                            <div className="space-y-0">
                                {organizations.map((org) => (
                                    <div
                                        key={org.id}
                                        onClick={() =>
                                            !isSaving &&
                                            setSelectedOrganizationId(org.id)
                                        }
                                        className={`cursor-pointer hover:bg-gray-50 transition-colors ${selectedOrganizationId === org.id
                                            ? 'bg-blue-50'
                                            : ''
                                            } ${isSaving
                                                ? 'opacity-50 cursor-not-allowed'
                                                : ''
                                            }`}
                                        style={{
                                            border: 'none',
                                            padding: '14px 16px',
                                        }}
                                    >
                                        <div className="flex items-center justify-between w-full">
                                            <span className="text-sm text-gray-800 uppercase">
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
                                    Hamma tashkilotlar yuklandi
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>

            <div className="mb-6">
                <label className="block text-sm font-medium text-gray-900 mb-2">
                    Lavozim
                </label>
                <Input
                    placeholder="Lavozimni kiriting"
                    value={positionName}
                    onChange={(e) => setPositionName(e.target.value)}
                    size="large"
                    className="rounded-lg"
                    disabled={isSaving}
                    maxLength={100}
                />
            </div>

            <Alert
                description={
                    <div className="text-sm">
                        Agar sizning o&apos;qish joyingiz yoki tashkilotingiz ro&apos;yxatda topilmasa, iltimos, tashkilotingiz STIR raqami va to&apos;liq nomini Telegram
                        <a
                            href="https://t.me/slib_support_bot"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium underline hover:underline text-blue"
                        >
                            (@slib_support_bot)
                        </a>{' '}
                        orqali adminga yuboring.
                    </div>
                }
                type="info"
                showIcon
                className="mb-6"
            />

            <Button
                type="primary"
                onClick={handleSave}
                disabled={
                    !selectedOrganizationId || !positionName.trim() || isSaving
                }
                loading={isSaving}
                className="w-full bg-blue-600 hover:bg-blue-700 h-12 text-base font-medium rounded-lg mt-2"
                size="large"
            >
                {isSaving ? 'Saqlanmoqda...' : 'Saqlash'}
            </Button>
        </Modal>
    );
};

export default AuthorOrganizationModal;
