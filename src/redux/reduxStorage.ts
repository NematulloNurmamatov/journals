import { configureStore } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import type { TypedUseSelectorHook } from "react-redux";
import assignAuthorReducer from "./reducers/assignAuthor";
import journalReducer from "./reducers/journal";

export const store = configureStore({
  reducer: {
    assignAuthor: assignAuthorReducer,
    journal: journalReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware(),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

export type State = ReturnType<typeof store.getState>;
