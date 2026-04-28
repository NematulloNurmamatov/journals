"use client";

import { useParams } from "next/navigation";
import ArticleEdit from "@/components/(profile)/article-create/ArticleEdit";
import { ProfilePageTitle } from "@/components";

export default function ArticleEditPage() {
  const params = useParams<{ id: string }>();
  const applicationId = Number(params?.id);

  if (!params?.id || Number.isNaN(applicationId)) {
    return (
      <div className="py-10 text-center text-zinc-600">
        Ariza identifikatori noto&apos;g&apos;ri.
      </div>
    );
  }

  return (
    <div className="space-y-4 py-4">
      <ProfilePageTitle title="Maqolani tahrirlash" showBackButton />
      <ArticleEdit applicationId={applicationId} />
    </div>
  );
}
