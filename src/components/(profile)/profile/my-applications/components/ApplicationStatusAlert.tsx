"use client";

import { Edit } from "lucide-react";
import { AlertBox, GradientButton } from "@/components/ui";

export function ApplicationStatusAlert() {
    return (
        <AlertBox title="Texnik ekspertiza bosqichida jarayonda" variant="warning">
            <div className="space-y-4">
                <div>
                    <p className="text-brand text-base leading-relaxed">
                        Sizning arizangiz hozirda <strong className="text-zinc-900">Texnik ekspertiza bosqichida</strong>. Ushbu jarayon odatda 3–5 ish kunini oladi. Agar jurnal ushbu muddat ichida arizangizni ko'rib chiqmasa <a href="#" className="text-blue-600 hover:underline inline">"Shikoyat yuborish"</a> tugmasi orqali "ariza tekshirilmagan" sababli shikoyat yuborishingiz mumkin. Biz sizning murojaatingizni albatta ko'rib chiqamiz.
                    </p>
                </div>
                <GradientButton>
                    <Edit className="w-4 h-4" />
                    Arizani tahrirlash
                </GradientButton>
            </div>
        </AlertBox>
    );
}
