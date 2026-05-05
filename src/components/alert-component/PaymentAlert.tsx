"use client";

import React from "react";
import { X } from "lucide-react";
import Image from "next/image";
import { AlertBox, GradientButton } from "@/components/ui";
import { cn } from "@/lib/utils";
import paymeLogo from "@/assets/image/img/paymeuz_logo.svg";

interface PaymentAlertProps {
  message: React.ReactNode;
  description?: React.ReactNode;
  type?: "success" | "error" | "warning" | "info";
  showIcon?: boolean;
  closable?: boolean;
  onClose?: () => void;
  className?: string;
  paymentButton?: {
    label: string;
    onClick: () => void;
    loading?: boolean;
  }[];
  paymentAmount?: number;
}

const TYPE_TO_VARIANT: Record<
  NonNullable<PaymentAlertProps["type"]>,
  "success" | "error" | "warning" | "info"
> = {
  success: "success",
  error: "error",
  warning: "warning",
  info: "info",
};

const PaymentAlert: React.FC<PaymentAlertProps> = ({
  message,
  description,
  type = "info",
  showIcon = true,
  closable = false,
  onClose,
  className = "",
  paymentButton,
  paymentAmount,
}) => {
  const variant = TYPE_TO_VARIANT[type];

  const formatDescription = (): React.ReactNode => {
    if (!description) return null;

    if (typeof description === "string") {
      if (description.includes("**")) {
        const parts = description.split("**");
        return (
          <div>
            {parts.map((part, index) =>
              index % 2 === 1 ? (
                <strong key={index} className="text-foreground font-semibold">
                  {part}
                </strong>
              ) : (
                <span key={index}>{part}</span>
              ),
            )}
          </div>
        );
      }

      if (paymentAmount != null && description.includes(String(paymentAmount))) {
        const parts = description.split(String(paymentAmount));
        if (parts.length > 1) {
          return (
            <div>
              {parts[0]}
              <strong className="text-foreground font-semibold">{paymentAmount}</strong>
              {parts[1]}
            </div>
          );
        }
      }
    }

    return description;
  };

  const renderDescription = () => {
    const formattedDesc = formatDescription() ?? description;

    if (!formattedDesc && !paymentButton?.length) {
      return null;
    }

    return (
      <div>
        {formattedDesc ? (
          <div className="mb-3 text-base leading-relaxed">{formattedDesc}</div>
        ) : null}
        {paymentButton && paymentButton.length > 0 ? (
          <div className="mt-3 flex flex-wrap gap-2">
            {paymentButton.map((button, index) => (
              <GradientButton
                key={`${button.label}-${index}`}
                type="button"
                variant="outline"
                onClick={button.onClick}
                disabled={button.loading}
                isLoading={button.loading}
                leftIcon={
                  <Image
                    src={paymeLogo}
                    alt="Payme"
                    className="h-10 w-auto shrink-0"
                    width={40}
                    height={16}
                  />
                }
                className="text-sm font-semibold"
              >
                {button.label}
              </GradientButton>
            ))}
          </div>
        ) : null}
      </div>
    );
  };

  const body = renderDescription();
  const titleString = typeof message === "string" ? message : undefined;
  const messageNode = typeof message === "string" ? null : message;

  const inner = messageNode ? (
    <>
      <div className="mb-3 text-lg font-semibold md:text-xl">{messageNode}</div>
      {body}
    </>
  ) : (
    body
  );

  return (
    <div className={cn("relative", closable && onClose && "pr-2")}>
      {closable && onClose ? (
        <button
          type="button"
          onClick={onClose}
          className="text-muted-foreground hover:text-foreground absolute top-3 right-3 z-10 rounded-md p-1 transition-colors"
          aria-label="Yopish"
        >
          <X className="h-4 w-4" />
        </button>
      ) : null}

      <AlertBox
        title={titleString}
        variant={variant}
        className={cn(
          className,
          closable && onClose && "pr-10",
          !showIcon && "[&>svg:first-child]:hidden",
        )}
      >
        {inner}
      </AlertBox>
    </div>
  );
};

export default PaymentAlert;
