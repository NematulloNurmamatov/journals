'use client';

import { Loader2 } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { LanguageSwitcher, ThemeColorPicker, UserProfileDropdown } from '@/components/shared';
import { LoginButton } from '@/components/auth/LoginButton';
import { HeaderContact } from './HeaderContact';
import { SocialLinks } from './SocialLinks';

export function HeaderTopBar() {
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <div className="hidden md:block border-b">
      <div className="container mx-auto  ">
        <div className="flex items-center h-15 justify-between text-sm px-4 lg:px-8">
          <div className="hidden lg:block">
            <HeaderContact />
          </div>
          <div className="flex items-center justify-end w-full lg:w-auto gap-2 md:gap-4">
            <div className="hidden md:block">
              <SocialLinks />
            </div>
            <ThemeColorPicker />
            <LanguageSwitcher
              iconClassName="text-primary"
              className="font-ibm-sans text-[16px] leading-5.5"
            />
            {isLoading ? (
              <div className="flex h-10 w-28 items-center justify-center">
                <Loader2 className="h-5 w-5 animate-spin text-zinc-400" />
              </div>
            ) : isAuthenticated ? (
              <UserProfileDropdown />
            ) : (
              <LoginButton />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
