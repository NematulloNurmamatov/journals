'use client';

import { useMemo, useEffect, useState, useRef } from 'react';
import { Modal, Button } from "antd";
import { DownloadOutlined } from '@ant-design/icons';
import { renderAsync } from 'docx-preview';
import { FILE_URL } from '@/constants';

interface FilePreviewModalProps {
    isOpen: boolean;
    onClose: () => void;
    file: File | string | null | undefined;
}

export const FilePreviewModal = ({ isOpen, onClose, file }: FilePreviewModalProps) => {
    const [docxLoading, setDocxLoading] = useState(false);
    const [docxError, setDocxError] = useState<string | null>(null);
    const docxContainerRef = useRef<HTMLDivElement>(null);

    const { fileName, isPDF, blobUrl, fullUrl } = useMemo(() => {
        if (!file) {
            return { fileName: '', isPDF: false, blobUrl: null, fullUrl: '' };
        }

        const isLocal = typeof file === 'object' && file instanceof File;
        let blob: string | null = null;
        let full: string;

        if (isLocal) {
            blob = URL.createObjectURL(file);
            full = blob;
        } else {
            if (file.startsWith('http://') || file.startsWith('https://') || file.startsWith('blob:')) {
                full = file;
            } else {
                full = FILE_URL ? `${FILE_URL}${file.startsWith('/') ? '' : '/'}${file}` : file;
            }
        }

        const name = typeof file === 'string'
            ? file.split('/').pop() || file.split('\\').pop() || 'file'
            : file.name;

        const ext = name.split('.').pop()?.toLowerCase();
        const pdf = ext === 'pdf';

        return { fileName: name, isPDF: pdf, blobUrl: blob, fullUrl: full };
    }, [file]);

    useEffect(() => {
        return () => {
            if (blobUrl) {
                URL.revokeObjectURL(blobUrl);
            }
        };
    }, [blobUrl]);

    useEffect(() => {
        if (!file || !isOpen || isPDF || !docxContainerRef.current) {
            setDocxError(null);
            return;
        }

        const container = docxContainerRef.current;
        container.innerHTML = '';

        const renderDocx = async (docData: Blob | ArrayBuffer) => {
            setDocxLoading(true);
            setDocxError(null);
            try {
                await renderAsync(docData, container, container, {
                    className: 'docx-preview',
                    ignoreFonts: false,
                    ignoreWidth: false,
                    ignoreHeight: false,
                    breakPages: true,
                    renderHeaders: true,
                    renderFooters: true,
                    renderFootnotes: true,
                    renderEndnotes: true,
                });
            } catch (err) {
                console.error('docx-preview error:', err);
                setDocxError('Faylni ko\'rsatib bo\'lmadi.');
            } finally {
                setDocxLoading(false);
            }
        };

        if (file instanceof File) {
            renderDocx(file);
        } else if (typeof file === 'string' && fullUrl) {
            fetch(fullUrl)
                .then(res => res.blob())
                .then(renderDocx)
                .catch(() => {
                    setDocxError('Faylni yuklab bo\'lmadi.');
                    setDocxLoading(false);
                });
        }
    }, [file, isOpen, isPDF, fullUrl]);

    const handleDownload = () => {
        if (file instanceof File) {
            const url = URL.createObjectURL(file);
            const a = document.createElement('a');
            a.href = url;
            a.download = file.name;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        } else if (typeof file === 'string') {
            const downloadUrl = fullUrl || file;
            window.open(downloadUrl, '_blank');
        }
    };

    const pdfViewerUrl = useMemo(() => {
        if (!fullUrl || !isPDF) return '';
        return `${fullUrl}#toolbar=0`;
    }, [fullUrl, isPDF]);

    if (!file) return null;

    return (
        <Modal
            title={fileName}
            open={isOpen}
            onCancel={onClose}
            width="90%"
            style={{ top: 0, maxWidth: '1400px' }}
            styles={{
                body: { height: 'calc(100vh - 110px)' },
            }}
            footer={[
                <Button
                    key="download"
                    type="primary"
                    icon={<DownloadOutlined />}
                    onClick={handleDownload}
                >
                    Yuklab olish
                </Button>,
                <Button key="close" onClick={onClose}>
                    Yopish
                </Button>,
            ]}
        >
            {isPDF ? (
                <iframe
                    src={pdfViewerUrl}
                    width="100%"
                    height="100%"
                    frameBorder="0"
                    style={{ border: 'none' }}
                    title="PDF Document"
                />
            ) : (
                <div style={{ height: '100%', overflow: 'auto', position: 'relative' }}>

                    {docxError && !docxLoading && (
                        <div style={{ textAlign: 'center', color: '#ff4d4f' }}>
                            {docxError}
                        </div>
                    )}
                    <div
                        ref={docxContainerRef}
                        className="docx-preview-wrapper"
                        style={{
                            minHeight: 200,
                            backgroundColor: '#525659',
                        }}
                    />
                </div>
            )}
        </Modal>
    );
};
