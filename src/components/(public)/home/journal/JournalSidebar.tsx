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
    <div className="absolute left-0 top-1 bottom-1 w-2 bg-zinc-100 dark:bg-zinc-800 rounded-s-sm z-0" />

    {/* Main slanted container */}
    <div className="relative ml-2 bg-white dark:bg-zinc-900 shadow-[4px_4px_10px_rgba(0,0,0,0.05)] py-4 px-6 -skew-x-10 border-r border-y border-zinc-100 dark:border-zinc-800 transition-transform hover:translate-x-1">
      {/* Content (counter-skewed to be straight) */}
      <div className="skew-x-10 flex items-center justify-between gap-2">
        <span className="text-lg text-zinc-600 dark:text-zinc-400">
          {label}:
        </span>
        <span className="text-base font-semibold text-brand">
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
      <h3 className="text-xl font-semibold text-brand px-1">
        Bosh muharrir
      </h3>
      <div className="bg-brand-foreground flex flex-col items-center justify-center p-8 min-h-75">
        {isLoading ? (
          <div className="animate-pulse flex flex-col items-center">
            <div className="w-28 h-40 bg-gray-200 dark:bg-zinc-800 rounded mb-4" />
            <div className="h-4 w-32 bg-gray-200 dark:bg-zinc-800 rounded" />
          </div>
        ) : isError ? (
          <div className="flex flex-col items-center justify-center p-4 text-center">
            <p className="text-red-500 font-medium bg-red-50 p-3 rounded text-sm">
              Ma&apos;lumot yuklashda xatolik
            </p>
          </div>
        ) : editor ? (
          <div className="flex flex-col items-center">
            <div className="relative w-32 h-44 mb-6  bg-white p-1 -rotate-12 skew-y-12 transform transition-transform border border-gray-200">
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
                  <User className="w-12 h-12 text-gray-400 rotate-6" />
                </div>
              )}
            </div>

            <h4 className="text-xl font-medium text-[#004953] dark:text-cyan-400 text-center mb-2 leading-tight">
              {editor.full_name}
            </h4>

            {editor.science_id && (
              <p className="text-base font-ibm-sans text-zinc-600 dark:text-zinc-400 font-medium tracking-wide">
                {editor.science_id}
              </p>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center w-full h-full">
            <div className="relative w-28 h-40 bg-[#E0F7FA]/50 dark:bg-cyan-950/20 border border-cyan-100 dark:border-cyan-900 rounded-lg flex items-center justify-center mb-6 overflow-hidden">
              <div className="absolute inset-x-0 top-0 h-full bg-[#E0F7FA] dark:bg-cyan-950/40 -skew-y-3 origin-top-left border-b border-cyan-100 dark:border-cyan-900" />
              <User className="relative w-12 h-12 text-[#004953] dark:text-cyan-400 z-10 fill-[#004953] dark:fill-cyan-400 opacity-80" />
            </div>
            <p className="text-lg font-semibold text-[#004953] dark:text-cyan-400 text-center uppercase">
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
          className="w-full shadow-lg rounded-sm"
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
