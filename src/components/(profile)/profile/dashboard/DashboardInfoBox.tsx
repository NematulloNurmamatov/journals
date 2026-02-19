"use client";

import { AlertBox } from '@/components/ui';

export const DashboardInfoBox = () => {
    return (
        <AlertBox variant="warning" title="Eslatma">
            <p className="text-sm md:text-base">Iltimos profil ma'lumotlaringizni to'liq va aniq to'ldiring.</p>
            <ul className="list-none space-y-1.5 md:space-y-0.5 ml-0 mt-2">
                <li className="flex flex-col md:flex-row md:items-center gap-1.5 align-baseline">
                    <span className="flex items-center gap-1.5 shrink-0">
                        <span className="w-4 h-4 bg-green-500 rounded flex items-center justify-center text-white text-[10px] shrink-0">✓</span>
                        <span className="md:hidden text-sm font-medium">Ish joyi:</span>
                    </span>
                    <span className="text-sm md:text-base pl-5 md:pl-0">Ish joyingiz (Lavozim) yoki tahsil olayotgan muassasa (Bakalavr, Magistr, Mustaqil izlanuvchi, PhD, DSc va h.k.)</span>
                </li>
                <li className="flex flex-col md:flex-row md:items-center gap-1.5 align-baseline">
                    <span className="flex items-center gap-1.5 shrink-0">
                        <span className="w-4 h-4 bg-green-500 rounded flex items-center justify-center text-white text-[10px] shrink-0">✓</span>
                        <span className="md:hidden text-sm font-medium">H-index:</span>
                    </span>
                    <span className="text-sm md:text-base pl-5 md:pl-0">Scopus va Web of Science'dagi H-index ko'rsatkichlaringiz</span>
                </li>
            </ul>
            <p className="mt-2 text-brand text-sm md:text-base font-medium">To'g'ri ma'lumot kiritish tizimdagi reyting va tavsiyalar aniqligini ta'minlaydi.</p>
        </AlertBox>
    );
};
