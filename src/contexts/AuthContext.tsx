"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useMemo,
  ReactNode,
} from "react";
import { TokenService } from "@/utils";
import { revokeFcmOnLogout } from "@/lib/api/revokeFcmOnLogout";
import { LoginModalByPhone } from "@/components/modals";

interface AuthContextType {
  isLoading: boolean;
  isAuthenticated: boolean;
  openLoginModal: (title?: string) => void;
  closeLoginModal: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [loginModalTitle, setLoginModalTitle] = useState("Tizimga kirish");

  // On mount: restore access token from httpOnly cookie
  useEffect(() => {
    async function restoreSession() {
      // First check if we already have a token in memory
      if (TokenService.isAuthenticated()) {
        setIsAuthenticated(true);
        setIsLoading(false);
        return;
      }

      // Try to get token from httpOnly cookie via server
      const session = await TokenService.getSession();
      if (session.authenticated && session.access_token) {
        // Restore both access and refresh tokens into memory so the
        // 401 interceptor can use the refresh_token as a fallback
        TokenService.setTokens(session.access_token, session.refresh_token ?? "");
        setIsAuthenticated(true);
      }
      setIsLoading(false);
    }

    restoreSession();
  }, []);

  const openLoginModal = useCallback((title?: string) => {
    setLoginModalTitle(title || "Tizimga kirish");
    setIsLoginModalOpen(true);
  }, []);

  const closeLoginModal = useCallback(() => {
    setIsLoginModalOpen(false);
    setLoginModalTitle("Tizimga kirish");
    setIsAuthenticated(TokenService.isAuthenticated());
  }, []);

  const logout = useCallback(() => {
    void (async () => {
      await revokeFcmOnLogout();
      TokenService.clearTokens();
      try {
        localStorage.removeItem("user");
      } catch {}
      setIsAuthenticated(false);
      window.location.href = "/";
    })();
  }, []);

  const contextValue = useMemo(
    () => ({ isLoading, isAuthenticated, openLoginModal, closeLoginModal, logout }),
    [isLoading, isAuthenticated, openLoginModal, closeLoginModal, logout],
  );

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
      <LoginModalByPhone
        open={isLoginModalOpen}
        onClose={closeLoginModal}
        title={loginModalTitle}
      />
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
