import { MostReadArticles } from "../../mostRead";
import { JournalDetail } from "@/types";

interface TabPanelAsosiyProps {
  journal?: JournalDetail;
}

export function TabPanelAsosiy({ journal }: TabPanelAsosiyProps) {
  return (
    <div className="space-y-8">
      <MostReadArticles journalId={journal?.id} />
    </div>
  );
}
