"use client";

import { useTranslation } from "@/contexts/TranslationContext";
import { JournalDetail } from "@/types";
import { getLocalizedContent } from "@/utils/formatters";

const styles = {
  sectionTitle:
    "font-ibm-sans font-semibold text-primary dark:text-primary text-base sm:text-lg mb-2 sm:mb-3",
  subTitle:
    "font-ibm-sans font-semibold text-primary dark:text-primary text-sm sm:text-base mt-3 sm:mt-4 mb-1.5 sm:mb-2",
  body: "font-ibm-sans text-zinc-500 dark:text-zinc-400 text-sm sm:text-base leading-relaxed mb-2.5 sm:mb-3",
  list: "font-ibm-sans text-zinc-500 dark:text-zinc-400 text-sm sm:text-base leading-relaxed list-disc pl-5 sm:pl-6 space-y-1 mb-2.5 sm:mb-3",
  numberedList:
    "font-ibm-sans text-zinc-500 dark:text-zinc-400 text-sm sm:text-base leading-relaxed list-decimal pl-5 sm:pl-6 space-y-1 mb-2.5 sm:mb-3",
};

const DefaultManuscriptRules = () => (
  <>
    <section className="mb-6">
      <h2 className={styles.sectionTitle}>Qo&apos;lyozmani taqdim etish.</h2>
      <p className={styles.body}>
        Maqola original bo&apos;lishi kerak (kamida 75% original), mualliflik huquqi jurnalga
        o&apos;tishi va boshqa jurnallarda ko&apos;rib chiqilayotgan bo&apos;lmasligi shart. Barcha
        mualliflar va ish olib borilgan tashkilot tomonidan tasdiqlangan qo&apos;lyozma o&apos;zbek,
        rus va ingliz tillarida taqdim etilishi mumkin.
      </p>
    </section>

    <section className="mb-6">
      <h2 className={styles.sectionTitle}>Biz nimani chop etamiz?</h2>
      <p className={styles.body}>
        &quot;TO&apos;QIMACHILIK VA YENGIL SANOAT SOHASIDA INNOVATSION TADQIQOTLAR JURNALI&quot;
        quyidagi yo&apos;nalishlardagi ilmiy tadqiqotlarni nashr etadi:
      </p>
      <ul className={styles.list}>
        <li>tabiiy tolani dastlabki ishlash texnologiyasi;</li>
        <li>ipak ishlab chiqarish texnologiyasi;</li>
        <li>yigirish texnologiyasi;</li>
        <li>to&apos;qimachilik matolari ishlab chiqarish texnologiyasi;</li>
        <li>to&apos;qimachilik materialshunosligi;</li>
        <li>to&apos;qimachilik sanoati kimyoviy texnologiyasi;</li>
        <li>tikuv buyumlari ishlab chiqarish texnologiyasi;</li>
        <li>charm buyumlari ishlab chiqarish texnologiyasi;</li>
        <li>matbaa texnologiyalari;</li>
        <li>mehnat muhofazasi va texnika xavfsizligi;</li>
        <li>
          to&apos;qimachilik materiallari bo&apos;yicha yangi ishlanmalar, jumladan dastlabki
          xomashyo, tolalar, tolali to&apos;qimalar va noto&apos;qima materiallar,
          to&apos;qimachilik kompozitsiyalari kabi boshqa materiallar haqida;
        </li>
        <li>to&apos;qimachilik va yengil sanoat mashina va mexanizmlari;</li>
        <li>tarmoqning iqtisodiy va ekologik muammolari.</li>
      </ul>
    </section>

    <section className="mb-6">
      <h2 className={styles.sectionTitle}>
        Jurnal chop etish uchun maqolalarning quyidagi turlarini ko&apos;rib chiqadi:
      </h2>

      <h3 className={styles.subTitle}>Ilmiy maqola sifatida:</h3>
      <ol className={styles.numberedList}>
        <li>
          Asl tadqiqot yuzasidan maqola (3000 dan 6000 gacha so&apos;zdan, 15 dan ortiq havola
          etilgan manbadan iborat);
        </li>
        <li>
          Tahliliy maqola (6000 dan 9000 gacha so&apos;zdan, 60 dan ortiq havola etilgan manbadan
          iborat).
        </li>
      </ol>

      <h3 className={styles.subTitle}>Ilmiy ma&apos;ruza tezislari sifatida:</h3>
      <p className={styles.body}>
        Ilmiy ma&apos;ruza tezislari 1 dan 3 betgacha (300 dan 1000 gacha so&apos;z), mavjud ishlab
        chiqarish korxonalaridagi haqiqiy muammolar va ularning yechimlari haqida bo&apos;lishi
        kerak.
      </p>
    </section>

    <section className="mb-6">
      <h2 className={styles.sectionTitle}>Taqrizdan o&apos;tkazish</h2>
      <p className={styles.body}>
        Barcha maqolalar ikki tomonlama yashirin ekspertlar tomonidan ko&apos;rib chiqiladi:
        taqrizchining ismi muallifga, muallifning ismi taqrizchiga oshkor etilmaydi (taqrizchi
        o&apos;zini o&apos;zi oshkor qilishni xohlasa bundan mustasno). Har bir maqolani kamida ikki
        ta taqrizchi tekshiradi.
      </p>
      <p className={styles.body}>
        Taqriz jarayoni qisqa muddatda amalga oshiriladi, tahririyat qarori odatda 4–6 hafta ichida
        qabul qilinadi. Nashr qilish to&apos;g&apos;risida yakuniy qaror tahririyat kengashi
        tomonidan qabul qilinadi.
      </p>
    </section>

    <section className="mb-6">
      <h2 className={styles.sectionTitle}>Nashr etish etikasi</h2>
      <p className={styles.body}>
        Jurnal akademik tadqiqotlarni himoya qilish va &quot;Nashr etish etikasi&quot; qoidalariga
        qat&apos;iy rioya qilishga intiladi. Boshqa mualliflarning materiallaridan ruxsatsiz
        foydalanish taqiqlanadi; boshqa manbalardan olingan jumla va iboralar iqtibos keltirilishi
        shart. Tahririyat plagiatni tekshirish huquqini o&apos;zida saqlaydi.
      </p>
    </section>

    <section className="mb-6">
      <h2 className={styles.sectionTitle}>Maqola qo&apos;lyozmasini yozilishi</h2>
      <p className={styles.body}>
        Qo&apos;lyozmada quyidagi bo&apos;limlar majburiy ko&apos;rsatiladi:
      </p>
      <ul className={styles.list}>
        <li>Titul varag&apos;i;</li>
        <li>Annotatsiya;</li>
        <li>Kalit so&apos;zlar;</li>
        <li>Kirish;</li>
        <li>Materiallar va usullar;</li>
        <li>Natijalar va ularning tahlili;</li>
        <li>Xulosalar;</li>
        <li>Adabiyotlar ro&apos;yxati.</li>
      </ul>

      <h3 className={styles.subTitle}>Titul varag&apos;ida ko&apos;rsatiladi:</h3>
      <ul className={styles.list}>
        <li>
          Muallif(lar)ning familiyasi, ismi, sharifi (o&apos;zbek, ingliz, rus tillarida berilishi
          shart) va ORCID raqami;
        </li>
        <li>
          Maqolaning qisqa va ma&apos;noli nomi (o&apos;zbek, ingliz, rus tillarida berilishi
          shart);
        </li>
        <li>
          Mualliflarning ishlash joyi, tashkilot, bo&apos;lim (kafedra), shahar (o&apos;zbek,
          ingliz, rus tillarida berilishi shart);
        </li>
        <li>Muallif(lar)ning aniq va faol elektron manzili hamda telefon raqami.</li>
      </ul>

      <h3 className={styles.subTitle}>Annotatsiya:</h3>
      <p className={styles.body}>
        Annotatsiya 150 dan 300 gacha so&apos;zdan iborat bo&apos;lishi kerak. Qisqartmalar va
        iqtiboslar keltirilmasin.
      </p>

      <h3 className={styles.subTitle}>Kalit so&apos;zlar:</h3>
      <p className={styles.body}>4 dan 6 gacha kalit so&apos;z keltiriladi.</p>

      <h3 className={styles.subTitle}>Kirish</h3>
      <p className={styles.body}>
        Kirish bo&apos;limida tadqiqotning dolzarbligi, maqsadi, vazifalari va ilmiy yangiligi
        qisqacha bayon etiladi.
      </p>
    </section>
  </>
);

interface ManuscriptRulesProps {
  journal?: JournalDetail;
}

export function ManuscriptRules({ journal }: ManuscriptRulesProps) {
  const { locale } = useTranslation();
  const rules = getLocalizedContent(journal?.rule, locale);

  return (
    <div className="bg-brand-foreground border border-zinc-100 p-4 sm:p-6 lg:p-8 dark:border-zinc-800 dark:bg-zinc-900">
      <h1 className="font-ibm-sans text-brand mb-6 text-lg font-normal sm:mb-8 sm:text-xl lg:text-2xl dark:text-emerald-400">
        Maqola qo&apos;lyozmasini taqdim etish qoidalari
      </h1>

      {rules ? (
        <div
          className="journal-rules-content font-ibm-sans wrap-break-words"
          dangerouslySetInnerHTML={{ __html: rules }}
        />
      ) : (
        <DefaultManuscriptRules />
      )}
    </div>
  );
}
