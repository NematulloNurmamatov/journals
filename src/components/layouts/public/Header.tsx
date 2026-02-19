'use client';

import { HeaderTopBar } from './header/HeaderTopBar';
import { HeaderMainNav } from './header/HeaderMainNav';

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-zinc-900 border-b border-zinc-200 w-full">
      <HeaderTopBar />
      <HeaderMainNav />
    </header>
  );
}
