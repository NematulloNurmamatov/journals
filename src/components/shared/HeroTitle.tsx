import { cn } from "@/lib/utils";

interface HeroTitleProps {
  title: string;
  className?: string;
}

export function HeroTitle({ title, className }: HeroTitleProps) {
  return (
    <h1
      className={cn(
        "font-ibm-sans px-4 text-center text-xl font-normal tracking-wide text-white sm:text-2xl md:text-3xl lg:text-4xl",
        className,
      )}
    >
      {title}
    </h1>
  );
}
