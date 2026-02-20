'use client';

import { useParams } from 'next/navigation';

import Image, { StaticImageData } from 'next/image';
import Link from 'next/link';
import { PageBanner, HeroTitle } from '@/components/shared';
import placeholderImg from '@/assets/image/img/bg.png';
import calendarIcon from '@/assets/image/icon/calendar.svg';
import eyeIcon from '@/assets/image/icon/eye.svg';

type NewsContentBlock =
    | { type: 'paragraph'; text: string }
    | { type: 'heading'; text: string }
    | { type: 'gallery'; images: (string | StaticImageData)[] };

interface NewsItem {
    title: string;
    date: string;
    views: number;
    image: string | StaticImageData;
    content: NewsContentBlock[];
}

const RELATED_NEWS = [
    {
        id: '2',
        title: 'Umumiy sintezning kelajagi',
        description: 'Strukturani tasdiqlashdan tortib met...',
        date: '30-apr, 2022',
        views: 760,
        image: placeholderImg,
    },
    {
        id: '3',
        title: 'Lityumsiz batareya juda arzon energiya saqlash uchun kuch...',
        description: "An'anaviy lityum-ioni batareyalarda...",
        date: '30-apr, 2022',
        views: 760,
        image: placeholderImg,
    },
    {
        id: '4',
        title: "Sirli elektridlar bilan tanishing. Ushbu kimyoviy g'alati narsa...",
        description: 'Bir asrga yaqin vaqt davomida geosi...',
        date: '30-apr, 2022',
        views: 760,
        image: placeholderImg,
    },
    {
        id: '5',
        title: "Shifokorlar Face-palm RFK Jr. ning eng yaxshi emlash bo'yi...",
        description: "O'tgan hafta podkastda vaktsinalarg...",
        date: '30-apr, 2022',
        views: 760,
        image: placeholderImg,
    },
];

