'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { TokenService } from '@/utils';
import { Footer, Header } from '@/components/layouts';

export default function RootProfileLayout({ children }: { children: React.ReactNode }) {
    const { isLoading } = useAuth();
    const router = useRouter();
    const isAuthenticated = TokenService.isAuthenticated();

    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            router.push('/');
        }
    }, [isLoading, isAuthenticated, router]);

    if (isLoading || !isAuthenticated) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-zinc-950">
                <div className="animate-spin w-10 h-10 border-4 border-[#004953] border-t-transparent rounded-full" />
            </div>
        );
    }

    return (
        <div className='bg-[#F4F4F4]'>
            <Header />
            <main className='min-h-screen container mx-auto p-3 md:p-5 lg:p-0'>
                {children}
            </main>
            <Footer flat />
        </div>
    );
}
