import { RootState } from "../reduxStorage";

export const getJournalConfig = (state: RootState) => state.journal.config;
export const getJournalDetail = (state: RootState) => state.journal.config?.journal;
export const getJournalId = (state: RootState) => state.journal.journalId;
export const getJournalWebsiteUrl = (state: RootState) => state.journal.config?.website_url;
export const getJournalConf = (state: RootState) => state.journal.config?.conf;
export const getJournalConfigType = (state: RootState) => state.journal.config?.conf?.type;
export const getJournalLanguageId = (state: RootState) =>
  state.journal.config?.conf?.journal_language_id;
export const getJournalConfigId = (state: RootState) => state.journal.config?.id;
export const getJournalConfigIsActive = (state: RootState) => state.journal.config?.is_active;
export const getJournalConfigCreatedAt = (state: RootState) => state.journal.config?.created_at;
export const getJournalConfigUpdatedAt = (state: RootState) => state.journal.config?.updated_at;
