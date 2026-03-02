"use client";

import placeholderImg from "@/assets/image/img/bg.png";
import { NewsList, type NewsItem } from "./NewsList";
import { PageBanner, HeroTitle } from "@/components/shared";

const NEWS_DATA: NewsItem[] = [
  {
    id: "1",
    title:
      "Vodorod oqishini to'xtata olmagan NASA Artemis II ni ishga tushirishni martgacha kechiktiradi...",
    description:
      "NASA Artemis II missiyasining ishga tushirilishi, astronavtlarning 53 yildan ortiq vaqt ichida oyga birinchi parvozi, dushanba kuni yoqilg'i sinovidan so'ng yana bir oy kutishga to'g'ri keladi. \"Muhandislar ikki kunlik sinov davomida bir nechta qiyinchiliklarni engib o'tishdi va rejalashtirilgan ko'plab maqsadlarga erishdilar\", dedi NASA seshanba kuni yanada qisqartirilgan xulolasidan keyin.",
    date: "30-apr, 2022",
    views: 760,
    image: placeholderImg,
    type: "featured",
  },
  {
    id: "2",
    title: "Sudya qoidalari energetika bo'limi iqlim ishchi guruhi noqonuniy edi...",
    description:
      "Juma kuni sudya Trump ma'muriyati o'zining iqlim bo'yicha ishchi guruhini tuzishda qonunni buzgan deb qaror qildi va u issiqxona gazlari to'g'risidagi qoidalarni bekor qilishga qaratilgan hisobotini e'lon qildi. Ishni nazorat qiluvchi sudya hukumat iqlim bo'yicha ishchi guruhga rasmiy maslahat organi sifatida qarashga harakat qilganini, shu bilan birga bunday organlarni boshqaradigan ko'plab qonuniy talablarga bo'ysunmasligini aniqladi.",
    date: "30-apr, 2022",
    views: 760,
    image: placeholderImg,
    type: "medium",
  },
  {
    id: "3",
    title: "Aminokislotalar organik molekulalarni chiral tugunlarga to'qishadi...",
    description:
      "Aminokislotalarni hidrofobik organik molekulaga biriktirish ularni tashqi shablonlarga yoki chiral rezolyutsiyaga bo'lgan ehtiyojni chetlab o'tib, aniq qo'l bilan noyob, tugunli tuzilmalarga o'z-o'zini yig'ishga imkon beradi. Yondashuv chiral, mexanik ravishda bir-biriga bog'langan molekulalarni bir qadamda etkazib beradi va molekulyar tanib olish, sezish va assimetrik kataliz uchun yangi imkoniyatlar ochadi.",
    date: "30-apr, 2022",
    views: 760,
    image: placeholderImg,
    type: "medium",
  },
  {
    id: "4",
    title: "Umumiy sintezning kelajagi",
    description:
      "Strukturani tasdiqlashdan tortib metodologiyani takomillashtirishgacha, murakkab tabiiy mahsulotlarni ishlab chiqarish o'nlab yillar davomida organik sintezda innovatsiyalar...",
    date: "30-apr, 2022",
    views: 760,
    image: placeholderImg,
    type: "small",
  },
  {
    id: "5",
    title: "Sirli elektridlar bilan tanishing. Ushbu kimyoviy g'alati narsalar nima uchun...",
    description:
      "Bir asrga yaqin vaqt davomida geofiziklar bir sir haqida o'ylashdi: Yerning engilroq elementlari qaerga ketdi? Quyosh va ba'zi met...",
    date: "30-apr, 2022",
    views: 760,
    image: placeholderImg,
    type: "small",
  },
  {
    id: "6",
    title: "Lityumsiz batareya juda arzon energiya saqlash uchun kuchlanish to'sig'ini buzadi",
    description:
      "An'anaviy lityum-ion batareyalardan farqli o'laroq, natriy-oltingugurtli batareyalar energiyani anod sifatida metall natriy v...",
    date: "30-apr, 2022",
    views: 760,
    image: placeholderImg,
    type: "small",
  },
  {
    id: "7",
    title:
      "Shifokorlar Face-palm RFK Jr. ning eng yaxshi emlash bo'yicha maslahatchisi sifatida...",
    description:
      "O'tgan hafta podkastda vaktsinalarga qarshi Sog'liqni saqlash kotibi Robert Kennedi nomidagi federal vaktsina bo'yicha masla...",
    date: "30-apr, 2022",
    views: 760,
    image: placeholderImg,
    type: "small",
  },
  {
    id: "8",
    title: "Taniqli atrof-muhit salomatligi jurnali yo'qolib ketdi, ammo u o'tish davrida",
    description:
      "When the 53-year-old preeminent scientific journal Environmental Health Perspectives, published by the US National Institutes of Health (NIH), went dark at the beginning of December there was concern in the research community. This shutdown followed an announcement in April that the journal was no longer accepting new submissions because of funding constraints at the NIH and its National Institute of Environmental Health Sciences (NIEHS) that funds and operates EHP. But Chemistry...",
    date: "30-apr, 2022",
    views: 760,
    image: placeholderImg,
    type: "medium",
  },
  {
    id: "9",
    title:
      "Apellyatsiya sudi Kongress tadqiqot xarajatlarini qisqartirishni to'sib qo'yganiga rozi...",
    description:
      "Trump ma'muriyati milliy Sog'liqni saqlash institutlariga (NIH) universitetlar uchun tadqiqotlarni moliyalashtirishni tubdan kamaytirishni buyurganida, ilmiy tadqiqotlarga doimiy hujumga aylanishining dastlabki belgilaridan biri paydo bo'ldi. Bilvosita xarajatlar deb ataladigan ushbu mablag'lar muassasa tadqiqotchilari grant olganda beriladi. Ular tadqiqot loyihasi bilan bevosita bog'liq bo'lmagan xarajatlarni qoplaydi, masalan, kommunal xizmatlar, tadqiqot hayvonlari uchun inshootlar va...",
    date: "30-apr, 2022",
    views: 760,
    image: placeholderImg,
    type: "medium",
  },
];

const News = () => {
  return (
    <>
      <PageBanner>
        <HeroTitle title="Yangiliklar" />
      </PageBanner>

      <div className="relative -top-8 md:-top-20">
        <div className="container mx-auto px-4 lg:px-8">
          <NewsList items={NEWS_DATA} />
        </div>
      </div>
    </>
  );
};

export default News;
