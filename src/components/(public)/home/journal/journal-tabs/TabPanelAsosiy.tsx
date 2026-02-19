import { MostReadArticles } from "../../mostRead";
import { JournalStats } from "./JournalStats";
import { JournalDetail } from "@/types";

interface TabPanelAsosiyProps {
  journal?: JournalDetail;
}

export function TabPanelAsosiy({ journal }: TabPanelAsosiyProps) {
  return (
    <div className="space-y-8">
      <JournalStats journal={journal} />
      <MostReadArticles journalId={journal?.id} />
    </div>
  );
}
