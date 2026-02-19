"use client";

import { ProfilePageTitle } from "@/components/layouts/profile/profile-page-title";

interface ArticleDetailItem {
    label: string;
    value: string;
}

const articleDetails: ArticleDetailItem[] = [
    {
        label: "Maqola nomi (Uzbek)",
        value: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500"
    },
    {
        label: "Maqola nomi (Russian)",
        value: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500"
    },
    {
        label: "Maqola nomi (English)",
        value: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500"
    },
    {
        label: "Fan yunalishi",
        value: "Amaliy matematika"
    },
    {
        label: "Tili",
        value: "Uzbek"
    },
    {
        label: "Kalit so'zlar",
        value: "#Technology, #Suniy #intelekt, #matematika"
    },
    {
        label: "Maqola annotatsiyasi (Uzbek)",
        value: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum."
    },
    {
        label: "Maqola annotatsiyasi (Russian)",
        value: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum."
    },
    {
        label: "Maqola annotatsiyasi (English)",
        value: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum."
    }
];

export function ArticleInfo() {
    return (
        <div className="space-y-2 md:space-y-4">
            <ProfilePageTitle title="Maqola ma'lumotlari" />
            <div className="overflow-hidden">
                {articleDetails.map((item, index) => (
                    <div
                        key={index}
                        className={`flex flex-col md:flex-row mb-2 md:mb-0  ${index % 2 === 0 ? 'bg-brand-foreground' : 'bg-brand-foreground md:bg-transparent'}`}
                    >
                        <div className="w-full md:w-1/3 p-2 md:py-3 md:px-4 font-normal text-brand/80 text-lg">
                            {item.label}
                        </div>
                        <div className="w-full md:w-2/3 p-2 md:py-3 md:px-4 text-brand font-semibold tracking-wide border-t md:border-t-0 md:border-l border-brand-50">
                            {item.value}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
