"use client";

import { useState } from "react";
import { JournalDetail } from "@/types";
import {
  JournalTabNav,
  type JournalTabId,
  TabPanelAsosiy,
  TabPanelMuallif,
  TabPanelRedaksiya,
  TabPanelEtika,
} from "./journal-tabs";

interface JournalTabsProps {
  journal?: JournalDetail;
}

const TAB_PANELS: Record<JournalTabId, React.ComponentType<{ journal?: JournalDetail }>> = {
  asosiy: TabPanelAsosiy,
  muallif: TabPanelMuallif,
  redaksiya: TabPanelRedaksiya,
  etika: TabPanelEtika,
};

export function JournalTabs({ journal }: JournalTabsProps) {
  const [activeTab, setActiveTab] = useState<JournalTabId>("asosiy");
  const ActivePanel = TAB_PANELS[activeTab];

  return (
    <div className="space-y-6">
      <JournalTabNav activeTab={activeTab} onTabChange={setActiveTab} />
      <div className="animate-in fade-in zoom-in-95 duration-300">
        <ActivePanel journal={journal} />
      </div>
    </div>
  );
}
