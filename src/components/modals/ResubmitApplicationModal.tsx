"use client";

import React, { useState, useEffect } from "react";
import { Modal, message } from "antd";
import { FileUpload } from "@/components/shared/FileUpload";
import { GradientButton } from "@/components/ui";
import { useArticleUpdate } from "@/lib/api/hooks/useArticle";
import { ApplicationDetailType } from "@/types/article-type/userApplicationType";
import { ResubmitApplicationType } from "@/types/article-type/articleCreateType";

interface ResubmitApplicationModalProps {
  open: boolean;
  onClose: () => void;
  applicationDetail: ApplicationDetailType;
  onSuccess?: () => void;
}

const ResubmitApplicationModal: React.FC<ResubmitApplicationModalProps> = ({
  open,
  onClose,
  applicationDetail,
  onSuccess,
}) => {
  const article = applicationDetail?.article;
  const initialFileUrl = article?.content_file?.trim() ?? "";

  const [fileUrl, setFileUrl] = useState<string>(initialFileUrl);
  const [hasNewFile, setHasNewFile] = useState(false);

  const { mutate: updateArticle, isPending } = useArticleUpdate();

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
      message.error("Iltimos, faylni yuklang");
      return;
    }

    if (!hasNewFile) {
      message.error(
        "Qayta yuborish uchun yangi maqola faylini yuklang (joriy fayl bilan bir xil bo‘lmasligi kerak)",
      );
      return;
    }

    if (!article) {
      message.error("Maqola ma'lumotlari topilmadi");
      return;
    }

    if (!article.name || !article.annotation) {
      message.error("Maqola ma'lumotlari to'liq emas");
      return;
    }

    const resubmitData: ResubmitApplicationType = {
      annotation: article.annotation,
      co_authors_count: article.co_authors_count,
      co_authors_ids: article.co_authors?.map((author) => author.id) ?? [],
      doi: article.doi ?? null,
      doi_clear: !article.doi,
      expert_conclusion_file: article.expert_conclusion_file,
      expert_conclusion_file_clear: !article.expert_conclusion_file,
      file: fileUrl,
      language_id: article.language_id,
      name: article.name,
      study_fields_ids: article.study_fields?.map((field) => field.id) ?? [],
    };

    updateArticle(
      {
        applicationId: applicationDetail.id,
        body: resubmitData,
      },
      {
        onSuccess: () => {
          message.success("Fayl muvaffaqiyatli yuborildi");
          onClose();
          onSuccess?.();
        },
        onError: (error: unknown) => {
          const err = error as { response?: { data?: { message?: string } } };
          const errorMsg = err?.response?.data?.message ?? "Xatolik yuz berdi";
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
      title="Texnik ko‘rikdan o‘tish uchun maqolani qayta yuborish"
      onCancel={handleCancel}
      footer={[
        <GradientButton key="cancel" variant="outline" onClick={handleCancel} disabled={isPending}>
          Bekor qilish
        </GradientButton>,
        <GradientButton
          key="submit"
          type="button"
          onClick={handleSubmit}
          isLoading={isPending}
          disabled={!hasNewFile || isPending}
        >
          Yuborish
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
            key={`application-resubmit-${applicationDetail.id}-${open}-${initialFileUrl || "empty"}`}
            value={fileUrl ? fileUrl : null}
            onChange={handleFileChange}
            bucket="PRIVATE"
            filename="article"
            helperText="Faylni shu yerga tashlang yoki «Faylni yuklash» ni bosing (.docx, 20 MB gacha)"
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

export default ResubmitApplicationModal;
