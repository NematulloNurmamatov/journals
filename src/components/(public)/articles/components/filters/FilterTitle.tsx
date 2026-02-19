'use client';

import React from 'react';

// Reusable Filter Section Title
export const FilterTitle = ({ children }: { children: React.ReactNode }) => (
    <h3 className="text-brand/60 text-sm font-normal mb-2 font-ibm-sans">{children}</h3>
);
