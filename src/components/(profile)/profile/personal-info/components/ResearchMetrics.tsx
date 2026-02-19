import { Plus, ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import scopusLogo from '@/assets/image/scopus.png';
import wosLogo from '@/assets/image/web.png';
import { ProfilePageTitle } from '@/components/layouts/profile/profile-page-title';
import { GradientButton } from '@/components/ui';

export function ResearchMetrics() {
    return (
        <div className="space-y-6">
            <ProfilePageTitle title="H-Index Scopus va WoS" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Scopus Card */}
                <div className="bg-brand-foreground relative">
                    <div className='flex'>
                        <div className="relative w-40 h-40">
                            <Image src={scopusLogo} alt="Scopus" fill className="object-cover h-full w-full" />
                        </div>
                        <div className='p-4 space-y-4'>
                            <p className="text-xl font-semibold text-brand">
                                0
                            </p>
                            <p className='text-lg font-medium text-primary/70'>
                                Scopus
                            </p>

                            <div className='absolute bottom-4 right-4'>
                                <GradientButton variant='ghost' className="text-end">
                                    <Plus className="w-6 h-6 text-blue-500" />
                                </GradientButton>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Web of Science Card */}
                <div className="bg-brand-foreground relative">
                    <div className='flex'>
                        <div className="relative w-40 h-40">
                            <Image src={wosLogo} alt="Scopus" fill className="object-cover h-full w-full" />
                        </div>
                        <div className='p-4 space-y-4'>
                            <p className="text-xl font-semibold text-brand">
                                0
                            </p>
                            <p className='text-lg font-medium text-primary/70'>
                                Web of Science
                            </p>

                            <div className='absolute bottom-4 right-4'>
                                <GradientButton variant='ghost' className="text-end">
                                    <ArrowUpRight className="w-6 h-6 text-blue-500" />
                                </GradientButton>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