export function NewsDetail() {
    const { id } = useParams();
    const news: NewsItem = {
        title: "Vodorod oqishini to'xtata olmagan NASA Artemis II ni ishga tushirishni martgacha kechiktiradi",
        date: '30-apr, 2022',
        views: 760,
        image: placeholderImg,
        content: [
            {
                type: 'paragraph',
                text: "NASA Artemis II missiyasining ishga tushirilishi, astronavtlarning 53 yildan ortiq vaqt ichida oyga birinchi parvozi, dushanba kuni yoqilg'i sinovidan so'ng yana bir oy kutishga to'g'ri keladi. \"Muhandislar ikki kunlik sinov davomida bir nechta qiyinchiliklarni engib o'tishdi va rejalashtirilgan ko'plab maqsadlarga erishdilar\", dedi NASA seshanba kuni erta tongda soxta ortga hisoblash yoki nam kiyim mashqlari (VDR) xulosasidan keyin qilgan bayonotida. \"Jamoalarga ma'lumotlarni ko'rib chiqish va ikkinchi ho'l kiyim mashqlarini o'tkazishga ruxsat berish uchun NASA endi martni parvoz sinovi uchun eng erta ishga tushirish imkoniyati sifatida nishonga oladi.\"",
            },
            {
                type: 'paragraph',
                text: "\"Muhandislar ikki kunlik sinov davomida bir nechta qiyinchiliklarni engib o'tishdi va rejalashtirilgan ko'plab maqsadlarga erishdilar\", dedi NASA seshanba kuni erta tongda soxta ortga hisoblash yoki nam kiyim mashqlari (VDR) xulosasidan keyin qilgan bayonotida. \"Jamoalarga ma'lumotlarni ko'rib chiqish va ikkinchi ho'l kiyim mashqlarini o'tkazishga ruxsat berish uchun NASA endi martni parvoz sinovi uchun eng erta ishga tushirish imkoniyati sifatida nishonga oladi.\"",
            },
            {
                type: 'paragraph',
                text: "Amaliyotni hisoblash muammolarni aniqlash va NASAga ishga tushirishdan oldin ularni tuzatish imkoniyatini berish uchun ishlab chiqilgan. Eng muhimi, sinov NASA hali ham takroriy vodorod oqishini to'liq hal qilmaganligini aniqladi, bu esa 2022 yilda Artemis I sinov parvozini bir necha oyga kechiktirdi. Artemis men nihoyat muhandislar oqishni bartaraf etish uchun vodorodni yuklash tartib-qoidalarini qayta ko'rib chiqqandan so'ng muvaffaqiyatli ishga tushirdim.",
            },
            {
                type: 'paragraph',
                text: "Endi Ikkinchi kosmik uchirish tizimi (SLS) raketasi birinchi marta ekipajni uchirish arafasida. Artemis II missiyasi oyning Janubiy qutbida insonlarni qurishlikka kelajak ekspeditsiyalar uchun yo'l ochib berdilar, 1972 yildan beri birinchi ekipaj oy parvoz oyning uzoq tomonida atrofida bir ko'chadan NASAnning Orion kosmik ichida to'rt astronavtlarni yuboradi.",
            },
            {
                type: 'paragraph',
                text: "Origa repetitsiya kirmasdan, NASA rasmiylari siliq sinov yakshanba, fevral 8 bilanoq Artemis II missiyasini ishga tushirish uchun yo'l tozalash umid. NASA har oy Artemis II uchun Orion kosmik kemasiga erkin qaytish traektoriyasi deb ataladigan va xavfsiz qayta kirish va chayqalish uchun yerga qaytib kelish uchun o'z orbitasida to'g'ri joyda bo'lganida, faqat bir nechta uchirish imkoniyatlariga ega.",
            },
            {
                type: 'paragraph',
                text: "Artemis II keyingi oy uchun birinchi ishga tushirish imkoniyati mart 6, 8 da ikki soatlik ochilish oynasi 29 pm EST (01:26 mart kuni UTC 7).",
            },
            {
                type: 'paragraph',
                text: "Artemis II qo'mondoni Rid Uayzman, uchuvchi Viktor Glover, missiya mutaxassisi Kristina Koch va kanadalik astronavt Jeremi Xansen 21 yanvardan beri tibbiy karantinda bo'lib, kosmosga uchishga tayyorgarlik ko'rayotgan astronavtlar uchun odatiy amaliyotdir. Endi ular Xyustondagi uy bazasida karantindan ozod qilinadi va mashg'ulotlarni davom ettiradi va yangi boshlanish sanasini kutadi.",
            },
            {
                type: 'heading',
                text: "Kun bo'yi roller coaster",
            },
            {
                type: 'paragraph',
                text: "NASAnning Artemis launch jamoasi, bir necha kilometr uzoqlikda, uning dengiz launch pad SLS raketa joylashgan, dushanba tushdan keyin operatsiyalarini avj boshladi, bir oz kechroq tufayli Florida spaceport sovuq harorat uchun rejalashtirilgan ortiq. Ishga tushirish guruhi birinchi navbatda o'ta sovuq yoqilg'ini SLS yadro bosqichiga yuklashni boshlaganidan ko'p o'tmay vodorod oqayotganini aniqladi.",
            },
            {
                type: 'paragraph',
                text: "Oqish taxminan uch yil oldin Artemida I Launch kampaniyasi paytida sodir bo'lgan joyda paydo bo'lgan. Suyuq vodorod va suyuq kislorod raketaning mobil uchirish platformasi bazasidan ko'tarilgan taxminan 30 fut balandlikdagi ikkita kulrang po'stlog'i bo'lgan dumli xizmat ustunining kindik (TSMUs) deb ataladigan SLS yadro bosqichiga er osti saqlash tanklaridan oqadi.",
            },
            {
                type: 'paragraph',
                text: "Vodorod eng samarali raketa yoqilg'ilaridan biridir, ammo uni boshqarish juda qiyin. Suyultirilgan vodorod yoqilg'i liniyasidagi muhrlar va boshqa yumshoq tovarlarning shakli va hajmini o'zgartirish uchun etarlicha sovuq, minus 423 va Farengeyt (minus 253 va Selsiy) da saqlanishi kerak.",
            },
            {
                type: 'paragraph',
                text: "Shu sababli, NASA muhandislari oz miqdordagi vodorod yonilg'i quyish liniyasidagi muhrlardan chiqib ketishini qabul qilishadi. Agentlik rasmiylarining ta'kidlashicha, 2022 yilda xavfsiz chegaraga yoqilg'i ulagichi atrofidagi korpusda vodorod gazining 4 foiz konsentratsiyasi bo'lgan.",
            },
            {
                type: 'gallery',
                images: [placeholderImg, placeholderImg],
            },
            {
                type: 'paragraph',
                text: "\"Muammoni hal qilishga urinishlar suyuq vodorod oqimini yadro bosqichiga to'xtatish, muhrlarni qayta tiklash uchun interfeysni isitish va yoqilg'i oqimini sozlash bilan bog'liq\", dedi NASA bayonotida.",
            },
            {
                type: 'paragraph',
                text: "NASA dushanba kuni kechqurun muammodan o'ta ketdi va 322 fut (98 metr) raketani 750 000 gallondan ortiq yoqilg'i bilan to'liq yukladi.",
            },
            {
                type: 'paragraph',
                text: "To'liq yonilg'i bilan, rahbarlari atrofida uchirish pad uchun closeout ekipaj yubordi 6 pm est (23:00 UTC) SLS raketa ustida o'tirgan Orion kosmik uchun Lyuk yopish.",
            },
            {
                type: 'paragraph',
                text: "Yopiq ekipaj lyukni yopish va Orion kosmik kemasiga mahkamlanish uchun kutilganidan ko'proq vaqt talab qildi. NASA ma'lumotlariga ko'ra, Orionning Lyuk bosimi bilan bog'liq bo'lgan xavf ixtiyor chiqib ketdi.",
            },
            {
                type: 'paragraph',
                text: "Va nihoyat, yaqin ekipaj raketadan xavfsiz masofada joylashganligi sababli, uchirish guruhi seshanba yarim tundan ko'p o'tmay sanashning so'nggi 10 daqiqasini boshlashga rozilik berdi.",
            },
        ],
    };
    console.log('id', id);

    return (
        <>
            <PageBanner>
                <HeroTitle title={news.title} />
            </PageBanner>

            <div className="relative -top-8 md:-top-20">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="flex flex-col lg:flex-row gap-6">

                        {/* ========== LEFT SIDEBAR: Related News ========== */}
                        <aside className="w-full lg:w-[340px] shrink-0 order-2 lg:order-1">
                            {/* Main image in sidebar */}
                            <div className="relative w-full aspect-video sm:aspect-[4/3] overflow-hidden mb-4 shadow-sm">
                                <Image
                                    src={news.image}
                                    alt={news.title}
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 1024px) 100vw, 340px"
                                />
                            </div>

                            {/* Related news cards */}
                            <div className="flex flex-col gap-3">
                                {RELATED_NEWS.map((item) => (
                                    <Link
                                        href={`/news/${item.id}`}
                                        key={item.id}
                                        className="bg-white dark:bg-zinc-800 overflow-hidden flex border border-zinc-100 dark:border-zinc-700 group hover:shadow-md transition-all duration-200"
                                    >
                                        <div className="relative w-[120px] h-[100px] shrink-0">
                                            <Image
                                                src={item.image}
                                                alt={item.title}
                                                fill
                                                className="object-cover"
                                                sizes="120px"
                                            />
                                        </div>
                                        <div className="p-2.5 flex flex-col flex-grow min-w-0">
                                            <h3 className="font-ibm-sans font-bold text-[12px] leading-[16px] text-brand dark:text-teal-400 mb-1 group-hover:text-brand/80 transition-colors cursor-pointer line-clamp-2">
                                                {item.title}
                                            </h3>
                                            <p className="font-ibm-sans text-zinc-500 dark:text-zinc-400 text-[11px] leading-[15px] mb-1.5 line-clamp-2">
                                                {item.description}
                                            </p>
                                            <div className="mt-auto flex items-center gap-4">
                                                <div className="flex items-center gap-1 text-zinc-400 dark:text-zinc-500">
                                                    <Image src={calendarIcon} alt="calendar" width={12} height={12} />
                                                    <span className="text-[10px] font-ibm-sans text-gray-foreground">{item.date}</span>
                                                </div>
                                                <div className="flex items-center gap-1 text-zinc-400 dark:text-zinc-500">
                                                    <Image src={eyeIcon} alt="eye" width={12} height={12} />
                                                    <span className="text-[10px] font-ibm-sans text-gray-foreground">{item.views}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </aside>

                        {/* ========== RIGHT: Main Content ========== */}
                        <main className="flex-grow order-1 lg:order-2">
                            <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-4 sm:p-6 md:p-8 lg:p-10">
                                {/* Meta info: date & views */}
                                <div className="flex flex-wrap items-center gap-4 sm:gap-8 mb-4 sm:mb-6">
                                    <div className="flex items-center gap-1.5">
                                        <Image src={calendarIcon} alt="calendar" width={16} height={16} />
                                        <span className="font-ibm-sans text-[13px] sm:text-[14px] leading-tight text-gray-foreground tracking-[0.16px]">
                                            {news.date}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <Image src={eyeIcon} alt="eye" width={16} height={16} />
                                        <span className="font-ibm-sans text-[13px] sm:text-[14px] leading-tight text-gray-foreground tracking-[0.16px]">
                                            {news.views}
                                        </span>
                                    </div>
                                </div>

                                {/* Article content */}
                                <div className="flex flex-col gap-4 sm:gap-5 text-[#1A1A1A] dark:text-zinc-300">
                                    {news.content.map((block, idx) => {
                                        if (block.type === 'paragraph') {
                                            return (
                                                <p
                                                    key={idx}
                                                    className="font-ibm-sans text-[14px] sm:text-[16px] leading-[22px] sm:leading-[26px] text-zinc-700 dark:text-zinc-400"
                                                >
                                                    {block.text}
                                                </p>
                                            );
                                        }
                                        if (block.type === 'heading') {
                                            return (
                                                <h2
                                                    key={idx}
                                                    className="font-ibm-sans font-bold text-base sm:text-xl text-brand dark:text-teal-400 mt-2 sm:mt-4"
                                                >
                                                    {block.text}
                                                </h2>
                                            );
                                        }
                                        if (block.type === 'gallery') {
                                            return (
                                                <div key={idx} className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 my-3 sm:my-4">
                                                    {block.images.map((imgSrc, imgIdx) => (
                                                        <div
                                                            key={imgIdx}
                                                            className="relative aspect-video sm:aspect-square md:aspect-video overflow-hidden shadow-sm"
                                                        >
                                                            <Image
                                                                src={imgSrc}
                                                                alt=""
                                                                fill
                                                                className="object-cover"
                                                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                                                            />
                                                        </div>
                                                    ))}
                                                </div>
                                            );
                                        }
                                        return null;
                                    })}
                                </div>
                            </div>
                        </main>

                    </div>
                </div>
            </div>
        </>
    );
}
