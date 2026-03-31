"use client";

import { useRef, useState, useEffect } from "react";
import { Upload, Trash2, RefreshCw, CheckCircle2, Eye } from "lucide-react";
import { FilePreviewModal } from "./FilePreviewModal";
import { GradientButton } from "@/components/ui";
import pdfIcon from "@/assets/image/icon/pdfIcon.svg";
import docxIcon from "@/assets/image/icon/wordFile.svg";
import Image from "next/image";
import { useArticleViewUrl, useUploadFile } from "@/lib/api";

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
  /** Maqola fayli (`filename="article"`) uchun serverdagi joriy faylni presigned URL orqali ko‘rish */
  articleIdForPresignedPreview?: number;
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
  articleIdForPresignedPreview,
}: FileUploadProps) => {
  const { mutate: uploadFile, isPending: isUploading } = useUploadFile();
  const { mutate: articleViewUrlMutate, isPending: isArticleViewUrlPending } = useArticleViewUrl();
  const [presignedPreviewUrl, setPresignedPreviewUrl] = useState<string | null>(null);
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
      if (typeof value === "string" || value == null) {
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
      },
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

  const handleOpenPreview = () => {
    if (preferLocalPreview && localFile) {
      setPresignedPreviewUrl(null);
      setIsPreviewOpen(true);
      return;
    }
    if (
      filename === "article" &&
      articleIdForPresignedPreview &&
      typeof file === "string" &&
      file.trim() !== ""
    ) {
      articleViewUrlMutate(articleIdForPresignedPreview, {
        onSuccess: (response) => {
          const url = response?.data?.url ?? "";
          if (url) {
            setPresignedPreviewUrl(url);
            setIsPreviewOpen(true);
          }
        },
      });
      return;
    }
    setPresignedPreviewUrl(null);
    setIsPreviewOpen(true);
  };

  const handleClosePreview = () => {
    setIsPreviewOpen(false);
    setPresignedPreviewUrl(null);
  };

  const previewFileSource =
    preferLocalPreview && localFile ? localFile : (presignedPreviewUrl ?? file);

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
          className={`border-gray-foreground relative flex min-h-[120px] flex-1 cursor-pointer flex-col items-center justify-center overflow-hidden border-2 border-dashed bg-white p-6 transition-all duration-300 ${
            isDragging
              ? "border-primary bg-primary/10 scale-[1.01] border-2"
              : "border-border bg-transparent"
          }`}
        >
          {!isUploading ? (
            <div className="animate-in fade-in z-10 flex w-full flex-col items-center text-center duration-300">
              <p
                className={`mb-1 text-lg font-medium transition-colors duration-300 ${isDragging ? "text-primary" : "text-muted-foreground"}`}
              >
                {isDragging ? "Faylni hozir tashlang" : "Faylni shu yerga tashlang"}
              </p>
              <p
                className={`mb-4 text-base transition-colors duration-300 ${isDragging ? "text-primary/60" : "text-muted-foreground/60"}`}
              >
                {helperText}
              </p>
              <GradientButton type="button">
                <Upload className="h-5 w-5" />
                Faylni yuklash
              </GradientButton>
            </div>
          ) : (
            <div className="animate-in fade-in zoom-in w-full max-w-[280px] duration-300">
              <div className="mb-1.5 flex items-center justify-between">
                <span className="text-foreground max-w-[180px] truncate text-xs font-bold">
                  {uploadingFile?.name}
                </span>
                <span className="text-primary text-xs font-bold">
                  {Math.round(uploadProgress)}%
                </span>
              </div>
              <div className="bg-muted mb-2 h-2 w-full overflow-hidden rounded-full shadow-inner">
                <div
                  className="bg-primary h-full transition-all duration-300 ease-out"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
              <div className="text-muted-foreground text-right text-[10px] font-medium">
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
        <div className="text-destructive bg-destructive/10 border-destructive/20 animate-in slide-in-from-left-2 flex items-center gap-2 rounded-xl border p-3 text-xs font-bold duration-300">
          <div className="bg-destructive mt-0.5 h-1.5 w-1.5 rounded-full" />
          {error}
        </div>
      )}

      {file && !isUploading && (
        <div className="border-gray-foreground animate-in fade-in slide-in-from-top-2 flex w-full items-center justify-between rounded border-2 bg-white p-4 duration-300">
          <div className="flex items-center gap-4">
            <div className="bg-card flex h-10 w-10 items-center justify-center">
              {accept?.includes(".pdf") ? (
                <Image src={pdfIcon} alt="pdf" className="h-full w-full object-contain" />
              ) : accept?.includes(".docx") ? (
                <Image src={docxIcon} alt="docx" className="h-full w-full object-contain" />
              ) : (
                <Image src={pdfIcon} alt="pdf" className="h-full w-full object-contain" />
              )}
            </div>
            <div className="flex flex-col">
              <p className="text-primary max-w-[120px] truncate text-sm font-bold md:max-w-[180px]">
                {typeof file === "string"
                  ? file.split("/").pop() || file.split("\\").pop() || file
                  : file.name}
              </p>
              <p className="text-muted-foreground text-[11px] font-medium">
                {formatFileSize(typeof file === "string" ? 0 : file.size)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleOpenPreview}
              disabled={isArticleViewUrlPending}
              type="button"
              className="bg-card hover:bg-muted text-primary flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl shadow-sm transition-all active:scale-95 disabled:opacity-50"
              title="Ko'rish"
            >
              <Eye className="h-5 w-5" />
            </button>
            <button
              onClick={() => fileInputRef.current?.click()}
              type="button"
              className="bg-card hover:bg-muted text-primary flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl shadow-sm transition-all active:scale-95"
              title="Yangilash"
            >
              <RefreshCw className="h-5 w-5" />
            </button>
            <button
              onClick={handleRemove}
              type="button"
              className="bg-card hover:bg-destructive/10 text-destructive flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl shadow-sm transition-all active:scale-95"
              title="O'chirish"
            >
              <Trash2 className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}

      {file && !isUploading && (
        <div className="text-chart-2 animate-in fade-in slide-in-from-top-1 flex items-center gap-1.5 px-1 text-xs font-bold">
          <CheckCircle2 className="h-5 w-5" />
          Fayl muvofaqiyatli yuklandi
        </div>
      )}

      <FilePreviewModal
        isOpen={isPreviewOpen}
        onClose={handleClosePreview}
        file={previewFileSource}
      />
    </>
  );
};
