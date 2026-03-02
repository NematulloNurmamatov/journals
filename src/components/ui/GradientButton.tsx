"use client";

import Link from "next/link";
import Image from "next/image";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui";
import arrowRightIcon from "@/assets/image/icon/arrow-right-up-line.svg";
import { cn } from "@/lib/utils";

export interface GradientButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  showArrow?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  type?: "button" | "submit";
  className?: string;
  containerClassName?: string;
  variant?: "solid" | "outline" | "ghost" | "error-outline";
  isLoading?: boolean;
  disabled?: boolean;
}

/**
 * GradientButton - A reusable button component with a gradient background support.
 * Can be used as a link or a regular button.
 */
export function GradientButton({
  children,
  onClick,
  href,
  showArrow = false,
  leftIcon,
  rightIcon,
  type = "button",
  className = "",
  containerClassName = "bg-login-gradient",
  variant = "solid",
  isLoading,
  disabled,
}: GradientButtonProps) {
  const isOutline = variant === "outline";
  const isGhost = variant === "ghost";
  const isErrorOutline = variant === "error-outline";

  const content = (
    <>
      {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {!isLoading && leftIcon && <span className="mr-1 flex items-center">{leftIcon}</span>}
      {children}
      {!isLoading && rightIcon && <span className="ml-1 flex items-center">{rightIcon}</span>}
      {!isLoading && showArrow && !rightIcon && (
        <Image src={arrowRightIcon} alt="" className="ml-2 h-4 w-4" />
      )}
    </>
  );

  const isDisabled = disabled || isLoading;

  const baseButtonClasses =
    "inline-flex items-center justify-center gap-2 px-4 font-ibm-sans font-normal text-base transition-opacity cursor-pointer border-0";

  let variantClasses = "";

  if (isOutline) {
    variantClasses =
      "bg-white dark:bg-zinc-950 text-brand m-[1px] h-[calc(40px-2px)] w-[calc(100%-2px)] rounded-[inherit] hover:bg-zinc-50 dark:hover:bg-zinc-900";
  } else if (isGhost) {
    variantClasses = "bg-transparent text-brand h-[40px] hover:bg-zinc-100 dark:hover:bg-zinc-800";
  } else if (isErrorOutline) {
    variantClasses =
      "bg-white dark:bg-zinc-950 text-red-500 hover:text-red-600 m-[1px] h-[calc(40px-2px)] w-[calc(100%-2px)] rounded-[inherit] hover:bg-red-50 dark:hover:bg-red-900/10";
  } else {
    // solid
    variantClasses =
      "text-white bg-transparent h-[40px] py-2 hover:bg-transparent hover:opacity-90 hover:text-white";
  }

  const finalClassName = cn(baseButtonClasses, variantClasses, className);

  const buttonElement = href ? (
    isDisabled ? (
      <span className={cn(finalClassName, "pointer-events-none opacity-50")}>{content}</span>
    ) : (
      <Link href={href} className={finalClassName}>
        {content}
      </Link>
    )
  ) : (
    <Button
      type={type}
      variant="ghost"
      onClick={onClick}
      disabled={isDisabled}
      isLoading={isLoading}
      className={finalClassName}
    >
      {content}
    </Button>
  );

  return (
    <span
      className={cn(
        "inline-flex cursor-pointer overflow-hidden",
        // Only apply gradient background if it is NOT ghost variant
        !isGhost && !isErrorOutline && containerClassName,
        isGhost && "bg-transparent",
        isOutline && "items-center justify-center p-0",
        isErrorOutline && "items-center justify-center border border-red-500 bg-red-500 p-0",
        isDisabled && "pointer-events-none cursor-not-allowed",
      )}
    >
      {buttonElement}
    </span>
  );
}
