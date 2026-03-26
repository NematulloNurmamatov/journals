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
import { LoginModalByPhone } from "@/components/modals";

// ─── OAuth (eski tizim — comment qilindi) ──────────────────────────────────
// import { authService } from "@/lib/api/services/auth.service";
// const login = async () => {
//   setIsLoading(true);
//   try {
//     const data = await authService.authorizeUrl();
//     if (data.status === 200 && data.data.login_url) {
//       window.location.href = data.data.login_url;
//     }
//   } catch (error) { console.error("Login error:", error); throw error; }
//   finally { setIsLoading(false); }
// };
// ──────────────────────────────────────────────────────────────────────────────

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
    // Token yangilandi — authenticated holatini qayta tekshiramiz
    const token = TokenService.getToken();
    setIsAuthenticated(!!token);
  }, []);

  const logout = useCallback(() => {
    TokenService.clearTokens();
    localStorage.removeItem("user");
    setIsAuthenticated(false);
    window.location.href = "/";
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
