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

  useEffect(() => {
    const token = TokenService.getToken();
    setIsAuthenticated(!!token);
    setIsLoading(false);
  }, []);

  const openLoginModal = useCallback((title?: string) => {
    setLoginModalTitle(title || "Tizimga kirish");
    setIsLoginModalOpen(true);
  }, []);

  const closeLoginModal = useCallback(() => {
    setIsLoginModalOpen(false);
    setLoginModalTitle("Tizimga kirish");
    const token = TokenService.getToken();
    setIsAuthenticated(!!token);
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
