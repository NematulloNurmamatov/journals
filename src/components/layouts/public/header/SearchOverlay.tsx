'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Search, X, Command, FileText, User, Calendar, ArrowRight } from 'lucide-react';
import { cn } from '@/utils';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const FAKE_RESULTS = [
  { id: 1, type: 'article', title: 'Raqamli iqtisodiyotda sun\'iy intellekt', category: 'Texnologiya', date: '2024-03-20' },
  { id: 2, type: 'publication', title: 'O\'zbekiston iqtisodiy hulosalari 2023', category: 'Iqtisodiyot', date: '2023-12-15' },
  { id: 3, type: 'author', title: 'Fayzullo Yusupov', category: 'Muallif', date: 'Science ID: ABC-1234-5678' },
  { id: 4, type: 'article', title: 'Yashil energiya istiqbollari', category: 'Ekologiya', date: '2024-02-10' },
];

export function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      document.body.style.overflow = '';
      setQuery('');
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const filteredResults = query.trim() 
    ? FAKE_RESULTS.filter(item => 
        item.title.toLowerCase().includes(query.toLowerCase()) || 
        item.category.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (prev + 1) % Math.max(filteredResults.length, 1));
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (prev - 1 + filteredResults.length) % filteredResults.length);
    }
    if (e.key === 'Enter' && filteredResults.length > 0) {
      // Handle navigation here
      onClose();
    }
  };

  if (!isOpen) return null;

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
          "relative w-full max-w-2xl bg-white dark:bg-zinc-900 shadow-2xl overflow-hidden md:rounded-xl border-x-0 border-t-0 md:border border-zinc-200 dark:border-zinc-800 animate-in zoom-in-95 slide-in-from-top-4 duration-300",
          "h-full md:h-auto max-h-[100dvh] md:max-h-[80vh] flex flex-col",
          "mt-[-10vh] md:mt-0" // Lift higher on mobile to clear keyboard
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
            placeholder="Qidirish..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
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

        {/* Results Area */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-hide">
          {query.trim() === '' ? (
            <div className="p-6 md:p-8 text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-primary/5 dark:bg-primary/10 mb-4 md:mb-6 border border-primary/10">
              <Command className="w-6 h-6 md:w-8 md:h-8 text-primary/60" />
            </div>
              <h3 className="text-zinc-900 dark:text-zinc-100 font-medium mb-1">Tezkor qidiruv</h3>
              <p className="text-zinc-500 text-sm max-w-xs mx-auto">
                Kalit so'zlarni kiriting va kerakli ma'lumotni darhol toping.
              </p>
              
              <div className="mt-6 md:mt-8 grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3 text-left">
                {['Maqolalar', 'Nashrlar', 'Mualliflar', 'Yangiliklar'].map(tag => (
                  <button 
                    key={tag}
                    onClick={() => setQuery(tag)}
                    className="flex items-center gap-3 p-3 rounded-lg border border-zinc-100 dark:border-zinc-800 hover:border-primary/30 hover:bg-primary/5 transition-all group"
                  >
                    <div className="w-2 h-2 rounded-full bg-primary/40 group-hover:bg-primary transition-colors" />
                    <span className="text-sm text-zinc-600 dark:text-zinc-400">{tag}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : filteredResults.length > 0 ? (
            <div className="py-2">
              <div className="px-4 py-2 text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
                Topilgan natijalar ({filteredResults.length})
              </div>
              {filteredResults.map((item, index) => (
                <button
                  key={item.id}
                  className={cn(
                    "w-full flex items-center gap-3 md:gap-4 px-3 md:px-4 py-3 text-left transition-colors group",
                    selectedIndex === index 
                      ? "bg-zinc-100 dark:bg-zinc-800" 
                      : "hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
                  )}
                  onMouseEnter={() => setSelectedIndex(index)}
                  onClick={() => {
                    onClose();
                  }}
                >
                  <div className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border transition-colors",
                    selectedIndex === index ? "bg-white border-zinc-200 dark:bg-zinc-700" : "bg-zinc-50 border-zinc-100 dark:bg-zinc-800"
                  )}>
                    {item.type === 'article' && <FileText className="w-5 h-5 text-blue-500" />}
                    {item.type === 'publication' && <Calendar className="w-5 h-5 text-emerald-500" />}
                    {item.type === 'author' && <User className="w-5 h-5 text-orange-500" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-sm md:text-base text-zinc-900 dark:text-zinc-100 font-medium truncate">{item.title}</span>
                      <span className="px-1.5 py-0.5 rounded-full text-[9px] md:text-[10px] bg-zinc-100 dark:bg-zinc-800 text-zinc-500 font-medium shrink-0">
                        {item.category}
                      </span>
                    </div>
                    <div className="text-[11px] md:text-xs text-zinc-400 flex items-center gap-3">
                      <span>{item.date}</span>
                      {selectedIndex === index && (
                        <span className="hidden sm:flex items-center gap-1 text-primary animate-in fade-in slide-in-from-left-2 duration-300">
                          O'tish <ArrowRight className="w-3 h-3" />
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="p-10 md:p-12 text-center">
              <p className="text-zinc-400 text-sm italic">"{query}" bo'yicha hech narsa topilmadi.</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-4 border-t dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/50 flex items-center justify-between text-[10px] md:text-[11px] text-zinc-500 font-medium shrink-0">
          <div className="hidden sm:flex items-center gap-6">
            <span className="flex items-center gap-2">
              <kbd className="px-2 py-1 rounded-md bg-white dark:bg-zinc-800 border-2 border-zinc-200 dark:border-zinc-700 shadow-sm font-sans flex items-center justify-center min-w-[28px] text-zinc-700 dark:text-zinc-200 font-bold">↵</kbd>
              Tanlash
            </span>
            <span className="flex items-center gap-2">
              <kbd className="px-2 py-1 rounded-md bg-white dark:bg-zinc-800 border-2 border-zinc-200 dark:border-zinc-700 shadow-sm font-sans flex items-center justify-center min-w-[28px] text-zinc-700 dark:text-zinc-200 font-bold">↓↑</kbd>
              Navigatsiya
            </span>
          </div>
          <div className="flex-1 sm:flex-none text-center sm:text-right text-[10px] text-zinc-400">
            Powered by <span className="text-primary font-bold">SLIB.UZ</span>
          </div>
        </div>
      </div>
    </div>
  );
}
