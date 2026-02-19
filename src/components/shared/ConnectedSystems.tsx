'use client';

import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/utils';
import {
    ClarivateLogo,
    CrossrefLogo,
    CyberleninkaLogo,
    ElibraryLogo,
    OrcidLogo,
    ScopusLogo,
    SlibLogo,
} from '@/assets';

const RELATED_SYSTEMS = [
    { name: 'SLIB.UZ', href: '#', logo: SlibLogo },
    { name: 'Scopus', href: '#', logo: ScopusLogo },
    { name: 'Clarivate Web of Science', href: '#', logo: ClarivateLogo },
    { name: 'eLIBRARY.RU', href: '#', logo: ElibraryLogo },
    { name: 'Crossref', href: '#', logo: CrossrefLogo },
    { name: 'CYBERLENINKA', href: '#', logo: CyberleninkaLogo },
    { name: 'ORCID', href: '#', logo: OrcidLogo },
];

export function ConnectedSystems() {
    return (
        <div className="space-y-3">
            <h3 className="text-lg font-semibold text-[#004953] dark:text-zinc-100 px-1">
                Bog'langan tizimlar
            </h3>
            <div>
                {RELATED_SYSTEMS.map((item) => (
                    <Link
                        key={item.name}
                        href={item.href}
                        className={cn(
                            'flex items-center justify-center p-6 transition-all duration-200 border',
                            'bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800/50'
                        )}
                    >
                        <div className="relative w-full h-16 flex items-center justify-center">
                            <Image
                                src={item.logo}
                                alt={item.name}
                                fill
                                className="object-contain scale-200"
                            />
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
