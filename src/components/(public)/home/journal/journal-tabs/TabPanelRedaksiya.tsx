import { EditorialBoard } from './EditorialBoard';
import { JournalDetail } from '@/types';

interface TabPanelRedaksiyaProps {
  journal?: JournalDetail;
}

export function TabPanelRedaksiya({ journal }: TabPanelRedaksiyaProps) {
  return <EditorialBoard journal={journal} />;
}
