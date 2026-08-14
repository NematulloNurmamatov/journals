"use client";

import { Component, ReactNode } from "react";
import { AppErrorFallback } from "@/components/shared/AppErrorFallback";

interface ErrorBoundaryProps {
  children: ReactNode;
  /**
   * Brendlangan zaxira ko'rinish o'rniga qo'yiladi. Bitta vidjetni o'rab
   * turgan chegara uchun — u yerda to'liq ekranli xato sahifasi mutanosib
   * bo'lmaydi.
   */
  fallback?: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

/**
 * React daraxtining istalgan joyidagi render xatolarini tutadi va bo'sh ekran
 * o'rniga umumiy zaxira ko'rinishni chizadi. Next'ning `error.tsx` fayllari
 * marshrut darajasidagi xatolarni ushlaydi; bu esa ulardan pastdagi
 * komponentlar uchun.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return <AppErrorFallback error={this.state.error} onReset={this.handleReset} />;
    }

    return this.props.children;
  }
}
