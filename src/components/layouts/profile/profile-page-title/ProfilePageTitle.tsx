"use client";

import { cn } from "@/lib/utils";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

interface ProfilePageTitleProps {
  title: string;
  className?: string;
  showBackButton?: boolean;
}

export function ProfilePageTitle({ title, className, showBackButton }: ProfilePageTitleProps) {
  const router = useRouter();

  const handleBack = () => {
    if (showBackButton) {
      router.back();
    }
  };

  return (
    <div
      onClick={handleBack}
      className={cn(
        "flex w-fit items-center gap-4 transition-colors",
        showBackButton && "group cursor-pointer hover:opacity-80",
        !showBackButton && "cursor-default",
      )}
    >
      {showBackButton && (
        <div className="rounded-full bg-zinc-100 p-2 transition-colors group-hover:bg-zinc-200">
          <ArrowLeft className="h-5 w-5 text-zinc-600" />
        </div>
      )}
      <h1 className={cn("text-primary text-xl font-normal md:text-[28px]", className)}>{title}</h1>
    </div>
  );
}
