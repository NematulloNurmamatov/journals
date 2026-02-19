import React from 'react';
import { Modal, Spin } from 'antd';
import { LoadingOutlined } from '@ant-design/icons';
import successIcon from '@/assets/image/img/success.svg';
import Image from 'next/image';
import { GradientButton } from '../ui';

interface ArticleSubmissionModalProps {
    open: boolean;
    isLoading: boolean;
    isSuccess: boolean;
    isError: boolean;
    errorMessage?: string;
    onOk: () => void;
    onErrorOk: () => void;
}

const ArticleSubmissionModal: React.FC<ArticleSubmissionModalProps> = ({
    open,
    isLoading,
    isSuccess,
    isError,
    errorMessage,
    onOk,
    onErrorOk,
}) => {
    const renderContent = () => {
        if (isLoading) {
            return (
                <div className="flex flex-col items-center justify-center">
                    <Spin
                        indicator={
                            <LoadingOutlined
                                style={{ fontSize: 48, color: '#1890ff' }}
                                spin
                            />
                        }
                        size="large"
                    />
                    <div className="mt-2 text-center">
                        <p className="text-base text-black font-medium mb-2">
                            Maqola topshirish...
                        </p>
                        <p className="text-sm text-gray-600">
                            Maqola topshirish jarayoni yakunlanmoqda...
                        </p>
                    </div>
                </div>
            );
        }

        if (isSuccess) {
            return (
                <div>
                    <div className="flex items-center gap-4">
                        <div className="relative shrink-0">
                            <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
                                <Image
                                    src={successIcon}
                                    alt="success"
                                    width={64}
                                    height={64}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                        <div className="flex-1">
                            <p className="text-base text-black font-medium">
                                Maqola topshirish muvaffaqiyatli yakunlandi
                            </p>
                            <p className="text-base text-black font-medium">
                                Maqola topshirish muvaffaqiyatli yakunlandi
                            </p>
                        </div>
                    </div>
                    <div className="flex justify-end gap-3 mt-6">
                        <GradientButton
                            onClick={onOk}
                            variant="solid"
                        >
                            OK
                        </GradientButton>
                    </div>
                </div>
            );
        }

        if (isError) {
            return (
                <div>
                    <div className="flex items-start gap-4 mb-6">
                        <div className="shrink-0">
                            <div className="w-16 h-16 bg-red-50 rounded-lg flex items-center justify-center">
                                <svg
                                    width="40"
                                    height="40"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <circle
                                        cx="12"
                                        cy="12"
                                        r="10"
                                        stroke="#ef4444"
                                        strokeWidth="2"
                                    />
                                    <path
                                        d="M12 8V12M12 16H12.01"
                                        stroke="#ef4444"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                    />
                                </svg>
                            </div>
                        </div>
                        <div className="flex-1">
                            <p className="text-base text-red-600 font-medium mb-2">
                                Maqola topshirishda xatolik yuz berdi
                            </p>
                            <p className="text-sm text-gray-600">
                                {errorMessage ||
                                    'Maqola topshirishda xatolik yuz berdi'}
                            </p>
                        </div>
                    </div>
                    <div className="flex justify-end gap-3 mt-6">
                        <GradientButton
                            onClick={onErrorOk}
                            variant="solid"
                        >
                            OK
                        </GradientButton>
                    </div>
                </div>
            );
        }

        return null;
    };

    const getTitle = () => {
        if (isLoading) {
            return 'Maqola topshirish...';
        }
        if (isSuccess) {
            return 'Maqola topshirish muvaffaqiyatli yakunlandi';
        }
        if (isError) {
            return 'Maqola topshirishda xatolik yuz berdi';
        }
        return '';
    };

    return (
        <Modal
            open={open}
            title={
                <span
                    className={`font-medium ${isLoading ? 'text-black' : 'text-white'
                        }`}
                >
                    {getTitle()}
                </span>
            }
            onCancel={
                isLoading || isSuccess ? undefined : isError ? onErrorOk : onOk
            }
            footer={null}
            closable={!isLoading && !isSuccess}
            mask={{ closable: !isLoading && !isSuccess }}
            className="article-submission-modal"
            styles={{
                header: {
                    backgroundColor: isSuccess
                        ? '#10b981'
                        : isError
                            ? '#ef4444'
                            : '#ffffff',
                    borderTopLeftRadius: '8px',
                    borderTopRightRadius: '8px',
                    padding: '16px 24px',
                },
                body: {
                    padding: '0px',
                },
            }}
            width={500}
        >
            {renderContent()}
        </Modal>
    );
};

export default ArticleSubmissionModal;
