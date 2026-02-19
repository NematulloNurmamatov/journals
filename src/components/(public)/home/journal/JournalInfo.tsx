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
        <div className="flex gap-x-[120px] px-7.5 py-12.5">
            {/* Journal Type */}
            <div className="flex flex-col gap-2.5 text-white">
                <div className="flex items-center gap-2.5">
                    <LockOpen className="w-6 h-6 shrink-0" strokeWidth={1.5} />
                    <h3 className="font-ibm-sans text-lg md:text-xl font-normal">
                        {accessTypeText}
                    </h3>
                </div>
                <p className="font-ibm-sans text-sm md:text-base opacity-80">
                    {t('journal.info.typeLabel')}
                </p>
            </div>

            {/* Created Date */}
            <div className="flex flex-col gap-2.5 text-white">
                <div className="flex items-center gap-2.5">
                    <Calendar className="w-6 h-6 shrink-0" strokeWidth={1.5} />
                    <h3 className="font-ibm-sans text-lg md:text-xl font-normal">
                        {formattedDate}
                    </h3>
                </div>
                <p className="font-ibm-sans text-sm md:text-base opacity-80">
                    {t('journal.info.dateLabel')}
                </p>
            </div>
        </div>
    );
}
