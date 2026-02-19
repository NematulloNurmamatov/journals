import { User, Trash2 } from 'lucide-react';
import Image from 'next/image';
import { FILE_URL } from '@/constants';
import { GradientButton } from '@/components/ui';

interface ProfilePictureUploadProps {
    photoUrl?: string;
    onUpload?: () => void;
    onDelete?: () => void;
}

export function ProfilePictureUpload({ photoUrl, onUpload, onDelete }: ProfilePictureUploadProps) {
    const avatarUrl = photoUrl ? (photoUrl.startsWith('http') ? photoUrl : FILE_URL + photoUrl) : null;

    return (
        <div className="flex flex-col md:flex-row items-center md:items-start gap-4 md:gap-6">
            <div className="relative w-32 h-32 md:w-32 md:h-32 shrink-0 overflow-hidden flex items-center justify-center rounded-sm bg-gray-50 border border-gray-100">
                {avatarUrl ? (
                    <Image
                        src={avatarUrl}
                        alt="Profile"
                        fill
                        className="object-contain"
                    />
                ) : (
                    <User className="w-12 h-12 text-primary" />
                )}
            </div>

            <div className='flex flex-col items-center md:items-start space-y-4 text-center md:text-left w-full'>
                <div className='space-y-2'>
                    <h3 className="text-base font-semibold text-black">
                        Profil uchun rasm
                    </h3>
                    <p className="text-sm font-normal text-black/60">
                        Fayl hajmi 1mb dan oshmasligi kerak.
                        <br className="hidden md:block" />
                        {" "}Qabul qilinadigan fayl turi: .png .jpeg
                    </p>
                </div>

                <div className="flex items-center gap-3 w-full justify-center md:justify-start">
                    <GradientButton
                        onClick={onUpload}
                    >
                        Yuklash
                    </GradientButton>
                    <GradientButton
                        variant="error-outline"
                        onClick={onDelete}
                    >
                        <Trash2 className="w-5 h-5" />
                    </GradientButton>
                </div>
            </div>
        </div>
    );
}
