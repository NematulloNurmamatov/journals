'use client';

import React from 'react';
import { StudyField } from '@/types';
import { getLocalizedContent } from '@/utils/formatters';
import { Tag } from '@/components/ui/Tag';
import { SectionHeader } from '@/components/shared';

interface DetailTagsProps {
    studyFields: StudyField[] | null;
    locale: string;
}

export const DetailTags: React.FC<DetailTagsProps> = ({ studyFields, locale }) => {
    return (
        <section>
            <SectionHeader title="Teglar" />
            <div className="flex flex-wrap gap-2">
                {(studyFields || []).map((field: StudyField) => (
                    <Tag key={field.id}>
                        {getLocalizedContent(field.name, locale)}
                    </Tag>
                ))}
            </div>
        </section>
    );
};
