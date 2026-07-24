import { AboutSidebar } from "@/components/(public)/about/AboutSidebar";

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="container mx-auto px-4 py-6 lg:px-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:gap-8">
        <AboutSidebar />
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
