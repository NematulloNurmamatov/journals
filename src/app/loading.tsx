export default function Loading() {
  return (
    <div className="fixed inset-0 z-9999 flex items-center justify-center bg-white dark:bg-zinc-950">
      <div className="animate-in fade-in flex flex-col items-center gap-6 duration-500">
        {/* Modern Pulse Loader */}
        <div className="relative h-20 w-20">
          <div className="border-primary/20 absolute inset-0 rounded-full border-4" />
          <div className="border-primary absolute inset-0 animate-spin rounded-full border-4 border-t-transparent" />
          <div className="bg-primary/10 absolute inset-4 animate-pulse rounded-full" />
        </div>

        <div className="flex flex-col items-center gap-2">
          <h2 className="font-ibm-sans-condensed animate-pulse text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            JOURNAL
          </h2>
          <div className="flex gap-1">
            <div className="bg-primary h-1.5 w-1.5 animate-bounce rounded-full [animation-delay:-0.3s]" />
            <div className="bg-primary h-1.5 w-1.5 animate-bounce rounded-full [animation-delay:-0.15s]" />
            <div className="bg-primary h-1.5 w-1.5 animate-bounce rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
