"use client";

import { AlertBox } from "@/components/ui";

export const DashboardInfoBox = () => {
  return (
    <AlertBox variant="warning" title="Eslatma">
      <p className="text-sm md:text-base">
        Iltimos profil ma'lumotlaringizni to'liq va aniq to'ldiring.
      </p>
      <ul className="mt-2 ml-0 list-none space-y-1.5 md:space-y-0.5">
        <li className="flex flex-col gap-1.5 align-baseline md:flex-row md:items-center">
          <span className="flex shrink-0 items-center gap-1.5">
            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded bg-green-500 text-[10px] text-white">
              ✓
            </span>
            <span className="text-sm font-medium md:hidden">Ish joyi:</span>
          </span>
          <span className="pl-5 text-sm md:pl-0 md:text-base">
            Ish joyingiz (Lavozim) yoki tahsil olayotgan muassasa (Bakalavr, Magistr, Mustaqil
            izlanuvchi, PhD, DSc va h.k.)
          </span>
        </li>
        <li className="flex flex-col gap-1.5 align-baseline md:flex-row md:items-center">
          <span className="flex shrink-0 items-center gap-1.5">
            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded bg-green-500 text-[10px] text-white">
              ✓
            </span>
            <span className="text-sm font-medium md:hidden">H-index:</span>
          </span>
          <span className="pl-5 text-sm md:pl-0 md:text-base">
            Scopus va Web of Science'dagi H-index ko'rsatkichlaringiz
          </span>
        </li>
      </ul>
      <p className="text-brand mt-2 text-sm font-medium md:text-base">
        To'g'ri ma'lumot kiritish tizimdagi reyting va tavsiyalar aniqligini ta'minlaydi.
      </p>
    </AlertBox>
  );
};
