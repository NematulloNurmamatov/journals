export function FooterBottomBar() {
    return (
        <div className="border-t border-white/10">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-5">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                    <p className="font-ibm-sans text-[13px] text-white/40">
                        © {new Date().getFullYear()} SLIB.UZ — Barcha huquqlar himoyalangan
                    </p>
                    <p className="font-ibm-sans text-[13px] text-white/40">
                        Sayt{' '}
                        <a href="https://slib.uz" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors">
                            SLIB.UZ
                        </a>{' '}
                        tomonidan ishlab chiqilgan
                    </p>
                </div>
            </div>
        </div>
    );
}
