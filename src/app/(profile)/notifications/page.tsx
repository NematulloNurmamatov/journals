import { Suspense } from "react";
import PageLoading from "@/components/shared/PageLoading";
import { NotificationsView } from "./_components/notifications-view";

export default function NotificationsPage() {
  return (
    <Suspense fallback={<PageLoading />}>
      <NotificationsView />
    </Suspense>
  );
}
