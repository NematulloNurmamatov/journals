'use client';

import React from 'react';

export interface TagProps {
  children: React.ReactNode;
  className?: string;
}

export function Tag({ children, className = '' }: TagProps) {
  return (
    <span
      className={`inline-flex items-center rounded-3xl bg-brand/5 px-3 py-1.5 text-sm font-normal text-black dark:text-zinc-100 ${className}`.trim()}
    >
      {children}
    </span>
  );
}
