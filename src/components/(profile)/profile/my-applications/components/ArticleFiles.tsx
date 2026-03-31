"use client";

import { FileCard, FilePreviewModal } from "@/components/shared";
import { ArticleData } from "@/types";
import { useCallback, useState } from "react";
import { useArticleViewUrl } from "@/lib/api/hooks";
import { FILE_URL } from "@/constants/envUrl";

function absoluteFileUrl(path: string) {
  if (/^https?:\/\//i.test(path.trim())) return path;
  return `${FILE_URL ?? ""}${path}`;
}

interface ArticleFilesProps {
  article: ArticleData;
}

export function ArticleFiles({ article }: ArticleFilesProps) {
  const { mutate: articleViewUrlMutate } = useArticleViewUrl();
  const [cachedArticleFileUrl, setCachedArticleFileUrl] = useState("");

  const [previewFile, setPreviewFile] = useState<string | null>(null);
  const [previewTitle, setPreviewTitle] = useState<string | undefined>(undefined);

  const contentFileName = article?.content_file?.split("/").pop() || "file";
  const expertFileName = article?.expert_conclusion_file?.split("/").pop() || "file.pdf";

  const closePreview = useCallback(() => {
    setPreviewFile(null);
    setPreviewTitle(undefined);
  }, []);

  const openArticleContentView = () => {
    if (!article?.id) return;
    articleViewUrlMutate(article.id, {
      onSuccess: (response) => {
        const url = response?.data?.url ?? "";
        if (url) {
          setCachedArticleFileUrl(url);
          setPreviewTitle(contentFileName);
          setPreviewFile(url);
        }
      },
    });
  };

  const downloadFromUrl = (url: string, downloadName: string) => {
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", downloadName);
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener noreferrer");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadArticleFile = () => {
    if (cachedArticleFileUrl) {
      downloadFromUrl(cachedArticleFileUrl, contentFileName);
      return;
    }
    if (!article?.id) return;
    articleViewUrlMutate(article.id, {
      onSuccess: (response) => {
        const url = response?.data?.url ?? "";
        if (url) {
          setCachedArticleFileUrl(url);
          downloadFromUrl(url, contentFileName);
        }
      },
    });
  };

  const openStorageFileView = (path: string, label: string) => {
    if (!path) return;
    setPreviewTitle(label);
    setPreviewFile(path);
  };

  const handleDownloadStorageFile = (path: string, fileName: string) => {
    if (!path) return;
    downloadFromUrl(absoluteFileUrl(path), fileName);
  };

  return (
    <>
      <div className="grid grid-cols-1 gap-4 pb-10 lg:grid-cols-2">
        <div className="w-full">
          <FileCard
            title="Maqola fayli"
            fileName={contentFileName}
            type="word"
            onView={openArticleContentView}
            onDownload={handleDownloadArticleFile}
          />
        </div>
        {article?.expert_conclusion_file && (
          <div className="w-full">
            <FileCard
              title="Ekspert xulosasi"
              fileName={expertFileName}
              type="pdf"
              onView={() => {
                const path = article.expert_conclusion_file;
                if (path) openStorageFileView(path, expertFileName);
              }}
              onDownload={() => {
                const path = article.expert_conclusion_file;
                if (path) handleDownloadStorageFile(path, expertFileName);
              }}
            />
          </div>
        )}
      </div>

      <FilePreviewModal
        isOpen={!!previewFile}
        onClose={closePreview}
        file={previewFile}
        title={previewTitle}
      />
    </>
  );
}
