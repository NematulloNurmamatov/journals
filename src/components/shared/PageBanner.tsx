import { ReactNode, useMemo } from 'react';
import { cn } from '@/lib/utils';

interface PageBannerProps {
    children: ReactNode;
    height?: number | string;
    mobileHeight?: number;
    className?: string;
}

const DEFAULT_HEIGHT = 274;
const DEFAULT_MOBILE_HEIGHT = 140;
const SVG_STYLE = "width: 100%; height: 100%; position: absolute; top: 0; left: 0;";

export function PageBanner({ children, height, mobileHeight, className }: PageBannerProps) {
    const defaultH = DEFAULT_HEIGHT;

    const numHeight = useMemo(() => {
        if (typeof height === 'number') return height;
        if (typeof height === 'string') return parseInt(height, 10) || defaultH;
        return defaultH;
    }, [height, defaultH]);

    const numMobileHeight = mobileHeight ?? DEFAULT_MOBILE_HEIGHT;

    const svgContent = useMemo(() => {
        const rightHeight = Math.round(numHeight * 0.65);
        return `
            <svg 
                width="1920" 
                height="${numHeight}" 
                viewBox="0 0 1920 ${numHeight}" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg" 
                preserveAspectRatio="none" 
                style="${SVG_STYLE}"
            >
                <path 
                    d="M0 0H1920L1920 ${rightHeight}L0 ${numHeight}L0 0Z" 
                    fill="var(--primary)"
                />
            </svg>
        `.trim();
    }, [numHeight]);

    return (
        <section
            className={cn("relative flex justify-center items-center overflow-hidden", className)}
            style={{
                minHeight: `clamp(${numMobileHeight}px, 20vw, ${numHeight}px)`,
            }}
        >
            <div
                className="absolute inset-0 z-0 pointer-events-none"
                dangerouslySetInnerHTML={{ __html: svgContent }}
            />
            <div className="relative z-10 flex flex-col items-center text-center w-full px-4 sm:px-8">
                {children}
            </div>
        </section>
    );
}
