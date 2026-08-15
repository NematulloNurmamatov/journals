"use client";

import { ReactNode } from "react";
import { QueryProvider } from "./QueryProvider";
import { TranslationProvider } from "@/contexts/TranslationContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { Provider } from "react-redux";
import { store } from "@/redux";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { TopLoader } from "@/components/shared";
import { FirebaseNotificationRoot } from "@/components/system/FirebaseNotificationRoot";
import { DynamicTitle } from "@/components/system/DynamicTitle";
import { JournalTypeTheme } from "@/components/system/JournalTypeTheme";
import { ErrorBoundary } from "@/components/shared";

interface ProvidersProps {
  children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <Provider store={store}>
      <QueryProvider>
        <ThemeProvider>
          <TopLoader />
          <TranslationProvider>
            <AuthProvider>
              <ErrorBoundary>
                <FirebaseNotificationRoot />
                <DynamicTitle />
                <JournalTypeTheme />
                {children}
              </ErrorBoundary>
            </AuthProvider>
          </TranslationProvider>
        </ThemeProvider>
      </QueryProvider>
    </Provider>
  );
}
