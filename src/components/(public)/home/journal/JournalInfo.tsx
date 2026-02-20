import { useTranslation } from "@/contexts/TranslationContext";
import { LockOpen, Calendar } from "lucide-react";
import { JournalDetail } from "@/types";
import { getArticleAccessLabel } from "@/constants/enums";
import { fullDateFormat } from "@/utils/dateFormats";

interface JournalInfoProps {
    journal?: JournalDetail;
}

export function JournalInfo({ journal }: JournalInfoProps) {
    const { t } = useTranslation();

    const formattedDate = journal?.date_of_established
        ? fullDateFormat(journal.date_of_established)
        : t('journal.info.dateValue');

    const accessTypeText = journal ? getArticleAccessLabel(journal.access_type) + ' kirish' : t('journal.info.typeValue');

    return (
        <div className="flex justify-between md:justify-start gap-6 sm:gap-16 lg:gap-24 p-5 sm:p-8 lg:p-8">
            {/* Journal Type */}
            <div className="flex flex-col gap-2 text-brand md:text-brand-foreground">
                <div className="flex items-center gap-2.5">
                    <LockOpen className="w-5 h-5 md:w-6 md:h-6 shrink-0" strokeWidth={1.5} />
                    <h3 className="font-ibm-sans text-lg md:text-xl font-normal wrap-break-words">
                        {accessTypeText}
                    </h3>
                </div>
                <p className="font-ibm-sans text-sm md:text-base opacity-80">
                    {t('journal.info.typeLabel')} {/* Jurnal turi */}
                </p>
            </div>

            {/* Created Date */}
            <div className="flex flex-col gap-2 text-brand md:text-brand-foreground">
                <div className="flex items-center gap-2.5">
                    <Calendar className="w-5 h-5 md:w-6 md:h-6 shrink-0" strokeWidth={1.5} />
                    <h3 className="font-ibm-sans text-lg md:text-xl font-normal">
                        {formattedDate}
                    </h3>
                </div>
                <p className="font-ibm-sans text-sm md:text-base opacity-80">
                    {t('journal.info.dateLabel')} {/* Tashkil etilgan sana */}
                </p>
            </div>
        </div>
    );
}
