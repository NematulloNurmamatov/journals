'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useSearchAuthor } from '@/lib/api';
import { Input, Button, message } from 'antd';
import { formatScienceId } from '@/utils';
import Image from 'next/image';
import { addAuthor, removeAuthor } from '@/redux';
import { getSelectedAuthors, useAppDispatch, useAppSelector } from '@/redux';
import { AuthorOrganizationModal } from '@/components';
import avatar from '@/assets/image/icon/avatar.svg';
import plusIcon from '@/assets/image/icon/addedIcon.svg';

interface AddedAuthorFieldProps {
    value?: Array<{
        id: number;
        full_name: string;
        science_id: string;
        organization?: { id: number; name: string };
        position_name?: string;
        affiliation_id?: number;
    }>;
    onChange?: (
        authors: Array<{
            id: number;
            full_name: string;
            science_id: string;
            organization?: { id: number; name: string };
            position_name?: string;
            affiliation_id?: number;
        }>
    ) => void;
    mainAuthorId?: number;
    mainAuthorScienceId?: string;
}

const AddedAuthorField: React.FC<AddedAuthorFieldProps> = ({
    onChange,
    mainAuthorId,
    mainAuthorScienceId,
}) => {
    const dispatch = useAppDispatch();
    const { mutate: searchUserMutate, isPending } = useSearchAuthor();
    const [searchValue, setSearchValue] = useState('');
    const addedAuthors = useAppSelector(getSelectedAuthors());
    const [showOrgModal, setShowOrgModal] = useState(false);
    const [pendingAuthor, setPendingAuthor] = useState<{
        id: number;
        full_name: string;
        science_id: string;
    } | null>(null);
    const prevAddedAuthorsIdsRef = useRef<string>(
        JSON.stringify(addedAuthors.map((a) => a.id).sort())
    );

    useEffect(() => {
        const currentAuthorIds = JSON.stringify(
            addedAuthors.map((a) => a.id).sort()
        );
        const authorsListChanged =
            prevAddedAuthorsIdsRef.current !== currentAuthorIds;

        if (authorsListChanged && onChange) {
            prevAddedAuthorsIdsRef.current = currentAuthorIds;
            onChange(addedAuthors);
        }
    }, [addedAuthors]);

    const isValidScienceId = (value: string): boolean => {
        const regex = /^[A-Z]{3}-\d{4}-\d{4}$/;
        return regex.test(value);
    };

    const normalizeScienceId = (value?: string | null) =>
        value?.toLowerCase().trim() ?? '';

    const isAuthorAlreadyAdded = (scienceId: string): boolean => {
        const normalizedId = normalizeScienceId(scienceId);
        return addedAuthors.some(
            (author) => normalizeScienceId(author.science_id) === normalizedId
        );
    };

    const handleSearch = () => {
        const trimmedValue = searchValue.trim();

        if (!trimmedValue) {
            message.warning(
                'Science ID ni kiriting'
            );
            return;
        }

        if (!isValidScienceId(trimmedValue)) {
            message.error(
                'Science ID xatolik'
            );
            return;
        }

        if (
            mainAuthorScienceId &&
            normalizeScienceId(trimmedValue) ===
            normalizeScienceId(mainAuthorScienceId)
        ) {
            message.warning(
                `Bu Science ID sizniki bo\'lishi mumkin`
            );
            return;
        }

        if (isAuthorAlreadyAdded(trimmedValue)) {
            message.warning(
                'Muallif allaqachon qo&apos;shilgan'
            );
            return;
        }

        searchUserMutate(trimmedValue, {
            onSuccess: (data) => {
                if (data?.data) {
                    if (mainAuthorId && data.data.id === mainAuthorId) {
                        message.warning(
                            'Bu Science ID sizniki bo\'lishi mumkin'
                        );
                        setSearchValue('');
                        return;
                    }

                    const authorData = {
                        id: data.data.id,
                        full_name: data.data.full_name,
                        science_id: data.data.science_id,
                    };

                    const hasOrganization = data.data.job?.organization_id;
                    const hasPosition = data.data.job?.position_name;

                    if (
                        hasOrganization &&
                        hasPosition &&
                        data.data.job &&
                        data.data.job.organization_id
                    ) {
                        dispatch(
                            addAuthor({
                                ...authorData,
                                organization: {
                                    id: data.data.job.organization_id,
                                    name:
                                        data.data.job?.organization_name || '',
                                },
                                position_name:
                                    data.data.job.position_name || '',
                                organization_entered_manually: false,
                            })
                        );
                        setSearchValue('');
                        message.success(
                            'Muallif muvaffaqiyatli qo&apos;shildi'
                        );
                    } else {
                        dispatch(addAuthor(authorData));
                        setPendingAuthor(authorData);
                        setSearchValue('');
                        setShowOrgModal(true);
                    }
                } else {
                    message.error(
                        'Muallif topilmadi xatolik'
                    );
                }
            },
            onError: () => {
                message.error(
                    'Muallif topilmadi xatolik, iltimos qayta urining'
                );
            },
        });
    };

    const handleRemoveAuthor = (authorId: number, authorName: string) => {
        dispatch(removeAuthor(authorId));
        message.info(
            `Muallif o&apos;chirildi: ${authorName}`
        );
    };

    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleSearch();
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const formatted = formatScienceId(e.target.value);
        setSearchValue(formatted);
    };

    const handleModalComplete = () => {
        setShowOrgModal(false);
        setPendingAuthor(null);
    };

    const handleModalCancel = () => {
        setShowOrgModal(false);
        if (pendingAuthor) {
            dispatch(removeAuthor(pendingAuthor.id));
        }
        setPendingAuthor(null);
    };

    return (
        <div className="w-full space-y-4">
            <div className="flex gap-2 items-center">
                <Input
                    value={searchValue}
                    onChange={handleInputChange}
                    onKeyDown={handleKeyPress}
                    placeholder="Science ID ni kiriting"
                    className="max-w-[440px] border-input text-base px-[14px] py-3"
                    style={{
                        borderRadius: '1px',
                        fontSize: '16px',
                        height: '48px',
                        width: '100%',
                    }}
                    size="large"
                    maxLength={14}
                    disabled={isPending}
                    status={
                        searchValue && !isValidScienceId(searchValue)
                            ? 'error'
                            : ''
                    }
                />
                <Button
                    type="primary"
                    onClick={handleSearch}
                    loading={isPending}
                    size="large"
                    className="bg-blue hover:bg-blue-light-2 text-white"
                    style={{
                        height: '48px',
                        width: '48px',
                    }}
                    disabled={
                        !searchValue.trim() ||
                        !isValidScienceId(searchValue) ||
                        isPending
                    }
                >
                    <Image src={plusIcon} alt="plus" width={24} height={24} />
                </Button>
            </div>

            {searchValue && !isValidScienceId(searchValue) && (
                <div className="text-xs text-gray-foreground">
                    Format: AAA-0000-0000 (3 ta harf, 4 ta raqam, 4 ta raqam)
                </div>
            )}
            {addedAuthors.length > 0 ? (
                <div className="space-y-2">
                    <div className="text-sm font-medium text-gray-700">
                        Qo&apos;shilgan mualliflar
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {addedAuthors.map((author) => (
                            <div
                                key={author.id}
                                className="border border-gray-300 bg-white p-4 rounded-md hover:border-blue-400 hover:shadow-sm transition-all"
                            >
                                <div className="flex items-start justify-between gap-2">
                                    <div className="flex items-center gap-3 flex-1 min-w-0">
                                        <Image src={avatar} alt="avatar" width={48} height={48} />
                                        <div className="flex-1 min-w-0">
                                            <div
                                                className="font-semibold text-sm text-black truncate"
                                                title={author.full_name}
                                            >
                                                {author.full_name}
                                            </div>
                                            <div className="text-sm text-gray-light-6 font-normal">
                                                Science ID: {' '}
                                                <span className="text-black font-medium">
                                                    {author.science_id}
                                                </span>
                                            </div>
                                            {author.organization && (
                                                <div className="text-sm text-gray-light-6 font-normal mt-1 truncate">
                                                    {author.organization.name}
                                                </div>
                                            )}
                                            {author.position_name && (
                                                <div className="text-sm text-blue-600 font-normal mt-0.5">
                                                    {author.position_name}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleRemoveAuthor(
                                                author.id,
                                                author.full_name
                                            )
                                        }
                                        className="text-destructive cursor-pointer text-sm font-medium underline"
                                        aria-label={`Delete author ${author.full_name}`}
                                    >
                                        O&apos;chirish
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ) : null}

            {pendingAuthor && (
                <AuthorOrganizationModal
                    open={showOrgModal}
                    onCancel={handleModalCancel}
                    authorId={pendingAuthor.id}
                    authorName={pendingAuthor.full_name}
                    authorScienceId={pendingAuthor.science_id}
                    onComplete={handleModalComplete}
                />
            )}
        </div>
    );
};

export default AddedAuthorField;
