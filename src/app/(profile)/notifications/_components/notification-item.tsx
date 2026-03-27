"use client";

import { FileText, Mail, Star, Clock, Trash2 } from "lucide-react";
import { cn } from "@/utils";
import { Notification } from "./types";

interface NotificationItemProps {
  notification: Notification;
}

export function NotificationItem({ notification: n }: NotificationItemProps) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden border bg-white transition-all hover:shadow-md dark:bg-zinc-900",
        !n.isRead ? "border-primary/20 shadow-sm" : "border-zinc-200 dark:border-zinc-800",
      )}
    >
      {!n.isRead && <div className="bg-primary absolute top-0 bottom-0 left-0 w-1" />}

      <div className="flex flex-col gap-4 p-4 md:flex-row md:gap-5 md:p-5">
        <div
          className={cn(
            "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 md:h-14 md:w-14 md:rounded-2xl",
            n.type === "article"
              ? "border-blue-100 bg-blue-50 text-blue-500"
              : n.type === "mention"
                ? "border-emerald-100 bg-emerald-50 text-emerald-500"
                : "border-zinc-100 bg-zinc-50 text-zinc-500",
          )}
        >
          {n.type === "article" && <FileText size={20} className="md:size-6" />}
          {n.type === "mention" && <Mail size={20} className="md:size-6" />}
          {n.type === "system" && <Star size={20} className="md:size-6" />}
        </div>

        <div className="flex-1 space-y-2 md:space-y-1">
          <div className="flex flex-col justify-between gap-1 md:flex-row md:items-center md:gap-4">
            <h3 className="text-sm font-bold tracking-tight text-zinc-900 uppercase md:text-base dark:text-zinc-100">
              {n.title}
            </h3>
            <div className="flex items-center gap-3 text-zinc-400 md:gap-4">
              <div className="flex items-center gap-1 text-[10px] md:text-[11px]">
                <Clock size={12} className="md:size-[14px]" />
                {n.time}
              </div>
              <span className="text-[10px] font-medium tracking-wider uppercase underline md:text-[11px]">
                {n.date}
              </span>
            </div>
          </div>

          <p className="max-w-4xl text-xs leading-relaxed text-zinc-600 md:text-sm dark:text-zinc-400">
            {n.message}
          </p>

          <div className="flex items-center justify-between pt-3 opacity-100 transition-opacity group-hover:opacity-100 md:pt-4 md:opacity-0">
            <div className="flex items-center gap-3 md:gap-4">
              <button className="text-primary text-[10px] font-extrabold tracking-tighter uppercase hover:underline md:text-[11px]">
                Tafsilotlar
              </button>
              <button className="text-[10px] font-extrabold tracking-tighter text-zinc-400 uppercase transition-colors hover:text-zinc-600 md:text-[11px]">
                O'qilgan
              </button>
            </div>
            <button className="p-2 text-zinc-300 transition-colors hover:text-red-500">
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
