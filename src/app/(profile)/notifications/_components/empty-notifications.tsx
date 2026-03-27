"use client";

import { Bell } from "lucide-react";

export function EmptyNotifications() {
  return (
    <div className="rounded-xl border border-dashed bg-white py-20 text-center">
      <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-zinc-50">
        <Bell size={40} className="text-zinc-200" />
      </div>
      <h3 className="text-lg font-semibold text-zinc-900">Hech qanday bildirishnoma yo'q</h3>
      <p className="text-zinc-500">Hozircha sizda bildirishnomalar mavjud emas.</p>
    </div>
  );
}
