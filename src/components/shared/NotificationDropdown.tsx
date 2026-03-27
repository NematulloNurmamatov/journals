"use client";

import React, { useState, useRef, useEffect } from "react";
import { Bell, CheckCheck, Trash2, Mail, FileText, Star, ArrowRight } from "lucide-react";
import { cn } from "@/utils";
import { GradientButton } from "@/components/ui";
import { useRouter } from "next/navigation";

interface Notification {
  id: number;
  type: "article" | "mention" | "system";
  title: string;
  message: string;
  time: string;
  isRead: boolean;
}

const FAKE_NOTIFICATIONS: Notification[] = [
  {
    id: 1,
    type: "article",
    title: "Maqola qabul qilindi",
    message:
      'Sizning "Raqamli iqtisodiyot" mavzusidagi maqolangiz tahririyat tomonidan qabul qilindi.',
    time: "2 soat oldin",
    isRead: false,
  },
  {
    id: 2,
    type: "mention",
    title: "Yangi sharh",
    message: "Fayzullo Yusupov sizning maqolangizga sharh qoldirdi.",
    time: "5 soat oldin",
    isRead: false,
  },
  {
    id: 3,
    type: "system",
    title: "Profil tasdiqlandi",
    message: "Sizning mualliflik profilingiz muvaffaqiyatli tasdiqlandi.",
    time: "Kecha",
    isRead: true,
  },
];

export function NotificationDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState(FAKE_NOTIFICATIONS);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const deleteNotification = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "group relative rounded-full p-2 text-zinc-600 transition-all hover:bg-zinc-100 active:scale-90 dark:text-zinc-400 dark:hover:bg-zinc-800",
          isOpen && "bg-zinc-100 dark:bg-zinc-800",
        )}
        aria-label="Bildirishnomalar"
      >
        <Bell
          size={20}
          className={cn(
            "text-primary transition-transform group-hover:rotate-12",
            isOpen && "rotate-0",
          )}
        />
        {unreadCount > 0 && (
          <span className="animate-in zoom-in absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-red-500 text-[10px] font-bold text-white dark:border-zinc-900">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="animate-in fade-in slide-in-from-top-2 absolute right-0 z-[150] mt-2 w-80 origin-top-right overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-2xl duration-200 md:w-96 dark:border-zinc-800 dark:bg-zinc-900">
          {/* Header */}
          <div className="flex items-center justify-between border-b bg-zinc-50/50 px-4 py-3 dark:border-zinc-800 dark:bg-zinc-800/50">
            <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">Bildirishnomalar</h3>
            <button
              onClick={markAllAsRead}
              className="text-primary flex items-center gap-1 text-[11px] font-medium hover:underline"
            >
              <CheckCheck size={14} />
              Hammasini o'qilgan deb belgilash
            </button>
          </div>

          {/* List */}
          <div className="max-h-[400px] overflow-y-auto">
            {notifications.length > 0 ? (
              <div className="divide-y dark:divide-zinc-800">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className={cn(
                      "group relative cursor-pointer p-4 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800/50",
                      !n.isRead && "bg-primary/5 dark:bg-primary/10",
                    )}
                  >
                    <div className="flex gap-3">
                      <div
                        className={cn(
                          "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border",
                          n.type === "article"
                            ? "border-blue-100 bg-blue-50 text-blue-500"
                            : n.type === "mention"
                              ? "border-emerald-100 bg-emerald-50 text-emerald-500"
                              : "border-zinc-100 bg-zinc-50 text-zinc-500",
                        )}
                      >
                        {n.type === "article" && <FileText size={18} />}
                        {n.type === "mention" && <Mail size={18} />}
                        {n.type === "system" && <Star size={18} />}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="mb-0.5 flex items-center justify-between">
                          <p className="truncate pr-6 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                            {n.title}
                          </p>
                          <span className="text-[10px] whitespace-nowrap text-zinc-400">
                            {n.time}
                          </span>
                        </div>
                        <p className="line-clamp-2 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                          {n.message}
                        </p>
                      </div>
                    </div>
                    {/* Delete button (hidden by default) */}
                    <button
                      onClick={(e) => deleteNotification(e, n.id)}
                      className="absolute top-4 right-4 p-1 text-zinc-300 opacity-0 transition-all group-hover:opacity-100 hover:text-red-500"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-12 text-center">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-zinc-50 dark:bg-zinc-800">
                  <Bell className="h-6 w-6 text-zinc-300" />
                </div>
                <p className="text-sm text-zinc-500">Bildirishnomalar mavjud emas</p>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="border-t bg-zinc-50/50 p-3 dark:border-zinc-800 dark:bg-zinc-800/50">
            <GradientButton
              variant="ghost"
              className="w-full justify-center gap-2 py-2 text-xs"
              onClick={() => {
                setIsOpen(false);
                router.push("/notifications");
              }}
            >
              Barcha bildirishnomalarni ko'rish
              <ArrowRight size={14} />
            </GradientButton>
          </div>
        </div>
      )}
    </div>
  );
}
