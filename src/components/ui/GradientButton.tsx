"use client";

import Link from "next/link";
import Image from "next/image";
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
    variantClasses = cn(
      "m-[1px] h-[calc(40px-2px)] w-[calc(100%-2px)] rounded-[inherit]",
      isDisabled
        ? "bg-zinc-100 dark:bg-zinc-800 text-zinc-400 dark:text-zinc-500"
        : "bg-white dark:bg-zinc-950 text-brand hover:bg-zinc-50 dark:hover:bg-zinc-900",
    );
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

  const outlineDisabledContainer = isOutline && isDisabled;

  return (
    <span
      className={cn(
        "inline-flex overflow-hidden",
        !isDisabled ? "cursor-pointer" : "cursor-not-allowed *:pointer-events-none",
        isDisabled && !outlineDisabledContainer && "opacity-80",
        // Only apply gradient background if it is NOT ghost variant and not disabled outline
        !isGhost && !isErrorOutline && !outlineDisabledContainer && containerClassName,
        outlineDisabledContainer && "bg-zinc-200 dark:bg-zinc-700",
        isGhost && "bg-transparent",
        isOutline && "items-center justify-center p-0",
        isErrorOutline && "items-center justify-center border border-red-500 bg-red-500 p-0",
      )}
    >
      {buttonElement}
    </span>
  );
}
