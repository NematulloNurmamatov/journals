"use client";

import Image from 'next/image';
import scopusLogo from '@/assets/image/scopus.png';

export const ExternalMetricsGrid = () => {
    return (
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-2.5 md:gap-5">
            {/* Scopus H-index */}
            <div className="bg-white border flex items-center">
                <div className="w-25 h-25 relative">
                    <Image src={scopusLogo} alt="Scopus" fill className="object-contain" />
                </div>
                <div className='space-1'>
                    <p className="text-2xl font-normal text-brand">0</p>
                    <p className="text-brand/70 text-sm font-medium">H-index Scopus</p>
                </div>
            </div>

            {/* WoS H-index */}
            <div className="bg-white border flex items-center">
                <div className="w-25 h-25 relative">
                    <Image src={scopusLogo} alt="Scopus" fill className="object-contain" />
                </div>
                <div className='space-1'>
                    <p className="text-2xl font-normal text-brand">0</p>
                    <p className="text-brand/70 text-sm font-medium">H-index Wos</p>
                </div>
            </div>

            {/* E-Taqriz Rating */}
            <div className="bg-white border flex items-center">
                <div className="w-25 h-25 relative">
                    <Image src={scopusLogo} alt="Scopus" fill className="object-contain" />
                </div>
                <div className='space-1'>
                    <p className="text-2xl font-normal text-brand">0</p>
                    <p className="text-brand/70 text-sm font-medium">E-Taqrizdagi reytingi</p>
                </div>
            </div>

            {/* Reviews Given */}
            <div className="bg-white border flex items-center">
                <div className="w-25 h-25 relative">
                    <Image src={scopusLogo} alt="Scopus" fill className="object-contain" />
                </div>
                <div className='space-1'>
                    <p className="text-2xl font-normal text-brand">0</p>
                    <p className="text-brand/70 text-sm font-medium">Bergan taqrizlari soni</p>
                </div>
            </div>
        </div>
    );
};
