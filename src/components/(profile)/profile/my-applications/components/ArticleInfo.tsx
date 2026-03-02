"use client";

import { ProfilePageTitle } from "@/components/layouts/profile/profile-page-title";

interface ArticleDetailItem {
  label: string;
  value: string;
}

const articleDetails: ArticleDetailItem[] = [
  {
    label: "Maqola nomi (Uzbek)",
    value:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500",
  },
  {
    label: "Maqola nomi (Russian)",
    value:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500",
  },
  {
    label: "Maqola nomi (English)",
    value:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500",
  },
  {
    label: "Fan yunalishi",
    value: "Amaliy matematika",
  },
  {
    label: "Tili",
    value: "Uzbek",
  },
  {
    label: "Kalit so'zlar",
    value: "#Technology, #Suniy #intelekt, #matematika",
  },
  {
    label: "Maqola annotatsiyasi (Uzbek)",
    value:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
  },
  {
    label: "Maqola annotatsiyasi (Russian)",
    value:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
  },
  {
    label: "Maqola annotatsiyasi (English)",
    value:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
  },
];

export function ArticleInfo() {
  return (
    <div className="space-y-2 md:space-y-4">
      <ProfilePageTitle title="Maqola ma'lumotlari" />
      <div className="overflow-hidden">
        {articleDetails.map((item, index) => (
          <div
            key={index}
            className={`mb-2 flex flex-col md:mb-0 md:flex-row ${index % 2 === 0 ? "bg-brand-foreground" : "bg-brand-foreground md:bg-transparent"}`}
          >
            <div className="text-brand/80 w-full p-2 text-lg font-normal md:w-1/3 md:px-4 md:py-3">
              {item.label}
            </div>
            <div className="text-brand border-brand-50 w-full border-t p-2 font-semibold tracking-wide md:w-2/3 md:border-t-0 md:border-l md:px-4 md:py-3">
              {item.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
