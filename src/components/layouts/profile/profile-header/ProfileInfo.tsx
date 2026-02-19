import { formatPhoneNumber } from '@/utils/formatters';
import { UserProfileData } from '@/types/user-type/userProfileType';
import { User } from 'lucide-react';
import Image from 'next/image';
import { FILE_URL } from '@/constants';

interface ProfileInfoProps {
    userData: UserProfileData;
}

export function ProfileInfo({ userData }: ProfileInfoProps) {
    const fullName = userData.full_name || 'Foydalanuvchi';
    const phone = userData.phone || '';
    const email = userData.email || '';
    const photo = userData.photo;
    const avatarUrl = photo ? (photo.startsWith('http') ? photo : FILE_URL + photo) : null;

    return (
        <div className="flex items-start md:items-center w-full md:w-auto gap-3 md:gap-5">
            <div className='flex  gap-3 md:gap-5 flex-1 md:flex-initial'>
                {/* Profil rasmi */}
                <div className="relative w-16 h-16 md:w-20 md:h-20 lg:w-25 lg:h-25 border border-primary/20 overflow-hidden flex items-center justify-center shrink-0">
                    {avatarUrl ? (
                        <Image src={avatarUrl} alt={fullName} fill className="object-contain" />
                    ) : (
                        <User className="w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 text-primary" />
                    )}
                </div>
                {/* Foydalanuvchi ma'lumotlari */}
                <div className="flex-1 flex flex-col space-y-1.5 md:space-y-2.5">
                    <h1 className="text-base md:text-lg lg:text-xl font-normal text-brand line-clamp-2 md:line-clamp-none">
                        {fullName}
                    </h1>

                    <div className="space-y-1 md:space-y-1.5 text-xs md:text-sm lg:text-base text-black">
                        {phone && <p>{formatPhoneNumber(phone)}</p>}
                        {email && <p>{email}</p>}
                    </div>
                </div>
            </div>
        </div>
    );
}
