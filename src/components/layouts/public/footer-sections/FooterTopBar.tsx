import { BookOpen, Phone, Mail, Clock } from 'lucide-react';
import { CONTACT, STYLES } from './constants';

function ContactItem({ icon: Icon, label, children }: { icon: typeof Phone; label: string; children: React.ReactNode }) {
    return (
        <div className="flex items-center gap-3">
            <div className={STYLES.iconCircle}>
                <Icon className={STYLES.iconSm} />
            </div>
            <div>
                <p className={STYLES.label}>{label}</p>
                {children}
            </div>
        </div>
    );
}

export function FooterTopBar() {
    return (
        <div className="border-b border-white/10">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                            <BookOpen className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <span className="font-ibm-sans font-bold text-xl text-white tracking-tight">SLIB.UZ</span>
                            <p className="font-ibm-sans text-[10px] text-white/50 uppercase tracking-[0.2em]">
                                Scientific Library of Uzbekistan
                            </p>
                        </div>
                    </div>

                    <div className="hidden xl:flex items-center gap-8">
                        <ContactItem icon={Phone} label="Telefon">
                            <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`} className={STYLES.linkText}>{CONTACT.phone}</a>
                        </ContactItem>
                        <div className="w-px h-8 bg-white/10" />
                        <ContactItem icon={Mail} label="Email">
                            <a href={`mailto:${CONTACT.email}`} className={STYLES.linkText}>{CONTACT.email}</a>
                        </ContactItem>
                        <div className="w-px h-8 bg-white/10" />
                        <ContactItem icon={Clock} label="Ish vaqti">
                            <p className={STYLES.linkText}>{CONTACT.workHours}</p>
                        </ContactItem>
                    </div>
                </div>
            </div>
        </div>
    );
}
