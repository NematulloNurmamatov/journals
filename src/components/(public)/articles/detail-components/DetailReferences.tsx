'use client';

import React from 'react';
import { Reference } from '@/types';
import { SectionHeader } from '@/components/shared';

interface DetailReferencesProps {
    references: Reference[] | null;
}

export const DetailReferences: React.FC<DetailReferencesProps> = ({ references }) => {
    return (
        <section>
            <SectionHeader title="Foydalanilgan adabiyotlar" />
            <div className="bg-white dark:bg-zinc-900 p-2.5">
                <ol className="space-y-1 list-none pl-0">
                    {(references || []).map((ref: Reference, index: number) => (
                        <li key={ref.id} className="flex gap-4">
                            <span className="shrink-0 font-ibm-sans font-normal text-gray-foreground text-lg tabular-nums pt-0.5">
                                {index + 1}.
                            </span>
                            <p className="font-ibm-sans font-normal text-[20px] leading-[28px] tracking-normal  text-primary-foreground flex-1 min-w-0">
                                {ref.name}
                            </p>
                        </li>
                    ))}
                    {!references?.length && (
                        <p className="font-ibm-sans text-zinc-400 dark:text-zinc-500 italic">Ma'lumot mavjud emas.</p>
                    )}
                </ol>
            </div>
        </section>
    );
};
