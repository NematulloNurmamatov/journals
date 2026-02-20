import { cn } from "@/utils";

interface SkeletonProps {
    className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
    return (
        <div
            className={cn(
                "animate-pulse rounded-md bg-zinc-200 dark:bg-zinc-800",
                className
            )}
        />
    );
}

export function ArticleSkeleton() {
    return (
        <div className="bg-white dark:bg-zinc-900 p-3 sm:p-5 border border-zinc-100 dark:border-zinc-800 flex flex-col gap-2.5 sm:gap-3">
            {/* Title */}
            <Skeleton className="h-5 sm:h-6 w-3/4 md:w-2/3" />

            <div className="flex flex-col gap-1.5 mt-1">
                {/* ROI */}
                <div className="flex items-center gap-2">
                    <Skeleton className="h-3 w-10 shrink-0" />
                    <Skeleton className="h-3 w-32 sm:w-48" />
                </div>

                {/* Authors */}
                <div className="flex items-center gap-2 mt-1">
                    <Skeleton className="h-3 w-20 shrink-0" />
                    <Skeleton className="h-3 w-40 sm:w-64" />
                </div>

                {/* Bottom Meta Row */}
                <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-6 md:gap-x-10 gap-y-3 mt-2">
                    <div className="flex items-center gap-2">
                        <Skeleton className="h-4 w-4 rounded-full shrink-0" />
                        <Skeleton className="h-3 w-20" />
                    </div>
                    <div className="flex items-center gap-2">
                        <Skeleton className="h-4 w-4 rounded-full shrink-0" />
                        <Skeleton className="h-3 w-16" />
                    </div>
                    <div className="flex items-center gap-2">
                        <Skeleton className="h-4 w-4 rounded-full shrink-0" />
                        <Skeleton className="h-3 w-12" />
                    </div>
                    <Skeleton className="h-5 w-20 rounded" />
                    <Skeleton className="h-4 w-24 ml-auto hidden sm:block" />
                </div>
            </div>
        </div>
    );
}
