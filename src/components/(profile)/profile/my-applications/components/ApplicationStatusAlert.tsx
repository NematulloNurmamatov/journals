"use client";

import { Edit } from "lucide-react";
import { AlertBox, GradientButton } from "@/components/ui";

interface ApplicationStatusAlertProps {
  applicationId: number;
}

export function ApplicationStatusAlert({ applicationId }: ApplicationStatusAlertProps) {
  return (
    <AlertBox title="Texnik ekspertiza bosqichida jarayonda" variant="warning">
      <div className="space-y-4">
        <div>
          <p className="text-brand text-base leading-relaxed">
            Sizning arizangiz hozirda{" "}
            <strong className="text-zinc-900">Texnik ekspertiza bosqichida</strong>. Ushbu jarayon
            odatda 3-5 ish kunini oladi. Agar jurnal ushbu muddat ichida arizangizni ko&apos;rib
            chiqmasa{" "}
            <a href="#" className="inline text-blue-600 hover:underline">
              &quot;Shikoyat yuborish&quot;
            </a>{" "}
            tugmasi orqali &quot;ariza tekshirilmagan&quot; sababli shikoyat yuborishingiz mumkin.
            Biz sizning murojaatingizni albatta ko&apos;rib chiqamiz.
          </p>
        </div>
        <GradientButton
          href={`/my-applications/${applicationId}/edit`}
          leftIcon={<Edit className="h-4 w-4" />}
          className="inline-flex items-center gap-2"
        >
          Arizani tahrirlash
        </GradientButton>
      </div>
    </AlertBox>
  );
}
