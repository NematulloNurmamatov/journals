import { EthicsPolicy } from "./EthicsPolicy";
import { JournalDetail } from "@/types";

interface TabPanelEtikaProps {
  journal?: JournalDetail;
}

export function TabPanelEtika({ journal }: TabPanelEtikaProps) {
  return <EthicsPolicy journal={journal} />;
}
