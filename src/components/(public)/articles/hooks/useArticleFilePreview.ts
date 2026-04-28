"use client";

import { useState } from "react";
import { ArticleAccess } from "@/constants/enums";
import { useArticleViewUrl } from "@/lib/api/hooks";
import { Article } from "@/types";

export function useArticleFilePreview() {
  const { mutate: articleViewUrlMutate } = useArticleViewUrl();
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [previewTitle, setPreviewTitle] = useState<string | undefined>(undefined);

  const handleViewFile = (article: Article) => {
    if (!article?.id || article.access_type !== ArticleAccess.OPEN) return;
    articleViewUrlMutate(article.id, {
      onSuccess: (res) => {
        const url = res?.data?.url ?? "";
        if (url) {
          setPreviewUrl(url);
          setPreviewTitle(article.content_file?.split("/").pop() || "fayl");
        }
      },
    });
  };

  const closePreview = () => setPreviewUrl(null);

  return {
    handleViewFile,
    previewModalProps: {
      isOpen: !!previewUrl,
      onClose: closePreview,
      file: previewUrl,
      title: previewTitle,
    },
  };
}
