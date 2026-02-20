'use client';

import { SectionHeader } from '@/components/shared';
import { Tag } from '@/components/ui/Tag';
import { StudyField } from '@/types';

interface StudyFieldsProps {
  studyFields: StudyField[];
}

export function StudyFields({ studyFields }: StudyFieldsProps) {
  if (!studyFields.length) return null;

  return (
    <section className="pb-4 sm:pb-5">
      <SectionHeader title="Fan yo'nalishlari" />
      <div className="flex flex-wrap gap-2 sm:gap-2.5">
        {studyFields.map((area) => (
          <Tag key={area.id}>{area.name.uz}</Tag>
        ))}
      </div>
    </section>
  );
}
