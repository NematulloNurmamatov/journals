'use client';

import { useParams } from 'next/navigation';

// Asset Imports
import eyeIcon from '@/assets/image/icon/eye.svg';
import lockIcon from '@/assets/image/icon/lock.svg';
import calendarIcon from '@/assets/image/icon/calendar.svg';
import quoteIcon from '@/assets/image/icon/quoto.png';

// Hook and Util Imports
import { Skeleton, PageBanner, HeroTitle } from '@/components/shared';
import { useArticleDetail } from '@/lib/api/hooks';
import { useTranslation } from '@/contexts/TranslationContext';
import { getLocalizedContent } from '@/utils/formatters';
import { fullDateFormat } from '@/utils/dateFormats';

import { DetailHeader } from './detail-components/DetailHeader';
import { DetailSidebar } from './detail-components/DetailSidebar';
import { DetailContent } from './detail-components/DetailContent';
import { DetailFiles } from './detail-components/DetailFiles';
import { DetailAuthors } from './detail-components/DetailAuthors';
import { DetailReferences } from './detail-components/DetailReferences';
import { DetailTags } from './detail-components/DetailTags';
import { DetailReviews } from './detail-components/DetailReviews';


const ArticleDetail = () => {
    const { id } = useParams();
    const { locale } = useTranslation();
    const { data: response, isLoading, error } = useArticleDetail(id as string);
    const article = response?.data;

    if (isLoading) {
        return (
            <div className="bg-[#F4F4F4] dark:bg-zinc-950 min-h-screen pb-20 pt-16">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="max-w-4xl mx-auto text-center mb-12">
                        <Skeleton className="h-10 w-3/4 mx-auto mb-4" />
                        <div className="flex justify-center gap-8">
                            <Skeleton className="h-4 w-24" />
                            <Skeleton className="h-4 w-24" />
                            <Skeleton className="h-4 w-24" />
                        </div>
                    </div>
                    <div className="flex flex-col lg:flex-row gap-8">
                        <aside className="w-full lg:w-80 shrink-0 space-y-6">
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
            <div className="min-h-screen flex flex-col items-center justify-center p-4">
                <h1 className="text-2xl font-bold text-zinc-800 mb-4">Maqola topilmadi</h1>
                <p className="text-zinc-500">Kechirasiz, so'ralgan maqola tizimda mavjud emas.</p>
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

            <div className="container mx-auto px-4 lg:px-8 relative z-20 -top-8 md:-top-16 lg:-top-30">
                <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
                    <DetailSidebar article={article} />

                    <main className="grow space-y-6 lg:space-y-10 text-zinc-800 dark:text-zinc-200">
                        <DetailContent annotation={annotation} quoteIcon={quoteIcon} />
                        <DetailFiles articleId={article.id} roi={article.roi} />
                        <DetailAuthors authors={article.co_authors} />
                        <DetailReferences references={article.references} />
                        <DetailTags studyFields={article.study_fields} locale={locale} />
                        <DetailReviews />
                    </main>
                </div>
            </div>
        </>
    );
};

export default ArticleDetail;
