import { UserProfileData } from '@/types/user-type/userProfileType';

interface ProfileIdentifiersProps {
    userData: UserProfileData;
}

export function ProfileIdentifiers({ userData }: ProfileIdentifiersProps) {
    const scienceId = userData.science_id || 'N/A';
    const orcidId = userData.orcid_id || 'N/A';

    return (
        <div className="flex flex-col w-full md:w-auto md:h-20 lg:h-25 justify-between gap-2 md:gap-0 md:pl-0">
            <div className="flex justify-between md:justify-end items-center gap-2 md:gap-2.5 text-sm md:text-base">
                <span className="font-medium text-black whitespace-nowrap">Science ID:</span>
                <span className="font-medium px-2 py-1 md:p-2 bg-primary/5 text-primary text-xs md:text-sm lg:text-base">{scienceId}</span>
            </div>
            <div className="flex justify-between md:justify-end items-center gap-2 md:gap-2.5 text-sm md:text-base">
                <span className="font-medium text-black whitespace-nowrap">Orcid ID:</span>
                <span className="font-normal px-2 py-1 md:p-2 bg-primary/10 text-primary text-xs md:text-sm lg:text-base">{orcidId}</span>
            </div>
        </div>
    );
}
