"use client";

import { Eye, Download } from "lucide-react";
import { ProfilePageTitle } from "@/components/layouts/profile/profile-page-title";
import { GradientButton } from "@/components/ui";
import Image from "next/image";
import word from "@/assets/image/word.png";
import pdf from "@/assets/image/pdf.png";

interface FileCardProps {
    title: string;
    fileName: string;
    fileSize: string;
    date: string;
    type: 'word' | 'pdf';
    onView?: () => void;
    onDownload?: () => void;
}

export function FileCard({ title, fileName, fileSize, date, type, onView, onDownload }: FileCardProps) {
    const isWord = type === 'word';

    return (
        <div className="space-y-2 md:space-y-4">
            <ProfilePageTitle title={title} />
            <div className="bg-brand-foreground p-3 md:p-4 flex items-center justify-between gap-3 md:gap-4">
                <div className="flex items-center gap-3 md:gap-4 min-w-0 flex-1">
                    <div className="relative w-10 h-10 md:w-14 md:h-14 shrink-0">
                        {isWord ? (
                            <Image src={word} alt="Word" fill className="object-contain" />
                        ) : (
                            <Image src={pdf} alt="PDF" fill className="object-contain" />
                        )}
                    </div>

                    <div className="min-w-0 flex-1">
                        <p className="font-medium text-brand text-sm md:text-base truncate" title={fileName}>{fileName}</p>
                        <div className="flex flex-wrap items-center gap-2 md:gap-3 text-xs md:text-sm text-brand/60 mt-0.5 md:mt-1">
                            <span className="shrink-0">{fileSize}</span>
                            <span className="truncate">{date}</span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                    {onView && (
                        <GradientButton
                            variant="ghost"
                            className="h-8 w-8 md:h-9 md:w-9 p-0 rounded-full group"
                            onClick={onView}
                        >
                            <Eye className="w-4 h-4 md:w-5 md:h-5 text-blue-500 group-hover:scale-110 transition-transform" />
                        </GradientButton>
                    )}
                    {onDownload && (
                        <GradientButton
                            variant="ghost"
                            className="h-8 w-8 md:h-9 md:w-9 p-0 rounded-full group"
                            onClick={onDownload}
                        >
                            <Download className="w-4 h-4 md:w-5 md:h-5 text-blue-500 group-hover:scale-110 transition-transform" />
                        </GradientButton>
                    )}
                </div>
            </div>
        </div>
    );
}
