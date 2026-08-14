"use client";

import { SubscriptionExpiredPage } from "@/components/shared/SubscriptionExpiredPage";
import { useJournalDetail } from "@/lib/api/hooks/useJournal";

/**
 * Obunasi tugagan journalda sayt o'rniga ogohlantirish sahifasini ko'rsatadi.
 *
 * Ilgari bu tekshiruv faqat `(public)` layoutda edi, ya'ni `/profile`,
 * `/my-applications` va `/article-create` obuna tugagach ham ochilaverardi.
 *
 * Diqqat: bu **ko'rinadigan to'siq**, kirish nazorati emas. Backend obunasi
 * tugagan journalning maqola va nashr endpointlarini to'smaydi, shuning uchun
 * API'ga to'g'ridan-to'g'ri murojaat qilgan odam kontentni oladi.
 */
export function SubscriptionGate({ children }: { children: React.ReactNode }) {
  const { isSubscriptionExpired, subscriptionExpiredHostname } = useJournalDetail();

  if (isSubscriptionExpired) {
    return <SubscriptionExpiredPage hostname={subscriptionExpiredHostname ?? ""} />;
  }

  return <>{children}</>;
}

export default SubscriptionGate;
