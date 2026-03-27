"use client";

import { NotificationHeader } from "./_components/notification-header";
import { NotificationItem } from "./_components/notification-item";
import { EmptyNotifications } from "./_components/empty-notifications";
import { Notification } from "./_components/types";

const NOTIFICATIONS: Notification[] = [
  {
    id: 1,
    type: "article",
    title: "Maqola qabul qilindi",
    message:
      "Sizning \"Raqamli iqtisodiyotda sun'iy intellekt\" mavzusidagi maqolangiz tahririyat tomonidan qabul qilindi va chop etish uchun navbatga qo'yildi.",
    time: "2 soat oldin",
    isRead: false,
    date: "27-Mart, 2024",
  },
  {
    id: 2,
    type: "mention",
    title: "Yangi sharh",
    message:
      'Fayzullo Yusupov sizning maqolangizga sharh qoldirdi: "Mavzu juda dolzarb yoritilgan, tahlillar uchun rahmat."',
    time: "5 soat oldin",
    isRead: false,
    date: "27-Mart, 2024",
  },
  {
    id: 3,
    type: "system",
    title: "Profil tasdiqlandi",
    message:
      "Tabriklaymiz! Sizning mualliflik profilingiz barcha tekshiruvlardan o'tdi va muvaffaqiyatli tasdiqlandi.",
    time: "Kecha",
    isRead: true,
    date: "26-Mart, 2024",
  },
  {
    id: 4,
    type: "article",
    title: "Maqola ko'rib chiqilmoqda",
    message: "Sizning yangi topshirgan maqolangiz taqrizlash jarayoniga yuborildi.",
    time: "2 kun oldin",
    isRead: true,
    date: "25-Mart, 2024",
  },
];

export default function NotificationsPage() {
  return (
    <div className="animate-in fade-in space-y-6 py-4 duration-500 md:space-y-8 md:py-8">
      <NotificationHeader />

      <div className="grid grid-cols-1 gap-3 md:gap-4">
        {NOTIFICATIONS.map((notification) => (
          <NotificationItem key={notification.id} notification={notification} />
        ))}

        {NOTIFICATIONS.length === 0 && <EmptyNotifications />}
      </div>
    </div>
  );
}
