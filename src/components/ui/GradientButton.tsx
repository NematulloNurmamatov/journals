'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui';
import arrowRightIcon from '@/assets/image/icon/arrow-right-up-line.svg';
import { cn } from '@/lib/utils';

export interface GradientButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  showArrow?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  type?: 'button' | 'submit';
  className?: string;
  containerClassName?: string;
  variant?: 'solid' | 'outline' | 'ghost' | 'error-outline';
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
  type = 'button',
  className = '',
  containerClassName = 'bg-login-gradient',
  variant = 'solid',
}: GradientButtonProps) {
  const isOutline = variant === 'outline';
  const isGhost = variant === 'ghost';
  const isErrorOutline = variant === 'error-outline';

  const content = (
    <>
      {leftIcon && <span className="mr-1 flex items-center">{leftIcon}</span>}
      {children}
      {rightIcon && <span className="ml-1 flex items-center">{rightIcon}</span>}
      {showArrow && !rightIcon && (
        <Image src={arrowRightIcon} alt="" className="ml-2 w-4 h-4" />
      )}
    </>
  );

  const baseButtonClasses = "inline-flex items-center justify-center gap-2 px-4 font-ibm-sans font-normal text-base transition-opacity cursor-pointer border-0";

  let variantClasses = "";

  if (isOutline) {
    variantClasses = "bg-white dark:bg-zinc-950 text-brand m-[1px] h-[calc(40px-2px)] w-[calc(100%-2px)] rounded-[inherit] hover:bg-zinc-50 dark:hover:bg-zinc-900";
  } else if (isGhost) {
    variantClasses = "bg-transparent text-brand h-[40px] hover:bg-zinc-100 dark:hover:bg-zinc-800";
  } else if (isErrorOutline) {
    variantClasses = "bg-white dark:bg-zinc-950 text-red-500 hover:text-red-600 m-[1px] h-[calc(40px-2px)] w-[calc(100%-2px)] rounded-[inherit] hover:bg-red-50 dark:hover:bg-red-900/10";
  } else {
    // solid
    variantClasses = "text-white bg-transparent h-[40px] py-2 hover:bg-transparent hover:opacity-90 hover:text-white";
  }

  const finalClassName = cn(baseButtonClasses, variantClasses, className);

  const buttonElement = href ? (
    <Link href={href} className={finalClassName}>
      {content}
    </Link>
  ) : (
    <Button
      type={type}
      variant="ghost"
      onClick={onClick}
      className={finalClassName}
    >
      {content}
    </Button>
  );

  return (
    <span
      className={cn(
        "inline-flex overflow-hidden cursor-pointer",
        // Only apply gradient background if it is NOT ghost variant
        !isGhost && !isErrorOutline && containerClassName,
        isGhost && "bg-transparent",
        isOutline && "p-0 items-center justify-center",
        isErrorOutline && "p-0 items-center justify-center bg-red-500 border border-red-500"
      )}
    >
      {buttonElement}
    </span>
  );
}
