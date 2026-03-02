import { ManuscriptRules } from "./ManuscriptRules";
import { JournalDetail } from "@/types";

interface TabPanelMuallifProps {
  journal?: JournalDetail;
}

export function TabPanelMuallif({ journal }: TabPanelMuallifProps) {
  return <ManuscriptRules journal={journal} />;
}
