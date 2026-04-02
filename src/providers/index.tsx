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
              <FirebaseNotificationRoot />
              {children}
            </AuthProvider>
          </TranslationProvider>
        </ThemeProvider>
      </QueryProvider>
    </Provider>
  );
}
