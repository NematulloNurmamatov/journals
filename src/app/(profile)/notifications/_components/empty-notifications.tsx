"use client";

import { Bell } from "lucide-react";

export function EmptyNotifications() {
  return (
    <div className="rounded-2xl border border-dashed border-zinc-200 bg-white py-20 text-center dark:border-zinc-700 dark:bg-zinc-900/40">
      <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-zinc-50 dark:bg-zinc-800">
        <Bell size={40} className="text-zinc-200 dark:text-zinc-600" />
      </div>
      <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
        Hech qanday bildirishnoma yo&apos;q
      </h3>
      <p className="mt-2 max-w-sm px-4 text-sm text-zinc-500 dark:text-zinc-400">
        Hozircha sizda bildirishnomalar mavjud emas. Yangi xabarlar kelganda shu yerda
        ko&apos;rinadi.
      </p>
    </div>
  );
}
