import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatOrcidId = (value: string): string => {
  const allowed = value.replace(/[^0-9A-Za-z]/g, "").toUpperCase();
  const limited = allowed.slice(0, 16);
  const formatted = limited.replace(/(.{4})(?=.)/g, "$1-");
  return formatted;
};

export function getOrcidProfileRedirectUri(): string {
  if (typeof window === "undefined") return "";
  return `${window.location.origin}/profile`;
}
