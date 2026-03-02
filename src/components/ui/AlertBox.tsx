"use client";

import { Info, AlertCircle, CheckCircle } from "lucide-react";
import { cn } from "@/utils";

interface AlertBoxProps {
  children: React.ReactNode;
  title?: string;
  variant?: "warning" | "error" | "info" | "success";
  className?: string;
}

export const AlertBox = ({ children, title, variant = "warning", className }: AlertBoxProps) => {
  const variantStyles = {
    warning: {
      container: "bg-[#FFF9DF] border-l-4 border-[#F1C21B]",
      iconColor: "text-[#F1C21B]",
      icon: Info,
    },
    error: {
      container: "bg-red-50 border-l-4 border-red-500",
      iconColor: "text-red-500",
      icon: AlertCircle,
    },
    info: {
      container: "bg-blue-50 border-l-4 border-blue-500",
      iconColor: "text-blue-500",
      icon: Info,
    },
    success: {
      container: "bg-green-50 border-l-4 border-green-500",
      iconColor: "text-green-500",
      icon: CheckCircle,
    },
  };

  const currentVariant = variantStyles[variant];
  const IconComponent = currentVariant.icon;

  return (
    <div
      className={cn(currentVariant.container, "flex items-start gap-3 rounded-r-lg p-4", className)}
    >
      <IconComponent
        className={cn("mt-0.5 h-4 w-4 shrink-0 md:h-8 md:w-8", currentVariant.iconColor)}
      />
      <div className="w-full space-y-1 text-sm">
        {title && (
          <p
            className={cn(
              "text-lg font-semibold md:text-xl",
              variant === "warning" ? "text-brand" : "text-inherit",
            )}
          >
            {title}
          </p>
        )}
        <div
          className={cn(variant === "warning" ? "text-brand" : "text-zinc-700 dark:text-zinc-300")}
        >
          {children}
        </div>
      </div>
    </div>
  );
};
