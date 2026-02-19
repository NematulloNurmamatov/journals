import { ReactNode, useMemo } from 'react';
import { cn } from '@/lib/utils';

interface FooterBannerProps {
    children: ReactNode;
    height?: number | string;
    className?: string;
    flat?: boolean;
}

const FOOTER_DEFAULT_HEIGHT = 500;
const SVG_STYLE = "width: 100%; height: 100%; position: absolute; top: 0; left: 0;";

export function FooterBanner({ children, height, className, flat }: FooterBannerProps) {
    const numHeight = useMemo(() => {
        if (typeof height === 'number') return height;
        if (typeof height === 'string') return parseInt(height, 10) || FOOTER_DEFAULT_HEIGHT;
        return FOOTER_DEFAULT_HEIGHT;
    }, [height]);

    const svgContent = useMemo(() => {
        if (flat) {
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
                    d="M0 0H1920V${numHeight}H0Z" 
                    fill="var(--primary)"
                />
            </svg>
        `.trim();
        }

        const rightHeight = Math.round(numHeight * 0.8);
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
                    d="M1920 ${numHeight}H0V${numHeight - rightHeight}L1920 0L1920 ${numHeight}Z" 
                    fill="var(--primary)"
                />
            </svg>
        `.trim();
    }, [numHeight, flat]);

    return (
        <section
            className={cn("relative flex justify-center items-center overflow-hidden", className)}
            style={{ minBlockSize: numHeight }}
        >
            <div
                className="absolute inset-0 z-0 pointer-events-none"
                dangerouslySetInnerHTML={{ __html: svgContent }}
            />
            <div className="relative z-10 flex flex-col items-center text-center w-full">
                {children}
            </div>
        </section>
    );
}
