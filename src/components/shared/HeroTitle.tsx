import { cn } from "@/lib/utils";

interface HeroTitleProps {
  title: string;
  className?: string;
}

export function HeroTitle({ title, className }: HeroTitleProps) {
  return (
    <h1
      className={cn(
        "font-ibm-sans mb-2 px-4 text-center text-base font-normal tracking-wide text-white sm:text-xl md:text-2xl lg:text-4xl",
        className,
      )}
    >
      {title}
    </h1>
  );
}
