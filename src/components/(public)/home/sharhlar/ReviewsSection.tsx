'use client';

import { SectionHeader } from '@/components/shared';
import { PlusIcon } from 'lucide-react';
import { ReviewCard } from './ReviewCard';
import avatar from '@/assets/image/img/image.png';

const MOCK_REVIEWS = [
  {
    id: '1',
    userName: 'Alisher Abdullaev',
    rating: 5,
    date: '21-dek, 2025',
    text: 'Bu jurnal, zamonaviy ijtimoiy fanlar va iqtisodiyotning o‘zgaruvchan aspektlarini yoritadi. Shuningdek, u analitik fikrlashni rivojlantirish va tadqiqotchilarni yangi muammolarni hal qilishga undaydi. Jurnalning maqsadi, turli sohalarda o‘zaro bog‘liqlikni o‘rganish va innovatsion yondashuvlarni qo‘llashdir.',
    avatarUrl: avatar,
  },
  {
    id: '2',
    userName: 'Sohibjon Qodirov',
    rating: 3.7,
    date: '10-yan, 2023',
    text: 'Bu jurnal, shuningdek, yangi tadqiqotlar orqali tahlil va baholashlarni taqdim etadi, bu esa nazariy va amaliy jihatlarni birlashtirishda muhim ahamiyatga ega. U yurtimizda bo‘layotgan ijtimoiy-iqtisodiy jarayonlar va ekotizim muammolari to‘g‘risida chuqur fikr yuritish imkonini beradi.',
    avatarUrl: null,
  },
  {
    id: '3',
    userName: 'Dilshodbek Murodov',
    rating: 5.3,
    date: '15-noy, 2022',
    text: 'Jurnal ilmiy tadqiqotlar uchun innovatsion g‘oyalar va yangi metodologiyalarni taqdim etadi. Mutaxassislar uchun zamonaviy texnologiyalarni o‘rganishda va amaliy tadqiqotlar otkazishda ziyorat qilish zarur. Jurnalning xalqaro darajadagi obro‘si u orqali chop etilgan maqolalar sifatiga ta’sir qiladi.',
    avatarUrl: null,
  },
  {
    id: '4',
    userName: 'Farruh Nazarov',
    rating: 4,
    date: '08-mart, 2024',
    text: 'To‘qimachilik va yengil sanoat sohasida tadqiqot olib borayotganlar uchun juda kerakli jurnal. Ayniqsa, dissertatsiya himoyasi oldidan maqola chiqarishda OAK ro‘yxatida borligi katta ahamiyatga ega. Jurnalda nafaqat texnologiya, balki soha iqtisodiyoti va ekologiya masalalari ham qamrab olingani tadqiqotchilar uchun qulay. Tahririyatning ilmiy yondashuvi va talablari yuqori darajada."',
    avatarUrl: null,
  },
];

export function ReviewsSection() {
  return (
    <section className="bg-zinc-100 dark:bg-zinc-900/30 ">
      <SectionHeader
        title="Sharhlar"
        buttonText="Sharh qoldirish"
        rightIcon={<PlusIcon size={20} />}
      />

      <div>
        {MOCK_REVIEWS.map((review) => (
          <ReviewCard key={review.id} {...review} />
        ))}
      </div>
    </section>
  );
}
