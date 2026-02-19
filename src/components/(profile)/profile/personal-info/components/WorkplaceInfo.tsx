import { Trash2, PencilLine } from 'lucide-react';
import buildingImage from '@/assets/image/city.png';
import Image from 'next/image';
import { ProfilePageTitle } from '@/components/layouts/profile/profile-page-title';
import { GradientButton } from '@/components/ui';

export function WorkplaceInfo() {

    return (
        <div className="space-y-6">
            <ProfilePageTitle title="Ish joyi va lavozim" />

            <div className="bg-brand-foreground">
                <div className='flex'>

                    <div className="relative w-38 h-38 hidden md:block">
                        <Image src={buildingImage} alt="Scopus" fill className="object-cover h-full w-full" />
                    </div>

                    <div className="space-y-3 p-4">
                        <div className='space-y-2'>
                            <h3 className="text-xl md:text-lg font-medium text-primary">
                                "IT PROGRAM SERVICE" MAS`ULIYATI CHEKLANGAN JAMIYAT
                            </h3>
                            <p className="text-lg text-brand/70">
                                Bosh mutaxasis
                            </p>
                        </div>

                        <div className="flex items-center gap-2.5">
                            <GradientButton>
                                <PencilLine className="w-5 h-5" />
                            </GradientButton>
                            <GradientButton
                                variant="error-outline"
                            >
                                <Trash2 className="w-5 h-5" />
                            </GradientButton>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
