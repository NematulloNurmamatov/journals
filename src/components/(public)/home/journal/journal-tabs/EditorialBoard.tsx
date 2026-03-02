"use client";

import { useTranslation } from "@/contexts/TranslationContext";
import { JournalDetail } from "@/types";
import { getLocalizedContent } from "@/utils/formatters";

const styles = {
  sectionTitle:
    "font-ibm-sans font-bold text-primary dark:text-emerald-400 text-base sm:text-lg mb-1.5 sm:mb-2",
  subSectionTitle:
    "font-ibm-sans font-bold text-primary dark:text-emerald-400 text-[15px] sm:text-base mt-4 sm:mt-5 mb-1",
  body: "font-ibm-sans text-zinc-500 dark:text-zinc-400 text-sm sm:text-base leading-relaxed",
};

const BOARD_SECTIONS = [
  {
    title: "Tabiiy tolalarni dastlabki ishlash texnologiyasi;",
    members:
      "t.f.d., prof. A.Z.Mamatov, t.f.d., prof. A.Parpiyev, t.f.d., prof. M.Ergashov, t.f.n., prof., A.A.Ismailov, t.f.d., dots. SH.SH.Xakimov, t.f.n., prof A.M.Salimov, t.f.n., prof A.Safaev t.f.d., dots. X.S.Usmanov, PhD., dots. M.E.Ruzmetov, t.f.n. dots. M.A.Gapparova, PhD., prof. A.P.Mavlyanov, PhD., dots. T.Tuychiyev, PhD., dots. N.A.Navruzov, PhD., dots. M.M.Ochilov, PhD. SH.SH.Shuxratov, PhD., dots. M.D.Shoraxmedova, DSC, M.X.Axmedov, PhD., dots. E.Berdanov, PhD, S.Elmonov, PhD, B.N.Kuziyev, PhD, M.Bobomurodov, t.f.d., DSc., dots Kh.Abdugaffarov, PhD., I. Shamsiyev, PhD., F. Dustova, PhD., N. Muqimov, PhD., J.Mardonov, PhD., B.Bozorov, PhD., A.Atajanov.",
  },
  {
    title: "Ipak ishlab chiqarish texnologiyasi;",
    members:
      "t.f.d., prof. A.E.Gulamov, DSc. J.A.Axmedov, t.f.d., dots. K.R.Avazov, DSc Q.E.Sobirov, PhD., dots. X.X.Umirzakova, PhD., A.P.Eshmirzayev, PhD., M.A.Hakimova",
  },
  {
    title: "Yigirish texnologiyasi;",
    members:
      "t.f.n., dots. T.B.Murodov, t.f.n., dots. S.L.Matismailov, t.f.n., dots. A.P.Pirmatov, t.f.n., dots. SH.R.Fayzullayev, PhD., dots. O.O.Rajapov, PhD., dots. F.F.Raxmatullinov, PhD., K.Axmedov",
  },
  {
    title: "To'qimachilik matolari ishlab chiqarish texnologiyasi;",
    members:
      "t.f.d., prof. M.M.Muqimov, t.f.d., prof. N.R.Xanxodjayeva, DSc., D.N.Kadirova, t.f.d., dots. U.T.Abdullayev, t.f.n., dots. B.K.Xasanov, PhD., dots. B.D.Doniyorov, t.f.n., dots. M.A.Doniyorova, PhD. G.X.Gulyayeva, PhD. X.A.Xazratkulov, PhD. X.Y.Rasulov, PhD., dots. N.B.Yusupova, PhD., dots. O.A.Ortiqov, PhD., dots. U.R.Uzakova, PhD., v.b. dots. R.M.Yangiboyev",
  },
  {
    title: "To'qimachilik materialshunosligi;",
    members: "t.f.d., prof. S.A.Xamroyeva, t.f.n., prof. T.A.Ochilov, PhD. U.B.Rajabova",
  },
  {
    title: "Kimyoviy texnologiya;",
    members:
      "t.f.d., prof. D.B.Xudoyberdiyeva, t.f.d., prof. I.A.Nabiyeva, DSc., dots. M.X.Mirzaxmedova, t.f.n., dots. M.SH.Xasanova, t.f.n., dots. N.S.Amirova, PhD., dots. S.X.Karimov, t.f.n., dots., S.X.Xasanova, k.f.n., dots. SH.I.Karimov, PhD., dots. S.SH.Alimxanova.",
  },
  {
    title: "Tikuv buyumlari ishlab chiqarish texnologiyasi;",
    members:
      "t.f.d., prof. S.SH.Toshpulatov, t.f.d., prof. M.A.Mansurova, t.f.n., dots. M.Babadjanova, PhD., dots. A.B.Kasimova, PhD., B.A.Rasulmuxamedova",
  },
  {
    title: "Charm buyumlari ishlab chiqarish texnologiyasi;",
    members: "t.f.d., dots. A.Y.Toshev, t.f.d., dots. N.B.Mirzayev, PhD., dots. D.Z.Pazilova",
  },
  {
    title: "Matbaa texnologiyalari;",
    members:
      "t.f.d., prof. X.A.Babaxanova, PhD. I.A.Bulanov, PhD., dots. A.A.Djalilov, PhD., D.R.Safayeva",
  },
  {
    title: "Mehnat muxofazasi va texnika xavfsizligi;",
    members:
      "t.f.d., dots. O.M.Yo'ldosheva, t.f.n., S.T.Tuxtabayev, t.f.n., dots. I.Axmedov, PhD., J.S.Arabov, PhD., F.Sirojiddinov, PhD., N.Xusanova.",
  },
  {
    title: "Yengil sanoat korxonalari iqtisodiyoti;",
    members:
      "PhD. N.M.Muminova, PhD. M.X.Temirov, PhD. O.A.Davronov, PhD. I.B.Jumaniyazov, PhD., M.R.Xudoykulov, PhD., B.B.Djurayev, PhD. Z.X.Bazarov",
  },
  {
    title: "Soxaga tegishli fundamental fanlar, ingliz va nemis tili filologiyasi;",
    members: "DSc. F.Ikromxonova, PhD. G.Inamova, PhD. X.Boymonov",
  },
];

