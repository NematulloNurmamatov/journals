import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { JournalConfig } from "@/types";

interface JournalState {
  config: JournalConfig | null;
  journalId: number | null;
}

const initialState: JournalState = {
  config: null,
  journalId: null,
};

export const journalReducer = createSlice({
  name: "journal",
  initialState,
  reducers: {
    setJournalConfig: (state, { payload }: PayloadAction<JournalConfig>) => {
      state.config = payload;
      state.journalId = payload.journal_id;
    },
    clearJournalConfig: (state) => {
      state.config = null;
      state.journalId = null;
    },
  },
});

export const { setJournalConfig, clearJournalConfig } = journalReducer.actions;
export default journalReducer.reducer;
