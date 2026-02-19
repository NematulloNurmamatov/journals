'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { authService } from '@/lib/api/services/auth.service';
import { TokenService } from '@/utils';

interface AuthContextType {
    isLoading: boolean;
    isAuthenticated: boolean;
    login: () => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = async () => {
        const token = TokenService.getToken();
        setIsAuthenticated(!!token);
        setIsLoading(false);
    };

    const login = async () => {
        setIsLoading(true);
        try {
            const data = await authService.authorizeUrl();
            if (data.status === 200 && data.data.login_url) {
                window.location.href = data.data.login_url;
            }
        } catch (error) {
            console.error('Login error:', error);
            throw error;
        } finally {
            setIsLoading(false);
        }
    };

    const logout = () => {
        TokenService.clearTokens();
        localStorage.removeItem('user');
        setIsAuthenticated(false);
        window.location.href = '/';
    };


    return (
        <AuthContext.Provider
            value={{
                isLoading,
                isAuthenticated,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