const DefaultEditorialBoard = () => (
  <>
    <h2 className={styles.sectionTitle}>Bosh muharrir:</h2>
    <p className={`${styles.body} mb-5`}>
      kimyo fanlari doktori, professor Adxam Salimovich Rafiqov.
    </p>

    <h2 className={styles.sectionTitle}>Bosh muharrir o&apos;rinbosari:</h2>
    <p className={`${styles.body} mb-5`}>
      texnika bo&apos;yicha falsafa doktori, dotsent Asror Mahmayusupovich Daminov
    </p>

    <h2 className={styles.sectionTitle}>Ma&apos;sul kotib:</h2>
    <p className={`${styles.body} mb-6`}>
      texnika bo&apos;yicha falsafa doktori, dotsent Nodir Amonovich Navruzov
    </p>

    <h2 className={styles.sectionTitle}>Tahririyat hay&apos;ati:</h2>

    <div className="mt-4 space-y-4">
      {BOARD_SECTIONS.map((section, index) => (
        <div key={index}>
          <h3 className={styles.subSectionTitle}>{section.title}</h3>
          <p className={styles.body}>{section.members}</p>
        </div>
      ))}
    </div>
  </>
);

interface EditorialBoardProps {
  journal?: JournalDetail;
}

export function EditorialBoard({ journal }: EditorialBoardProps) {
  const { locale } = useTranslation();
  const boardContent = getLocalizedContent(journal?.article_publish_conditions, locale);

  return (
    <div className="bg-brand-foreground border border-zinc-100 p-4 sm:p-6 lg:p-8 dark:border-zinc-800 dark:bg-zinc-900">
      {boardContent && boardContent.includes("board") ? (
        <div
          className="journal-board-content font-ibm-sans"
          dangerouslySetInnerHTML={{ __html: boardContent }}
        />
      ) : (
        <DefaultEditorialBoard />
      )}
    </div>
  );
}
