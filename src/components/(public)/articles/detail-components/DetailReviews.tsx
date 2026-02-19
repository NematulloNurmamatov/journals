'use client';

import React from 'react';
import { PlusIcon } from 'lucide-react';
import { ReviewCard } from '@/components/(public)/home/sharhlar/ReviewCard';
import { SectionHeader } from '@/components/shared';

const DETAIL_REVIEWS = [
    {
        id: 1,
        userName: 'Alisher Abdullaev',
        rating: 5,
        date: '21-dek, 2025',
        text: "Bu jurnal, zamonaviy ijtimoiy fanlar va iqtisodiyotning o'zgaruvchan aspektlarini yoritadi. Shuningdek, u analitik fikrlashni rivojlantirish va tadqiqotchilarni yangi muammolarni hal qilishga undaydi.",
        avatarUrl: null as string | null,
    },
    {
        id: 2,
        userName: 'Alisher Abdullaev',
        rating: 5,
        date: '21-dek, 2025',
        text: "Bu jurnal, zamonaviy ijtimoiy fanlar va iqtisodiyotning o'zgaruvchan aspektlarini yoritadi. Shuningdek, u analitik fikrlashni rivojlantirish va tadqiqotchilarni yangi muammolarni hal qilishga undaydi.",
        avatarUrl: null as string | null,
    },
    {
        id: 3,
        userName: 'Alisher Abdullaev',
        rating: 5,
        date: '21-dek, 2025',
        text: "Bu jurnal, zamonaviy ijtimoiy fanlar va iqtisodiyotning o'zgaruvchan aspektlarini yoritadi. Shuningdek, u analitik fikrlashni rivojlantirish va tadqiqotchilarni yangi muammolarni hal qilishga undaydi.",
        avatarUrl: null as string | null,
    },
];

export const DetailReviews: React.FC = () => {
    return (
        <section>
            <SectionHeader
                title="Sharhlar"
                buttonText="Sharh qoldirish"
                rightIcon={<PlusIcon size={20} />}
            />

            <div className="space-y-6">
                {DETAIL_REVIEWS.map((rev) => (
                    <ReviewCard
                        key={rev.id}
                        userName={rev.userName}
                        rating={rev.rating}
                        date={rev.date}
                        text={rev.text}
                        avatarUrl={rev.avatarUrl}
                    />
                ))}
            </div>
        </section>
    );
};
