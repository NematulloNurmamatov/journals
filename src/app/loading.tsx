export default function Loading() {
    return (
        <div className="fixed inset-0 z-9999 flex items-center justify-center bg-white dark:bg-zinc-950">
            <div className="flex flex-col items-center gap-6 animate-in fade-in duration-500">
                {/* Modern Pulse Loader */}
                <div className="relative w-20 h-20">
                    <div className="absolute inset-0 rounded-full border-4 border-primary/20" />
                    <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin" />
                    <div className="absolute inset-4 rounded-full bg-primary/10 animate-pulse" />
                </div>

                <div className="flex flex-col items-center gap-2">
                    <h2 className="font-ibm-sans-condensed text-lg font-semibold text-zinc-900 dark:text-zinc-100 animate-pulse">
                        JOURNAL
                    </h2>
                    <div className="flex gap-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce [animation-delay:-0.3s]" />
                        <div className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce [animation-delay:-0.15s]" />
                        <div className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" />
                    </div>
                </div>
            </div>
        </div>
    );
}
