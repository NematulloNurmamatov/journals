import { RootState } from "../reduxStorage";

export const getJournalConfig = (state: RootState) => state.journal.config;
export const getJournalDetail = (state: RootState) => state.journal.config?.journal;
export const getJournalId = (state: RootState) => state.journal.journalId;
