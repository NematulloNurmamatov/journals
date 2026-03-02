import fs from "fs";
import path from "path";
import { ReactNode } from "react";

interface HeroBannerProps {
  children: ReactNode;
  className?: string;
}

export async function HeroBanner({ children, className }: HeroBannerProps) {
  const svgPath = path.join(process.cwd(), "src/assets/image/herobanner.svg");
  let svgContent = "";

  try {
    svgContent = fs.readFileSync(svgPath, "utf8");
    // Ensure it's responsive and behaves like background-size: cover
    // We add the style to the root svg element
    svgContent = svgContent.replace(
      "<svg",
      '<svg preserveAspectRatio="none" style="width: 100%; height: 100%; position: absolute; top: 0; left: 0;"',
    );
  } catch (err) {
    console.error("Error reading hero banner SVG:", err);
  }

  return (
    <section
      className={`relative flex min-h-60 text-center sm:min-h-80 md:min-h-125 ${className || ""}`}
    >
      <div
        className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center"
        dangerouslySetInnerHTML={{ __html: svgContent }}
      />
      <div className="relative z-10 mx-auto mt-12 w-full space-y-3 px-4 sm:mt-16 sm:space-y-4 sm:px-8 md:mt-25">
        {children}
      </div>
    </section>
  );
}
