"use client";

import React, { useState, useEffect } from "react";
import { useTranslation } from "@/contexts/TranslationContext";
import { Modal, message } from "antd";
import { FileUpload } from "@/components/shared/FileUpload";
import { GradientButton } from "@/components/ui";
import { useArticleResubmitPeerReview } from "@/lib/api/hooks/useArticle";
import { ApplicationDetailType } from "@/types/article-type/userApplicationType";

interface ResubmitPeerReviewModalProps {
  open: boolean;
  onClose: () => void;
  applicationDetail: ApplicationDetailType;
  onSuccess?: () => void;
}

const ResubmitPeerReviewModal: React.FC<ResubmitPeerReviewModalProps> = ({
  open,
  onClose,
  applicationDetail,
  onSuccess,
}) => {
  const { t } = useTranslation();
  const article = applicationDetail?.article;
  const initialFileUrl = article?.content_file?.trim() ?? "";

  const [fileUrl, setFileUrl] = useState<string>(initialFileUrl);
  const [hasNewFile, setHasNewFile] = useState(false);

  const { mutate: resubmitPeerReview, isPending } = useArticleResubmitPeerReview();

  useEffect(() => {
    if (open) {
      const currentFile = article?.content_file?.trim() ?? "";
      setFileUrl(currentFile);
      setHasNewFile(false);
    } else {
      setFileUrl("");
      setHasNewFile(false);
    }
  }, [open, article?.content_file]);

  const handleFileChange = (newFileUrl: File | string | null | undefined) => {
    const url = typeof newFileUrl === "string" ? newFileUrl.trim() : "";
    setFileUrl(url);
    const currentInitialFile = article?.content_file?.trim() ?? "";
    setHasNewFile(!!url && url !== currentInitialFile);
  };

  const handleSubmit = () => {
    if (!fileUrl) {
      message.error(t("components.resubmitPeerReview.uploadFileError"));
      return;
    }

    if (!hasNewFile) {
      message.error(t("components.resubmitPeerReview.newFileError"));
      return;
    }

    resubmitPeerReview(
      {
        file: fileUrl,
        submission_id: applicationDetail.id,
      },
      {
        onSuccess: () => {
          message.success(t("components.resubmitPeerReview.successMessage"));
          onClose();
          onSuccess?.();
        },
        onError: (error: unknown) => {
          const err = error as { response?: { data?: { message?: string } } };
          const errorMsg =
            err?.response?.data?.message ?? t("components.workplaceModal.genericError");
          message.error(errorMsg);
        },
      },
    );
  };

  const handleCancel = () => {
    if (!isPending) {
      setFileUrl("");
      setHasNewFile(false);
      onClose();
    }
  };

  const articleId = article?.id;

  return (
    <Modal
      open={open}
      title={t("components.resubmitPeerReview.title")}
      onCancel={handleCancel}
      footer={[
        <GradientButton key="cancel" variant="outline" onClick={handleCancel} disabled={isPending}>
          {t("common.cancel")}
        </GradientButton>,
        <GradientButton
          key="submit"
          type="button"
          onClick={handleSubmit}
          isLoading={isPending}
          disabled={!hasNewFile || isPending}
        >
          {t("components.resubmitPeerReview.submit")}
        </GradientButton>,
      ]}
      closable={!isPending}
      mask={{ closable: !isPending }}
      width={600}
      destroyOnHidden
    >
      <div className="space-y-4 py-4">
        <p className="text-muted-foreground mb-4 text-sm">
          Joriy maqola faylini <span className="text-foreground font-medium">Ko‘rish</span> tugmasi
          orqali tekshiring. Yangi versiyani yuklaganingizdan keyin{" "}
          <span className="text-foreground font-medium">Yuborish</span> bosing — serverdagi fayl
          bilan bir xil bo‘lsa, yuborish mumkin emas.
        </p>
        <div>
          <label className="text-foreground mb-2 block text-base font-medium">
            Maqola fayli (.docx) <span className="text-destructive">*</span>
          </label>
          <FileUpload
            key={`peer-resubmit-${applicationDetail.id}-${open}-${initialFileUrl || "empty"}`}
            value={fileUrl ? fileUrl : null}
            onChange={handleFileChange}
            bucket="PRIVATE"
            filename="article"
            helperText={t("components.resubmitPeerReview.helperText")}
            accept=".docx"
            maxSizeMB={20}
            preferLocalPreview={true}
            articleIdForPresignedPreview={articleId}
          />
          {!hasNewFile && initialFileUrl ? (
            <p className="text-muted-foreground mt-2 text-xs">
              Yangi fayl yuklang — joriy fayl bilan bir xil yo‘l qabul qilinmaydi.
            </p>
          ) : null}
        </div>
      </div>
    </Modal>
  );
};

export default ResubmitPeerReviewModal;
