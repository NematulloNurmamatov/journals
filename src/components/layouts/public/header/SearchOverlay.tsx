'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Search, X, Command } from 'lucide-react';
import { cn } from '@/utils';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const QUICK_TAGS: { label: string; path: string }[] = [
  { label: 'Maqolalar', path: '/articles' },
  { label: 'Nashrlar', path: '/editions' },
  { label: 'Mualliflar', path: '/authors' },
  { label: 'Yangiliklar', path: '/news' },
];

export function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const router = useRouter();
  const pathname = usePathname();
  const matchedCategory = QUICK_TAGS.find((t) => pathname?.startsWith(t.path))?.path ?? '/articles';
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(matchedCategory);
  const inputRef = useRef<HTMLInputElement>(null);

  const navigateTo = (path: string, q?: string) => {
    const trimmed = (q ?? query).trim();
    const url = trimmed ? `${path}?q=${encodeURIComponent(trimmed)}` : path;
    router.push(url);
    onClose();
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      document.body.style.overflow = '';
      setQuery('');
      setSelectedCategory(matchedCategory);
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, matchedCategory]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
    if (e.key === 'Enter') {
      navigateTo(selectedCategory);
    }
  };

  if (!isOpen) return null;

  const selectedLabel = QUICK_TAGS.find((t) => t.path === selectedCategory)?.label;

  return (
    <div className="fixed inset-0 z-[200] flex items-start justify-center pt-[10vh] px-4 md:px-0">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-zinc-900/60 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      />

      {/* Search Modal */}
      <div
        className={cn(
          'relative w-full max-w-2xl bg-white dark:bg-zinc-900 shadow-2xl overflow-hidden md:rounded-xl border-x-0 border-t-0 md:border border-zinc-200 dark:border-zinc-800 animate-in zoom-in-95 slide-in-from-top-4 duration-300',
          'h-full md:h-auto max-h-[100dvh] md:max-h-[80vh] flex flex-col',
          'mt-[-10vh] md:mt-0'
        )}
        onKeyDown={handleKeyDown}
      >
        {/* Search Input Bar */}
        <div className="flex items-center px-3 md:px-4 border-b dark:border-zinc-800 shrink-0">
          <Search className="w-5 h-5 text-zinc-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            className="flex-1 h-16 md:h-14 bg-transparent border-none focus:ring-0 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-500 text-base md:text-lg px-2 md:px-3 outline-none"
            placeholder={selectedLabel ? `${selectedLabel} ichidan izlash...` : 'Qidirish...'}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <kbd className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-zinc-800 border-2 border-zinc-200 dark:border-zinc-700 text-[11px] text-zinc-600 dark:text-zinc-300 font-bold shadow-sm">
            ESC
          </kbd>
          <button
            onClick={onClose}
            className="ml-2 md:ml-3 p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-zinc-400" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-hide">
          <div className="p-6 md:p-8 text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-primary/5 mb-4 md:mb-6 border border-primary/10">
              <Command className="w-6 h-6 md:w-8 md:h-8 text-primary/60" />
            </div>
            <h3 className="text-zinc-900 dark:text-zinc-100 font-medium mb-1">Tezkor qidiruv</h3>
            <p className="text-zinc-500 text-sm max-w-xs mx-auto">
              Kategoriya tanlang va kalit so&apos;zlarni kiriting.
            </p>

            <div className="mt-6 md:mt-8 grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3 text-left">
              {QUICK_TAGS.map((tag) => {
                const active = selectedCategory === tag.path;
                return (
                  <button
                    key={tag.path}
                    onClick={() => {
                      setSelectedCategory(tag.path);
                      inputRef.current?.focus();
                    }}
                    className={cn(
                      'flex items-center gap-3 p-3 rounded-lg border transition-all group',
                      active
                        ? 'border-primary/60 bg-primary/10'
                        : 'border-zinc-100 dark:border-zinc-800 hover:border-primary/30 hover:bg-primary/5'
                    )}
                  >
                    <div
                      className={cn(
                        'w-2 h-2 rounded-full transition-colors',
                        active ? 'bg-primary' : 'bg-primary/40 group-hover:bg-primary'
                      )}
                    />
                    <span
                      className={cn(
                        'text-sm',
                        active ? 'text-primary font-medium' : 'text-zinc-600 dark:text-zinc-400'
                      )}
                    >
                      {tag.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-4 py-4 border-t dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/50 flex items-center justify-between text-[10px] md:text-[11px] text-zinc-500 font-medium shrink-0">
          <div className="hidden sm:flex items-center gap-2">
            <kbd className="px-2 py-1 rounded-md bg-white dark:bg-zinc-800 border-2 border-zinc-200 dark:border-zinc-700 shadow-sm font-sans flex items-center justify-center min-w-[28px] text-zinc-700 dark:text-zinc-200 font-bold">
              ↵
            </kbd>
            Izlash
          </div>
          <div className="flex-1 sm:flex-none text-center sm:text-right text-[10px] text-zinc-400">
            Powered by <span className="text-primary font-bold">SLIB.UZ</span>
          </div>
        </div>
      </div>
    </div>
  );
}
