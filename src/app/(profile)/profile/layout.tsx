'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { TokenService } from '@/utils';
import { ProfileHeader, ProfileSidebar } from '@/components/layouts';

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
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
            <div className='container mx-auto min-h-screen'>
                <ProfileHeader />
                <div className='flex flex-col lg:grid lg:grid-cols-4'>
                    <div className='lg:col-span-1'>
                        <ProfileSidebar />
                    </div>
                    <main className='w-full lg:col-span-3 p-5 pb-20 lg:pb-5'>
                        {children}
                    </main>
                </div>
            </div>
        </div>
    );
}
