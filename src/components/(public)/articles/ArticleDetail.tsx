"use client";

import { useParams } from "next/navigation";

// Asset Imports
import eyeIcon from "@/assets/image/icon/eye.svg";
import lockIcon from "@/assets/image/icon/lock.svg";
import calendarIcon from "@/assets/image/icon/calendar.svg";

// Hook and Util Imports
import { Skeleton, PageBanner, HeroTitle } from "@/components/shared";
import { useArticleDetail } from "@/lib/api/hooks";
import { useTranslation } from "@/contexts/TranslationContext";
import { getLocalizedContent } from "@/utils/formatters";
import { fullDateFormat } from "@/utils/dateFormats";

import { DetailHeader } from "./detail-components/DetailHeader";
import { DetailSidebar } from "./detail-components/DetailSidebar";
import { DetailContent } from "./detail-components/DetailContent";
import { DetailFiles } from "./detail-components/DetailFiles";
import { DetailAuthors } from "./detail-components/DetailAuthors";
import { DetailReferences } from "./detail-components/DetailReferences";
import { DetailTags } from "./detail-components/DetailTags";
import { ReviewsSection } from "@/components/(public)/home/reviews";
import { DetailStudyFields } from "./detail-components/DetailStudyFields";

const ArticleDetail = () => {
  const { id } = useParams();
  const { locale, t } = useTranslation();
  const { data: response, isLoading, error } = useArticleDetail(id as string);
  const article = response?.data;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F4F4F4] pt-16 pb-20 dark:bg-zinc-950">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto mb-12 max-w-4xl text-center">
            <Skeleton className="mx-auto mb-4 h-10 w-3/4" />
            <div className="flex justify-center gap-8">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-4 w-24" />
            </div>
          </div>
          <div className="flex flex-col gap-8 lg:flex-row">
            <aside className="w-full shrink-0 space-y-6 lg:w-80">
              <Skeleton className="h-64 w-full" />
              <Skeleton className="h-96 w-full" />
            </aside>
            <main className="grow space-y-8">
              <Skeleton className="h-48 w-full" />
              <Skeleton className="h-32 w-full" />
              <Skeleton className="h-64 w-full" />
            </main>
          </div>
        </div>
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center p-4">
        <h1 className="mb-4 text-2xl font-bold text-zinc-800">{t("articles.notFoundTitle")}</h1>
        <p className="text-zinc-500">{t("articles.notFoundDescription")}</p>
      </div>
    );
  }

  const annotation = getLocalizedContent(article.annotation, locale);
  const date = fullDateFormat(article.publication_date);

  const title = getLocalizedContent(article.name, locale);

  return (
    <>
      <PageBanner height={374}>
        <HeroTitle title={title} />
        <DetailHeader
          article={article}
          date={date}
          lockIcon={lockIcon}
          calendarIcon={calendarIcon}
          eyeIcon={eyeIcon}
        />
      </PageBanner>

      <div className="relative -top-8 z-20 container mx-auto px-4 md:-top-16 lg:-top-30 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:gap-8">
          <DetailSidebar article={article} />

          <main className="grow space-y-3 text-zinc-800 lg:space-y-5 dark:text-zinc-200">
            <DetailContent annotation={annotation} />
            <DetailFiles
              articleId={article.id}
              roi={article.roi}
              contentFile={article.content_file}
              accessType={article.access_type}
            />
            <DetailAuthors authors={article.co_authors} />
            <DetailReferences references={article.references} />
            <DetailTags tags={article.tags} />
            <DetailStudyFields studyFields={article.study_fields} locale={locale} />

            <ReviewsSection journal={article.journal} />
          </main>
        </div>
      </div>
    </>
  );
};

export default ArticleDetail;
