'use client';

import { useTranslation } from '@/contexts/TranslationContext';

export function FooterBottomBar() {
    const { t } = useTranslation();
    const year = new Date().getFullYear();
    const copyright = t('footer.copyright').replace('{year}', String(year));
    // const developedRaw = t('footer.developedBy');
    // const [before, after] = developedRaw.split('{link}');

    return (
        <div className="border-t border-white/10">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-5">
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                    <p className="font-ibm-sans text-[13px] text-white/40">{copyright}</p>
                    {/* <p className="font-ibm-sans text-[13px] text-white/40">
                        {before}
                        <a
                            href="https://slib.uz"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white/60 hover:text-white transition-colors"
                        >
                            SLIB.UZ
                        </a>
                        {after}
                    </p> */}
                </div>
            </div>
        </div>
    );
}
