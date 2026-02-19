'use client';

import { useRef, useState, useEffect } from "react";
import {
    Upload,
    Trash2,
    RefreshCw,
    CheckCircle2,
    Eye,
} from "lucide-react";
import { FilePreviewModal } from "./FilePreviewModal";
import { GradientButton } from "@/components/ui";
import pdfIcon from "@/assets/image/icon/pdfIcon.svg";
import docxIcon from "@/assets/image/icon/wordFile.svg";
import Image from "next/image";
import { useUploadFile } from "@/lib/api";

const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
};

interface FileUploadProps {
    helperText?: string;
    accept?: string;
    maxSizeMB: number;
    bucket: "PUBLIC" | "PRIVATE";
    filename: string;
    value?: File | string | null | undefined;
    onChange?: (file: File | string | null | undefined) => void;
    onUpload?: (file: File | string) => void;
    onDelete?: () => void;
    preferLocalPreview?: boolean;
}

export const FileUpload = ({
    helperText,
    accept,
    maxSizeMB,
    bucket,
    filename,
    value,
    onChange,
    onUpload,
    onDelete,
    preferLocalPreview = true,
}: FileUploadProps) => {
    const { mutate: uploadFile, isPending: isUploading } = useUploadFile();
    const [file, setFile] = useState<File | string | null | undefined>(value);
    const [localFile, setLocalFile] = useState<File | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [uploadingFile, setUploadingFile] = useState<{ name: string; size: number } | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isPreviewOpen, setIsPreviewOpen] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const uploadedPathRef = useRef<string | null>(null);

    useEffect(() => {
        const tid = setTimeout(() => {
            setFile(value);
            if (typeof value === 'string' || value == null) {
                if (value !== uploadedPathRef.current) {
                    setLocalFile(null);
                    uploadedPathRef.current = null;
                }
            }
        }, 0);
        return () => clearTimeout(tid);
    }, [value]);

    useEffect(() => {
        if (!isUploading || !uploadingFile) return;
        const duration = 2000;
        const interval = 50;
        const step = 90 / (duration / interval);
        const timer = setInterval(() => {
            setUploadProgress((prev) => Math.min(prev + step, 90));
        }, interval);
        return () => clearInterval(timer);
    }, [isUploading, uploadingFile]);

    const handleFileSelect = (selectedFile: File) => {
        setError(null);

        if (selectedFile.size > maxSizeMB * 1024 * 1024) {
            setError(`Fayl hajmi juda katta. Maksimal ruxsat etilgan hajm: ${maxSizeMB}MB`);
            if (fileInputRef.current) fileInputRef.current.value = "";
            return;
        }

        setFile(undefined);
        setLocalFile(selectedFile);
        setUploadProgress(0);
        setUploadingFile({ name: selectedFile.name, size: selectedFile.size });

        const prefix = filename.trim().replace(/\/$/, "");
        const fullFilename = `${prefix}/${selectedFile.name.trim()}`;

        uploadFile(
            { file: selectedFile, filename: fullFilename, bucket },
            {
                onSuccess: (response) => {
                    setUploadProgress(100);
                    setFile(response.filename);
                    setUploadingFile(null);
                    uploadedPathRef.current = response.filename;
                    onUpload?.(response.filename);
                    onChange?.(response.filename);
                    if (fileInputRef.current) fileInputRef.current.value = "";
                },
                onError: (err) => {
                    setUploadingFile(null);
                    setFile(null);
                    setLocalFile(null);
                    uploadedPathRef.current = null;
                    setError(err?.message || "Faylni yuklashda xatolik yuz berdi");
                    if (fileInputRef.current) fileInputRef.current.value = "";
                },
            }
        );
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (selectedFile) handleFileSelect(selectedFile);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        const droppedFile = e.dataTransfer.files?.[0];
        if (droppedFile) handleFileSelect(droppedFile);
    };

    const handleRemove = () => {
        setFile(null);
        setLocalFile(null);
        uploadedPathRef.current = null;
        setError(null);
        setUploadProgress(0);
        setUploadingFile(null);
        if (fileInputRef.current) fileInputRef.current.value = "";
        onDelete?.();
        onChange?.(null);
    };

    const getUploadProgressLabel = () => {
        if (!uploadingFile) return "";
        const uploadedBytes = (uploadingFile.size * uploadProgress) / 100;
        return `${formatFileSize(uploadedBytes)} / ${formatFileSize(uploadingFile.size)}`;
    };

    return (

        <>
            {!file && (
                <div
                    onDragOver={(e) => {
                        e.preventDefault();
                        if (!isDragging) setIsDragging(true);
                    }}
                    onDragLeave={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        const x = e.clientX;
                        const y = e.clientY;
                        if (x <= rect.left || x >= rect.right || y <= rect.top || y >= rect.bottom) {
                            setIsDragging(false);
                        }
                    }}
                    onDrop={handleDrop}
                    onClick={() => !isUploading && fileInputRef.current?.click()}
                    className={`flex-1 min-h-[120px] bg-white border-2 border-dashed border-gray-foreground flex flex-col items-center justify-center p-6 transition-all duration-300 relative overflow-hidden cursor-pointer
                    ${isDragging
                            ? 'border-primary border-2 bg-primary/10 scale-[1.01]'
                            : 'border-border bg-transparent'}`}
                >
                    {!isUploading ? (
                        <div className="flex flex-col items-center text-center z-10 w-full animate-in fade-in duration-300">
                            <p className={`text-lg mb-1 font-medium transition-colors duration-300 ${isDragging ? 'text-primary' : 'text-muted-foreground'}`}>
                                {isDragging ? 'Faylni hozir tashlang' : 'Faylni shu yerga tashlang'}
                            </p>
                            <p className={`text-base mb-4 transition-colors duration-300 ${isDragging ? 'text-primary/60' : 'text-muted-foreground/60'}`}>
                                {helperText}
                            </p>
                            <GradientButton
                                type="button"
                            >
                                <Upload className="w-5 h-5" />
                                Faylni yuklash
                            </GradientButton>
                        </div>
                    ) : (
                        <div className="w-full max-w-[280px] animate-in fade-in zoom-in duration-300">
                            <div className="flex justify-between items-center mb-1.5">
                                <span className="text-xs font-bold text-foreground truncate max-w-[180px]">
                                    {uploadingFile?.name}
                                </span>
                                <span className="text-xs font-bold text-primary">{Math.round(uploadProgress)}%</span>
                            </div>
                            <div className="w-full bg-muted h-2 rounded-full overflow-hidden mb-2 shadow-inner">
                                <div
                                    className="h-full bg-primary transition-all duration-300 ease-out"
                                    style={{ width: `${uploadProgress}%` }}
                                />
                            </div>
                            <div className="text-[10px] text-muted-foreground font-medium text-right">
                                {getUploadProgressLabel()}
                            </div>
                        </div>
                    )}
                </div>
            )}

            <input
                ref={fileInputRef}
                type="file"
                accept={accept}
                className="hidden"
                onChange={handleInputChange}
            />

            {error && (
                <div className="flex items-center gap-2 text-xs text-destructive font-bold bg-destructive/10 p-3 rounded-xl border border-destructive/20 animate-in slide-in-from-left-2 duration-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-destructive mt-0.5" />
                    {error}
                </div>
            )}

            {file && !isUploading && (
                <div className="w-full flex items-center justify-between bg-white p-4 rounded border-2 border-gray-foreground animate-in fade-in slide-in-from-top-2 duration-300">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-card flex items-center justify-center">
                            {accept?.includes('.pdf') ? (
                                <Image src={pdfIcon} alt="pdf" className="object-contain w-full h-full" />
                            ) : accept?.includes('.docx') ? (
                                <Image src={docxIcon} alt="docx" className="object-contain w-full h-full" />
                            ) : (
                                <Image src={pdfIcon} alt="pdf" className="object-contain w-full h-full" />
                            )}
                        </div>
                        <div className="flex flex-col">
                            <p className="text-sm font-bold text-primary truncate max-w-[120px] md:max-w-[180px]">
                                {typeof file === 'string' ? (file.split('/').pop() || file.split('\\').pop() || file) : file.name}
                            </p>
                            <p className="text-[11px] text-muted-foreground font-medium">
                                {formatFileSize(typeof file === 'string' ? 0 : file.size)}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => setIsPreviewOpen(true)}
                            type="button"
                            className="w-10 h-10 flex items-center justify-center bg-card hover:bg-muted rounded-xl transition-all active:scale-95 text-primary shadow-sm cursor-pointer"
                            title="Ko'rish"
                        >
                            <Eye className="w-5 h-5" />
                        </button>
                        <button
                            onClick={() => fileInputRef.current?.click()}
                            type="button"
                            className="w-10 h-10 flex items-center justify-center bg-card hover:bg-muted rounded-xl transition-all active:scale-95 text-primary shadow-sm cursor-pointer"
                            title="Yangilash"
                        >
                            <RefreshCw className="w-5 h-5" />
                        </button>
                        <button
                            onClick={handleRemove}
                            type="button"
                            className="w-10 h-10 flex items-center justify-center bg-card hover:bg-destructive/10 rounded-xl transition-all active:scale-95 text-destructive shadow-sm cursor-pointer"
                            title="O'chirish"
                        >
                            <Trash2 className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            )}

            {file && !isUploading && (
                <div className="flex items-center gap-1.5 text-xs text-chart-2 font-bold animate-in fade-in slide-in-from-top-1 px-1">
                    <CheckCircle2 className="w-5 h-5" />
                    Fayl muvofaqiyatli yuklandi
                </div>
            )}

            <FilePreviewModal
                isOpen={isPreviewOpen}
                onClose={() => setIsPreviewOpen(false)}
                file={preferLocalPreview && localFile ? localFile : file}
            />
        </>
    );
};
