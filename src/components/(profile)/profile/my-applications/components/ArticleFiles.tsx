"use client";

import { FileCard } from "@/components/shared";

export function ArticleFiles() {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pb-10">
            <div className="w-full">
                <FileCard
                    title="Maqola fayli"
                    fileName="HannahBusing_Resume.pdf"
                    fileSize="200 KB"
                    date="26-oktabr, 2025 16:45"
                    type="word"
                    onView={() => console.log('View clicked')}
                    onDownload={() => console.log('Download clicked')}
                />
            </div>
            <div className="w-full">
                <FileCard
                    title="Ekspert xulosasi"
                    fileName="HannahBusing_Resume.pdf"
                    fileSize="200 KB"
                    date="26-oktabr, 2025 16:45"
                    type="pdf"
                    onView={() => console.log('View clicked')}
                    onDownload={() => console.log('Download clicked')}
                />
            </div>
        </div>
    );
}
