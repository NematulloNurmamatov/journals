'use client';

import { User } from 'lucide-react';
import Image from 'next/image';
import logo from '@/assets/image/img/bg.png';
import { JournalDetail, ChiefEditor } from '@/types';
import { ConnectedSystems } from '@/components/shared';
import { PRICE_DIVISOR } from '@/constants';
import { useChiefEditor } from '@/lib/api/hooks';

interface JournalSidebarProps {
  journal?: JournalDetail;
}

const ISSNItem = ({ label, value }: { label: string; value: string | number }) => (
  <div className="relative group">
    {/* Gray indicator on the left */}
    <div className="absolute left-0 top-1 bottom-1 w-2 bg-zinc-100 rounded-s-sm z-0" />

    {/* Main slanted container */}
    <div className="relative ml-2 bg-brand-foreground shadow-[4px_4px_10px_rgba(0,0,0,0.05)] py-2.5 sm:py-4 px-4 sm:px-6 -skew-x-10 border-r border-y border-zinc-100 transition-transform hover:translate-x-1">
      {/* Content (counter-skewed to be straight) */}
      <div className="skew-x-10 flex items-center justify-between gap-2">
        <span className="text-sm sm:text-lg text-zinc-600">
          {label}:
        </span>
        <span className="text-sm sm:text-base font-semibold text-brand">
          {value}
        </span>
      </div>
    </div>
  </div>
);

const EditorSection = ({ editor, isLoading, isError }: { editor?: ChiefEditor; isLoading?: boolean; isError?: boolean }) => {
  const photoUrl = editor?.photo
    ? `${process.env.NEXT_PUBLIC_FILE_URL?.replace(/\/$/, '')}/${editor.photo}`
    : null;

  return (
    <div className="space-y-3">
      <h3 className="text-lg sm:text-xl font-semibold text-brand px-1">
        Bosh muharrir
      </h3>
      <div className="bg-brand-foreground p-4 sm:p-8">
        {isLoading ? (
          <div className="animate-pulse flex flex-row lg:flex-col items-center gap-4 lg:gap-0">
            <div className="w-20 h-28 sm:w-28 sm:h-40 bg-gray-200 rounded shrink-0 lg:mb-4" />
            <div className="h-4 w-32 bg-gray-200 rounded" />
          </div>
        ) : isError ? (
          <div className="flex flex-col items-center justify-center p-4 text-center">
            <p className="text-red-500 font-medium bg-red-50 p-3 rounded text-sm">
              Ma&apos;lumot yuklashda xatolik
            </p>
          </div>
        ) : editor ? (
          <div className="flex flex-row lg:flex-col items-center gap-4 lg:gap-0">
            <div className="relative shrink-0 w-24 h-32 sm:w-28 sm:h-36 lg:w-32 lg:h-40 lg:mb-6 bg-brand-foreground p-1 transition-transform border border-gray-200">
              {photoUrl ? (
                <div className="relative w-full h-full overflow-hidden">
                  <Image
                    src={photoUrl}
                    alt={editor.full_name}
                    fill
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                  <User className="w-10 h-10 sm:w-12 sm:h-12 text-gray-400" />
                </div>
              )}
            </div>

            <div className="flex flex-col lg:items-center">
              <h4 className="text-base sm:text-lg lg:text-xl font-medium text-brand lg:text-center mb-1 lg:mb-2 leading-tight">
                {editor.full_name}
              </h4>

              {editor.science_id && (
                <p className="text-sm sm:text-base font-ibm-sans text-brand/60 font-medium tracking-wide">
                  {editor.science_id}
                </p>
              )}
            </div>
          </div>
        ) : (
          <div className="flex flex-row lg:flex-col items-center gap-4 lg:gap-0 lg:justify-center">
            <div className="relative shrink-0 w-20 h-28 sm:w-24 sm:h-32 bg-[#E0F7FA]/50 border border-cyan-100 rounded-lg flex items-center justify-center lg:mb-6 overflow-hidden">
              <div className="absolute inset-x-0 top-0 h-full bg-[#E0F7FA] -skew-y-3 origin-top-left border-b border-cyan-100" />
              <User className="relative w-10 h-10 sm:w-12 sm:h-12 text-brand z-10 fill-brand opacity-80" />
            </div>
            <p className="text-base sm:text-lg font-semibold text-brand lg:text-center uppercase">
              Muharrir biriktirilmagan
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export function JournalSidebar({ journal }: JournalSidebarProps) {
  const { data: response, isLoading, isError } = useChiefEditor(journal?.id || 0);
  const chiefEditor = response?.data?.[0];

  const coverImage = journal?.cover_image_url
    ? `${process.env.NEXT_PUBLIC_FILE_URL?.replace(/\/$/, '')}/${journal.cover_image_url}`
    : logo;

  const issnData = [
    { label: 'Online ISSN', value: journal?.issn_online || '-' },
    { label: 'Print ISSN', value: journal?.issn || '-' },
    { label: 'Chop etish narxi', value: journal?.publishing_price ? `${(journal.publishing_price / PRICE_DIVISOR).toLocaleString()} so‘m` : '-' },
  ];

  return (
    <aside className="w-full shrink-0 space-y-6">
      <div>
        <Image
          src={coverImage}
          alt="journal cover"
          width={400}
          height={600}
          className="object-contain w-full shadow-lg"
        />
      </div>

      <div className="space-y-4">
        {issnData.map((item, index) => (
          <ISSNItem key={index} label={item.label} value={item.value} />
        ))}
      </div>

      <EditorSection editor={chiefEditor} isLoading={isLoading} isError={isError} />

      <ConnectedSystems />
    </aside>
  );
}
