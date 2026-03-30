import { UserProfileData } from "@/types/user-type/userProfileType";
import { formatOrcidId } from "@/lib/utils";

interface ProfileIdentifiersProps {
  userData: UserProfileData;
}

export function ProfileIdentifiers({ userData }: ProfileIdentifiersProps) {
  const scienceId = userData.science_id || "N/A";
  const orcidId = userData.orcid_id ? formatOrcidId(userData.orcid_id) : "N/A";

  return (
    <div className="flex w-full flex-col justify-between gap-2 md:h-20 md:w-auto md:gap-0 md:pl-0 lg:h-25">
      <div className="flex items-center justify-between gap-2 text-sm md:justify-end md:gap-2.5 md:text-base">
        <span className="font-medium whitespace-nowrap text-black">Science ID:</span>
        <span className="bg-primary/5 text-primary px-2 py-1 text-xs font-medium md:p-2 md:text-sm lg:text-base">
          {scienceId}
        </span>
      </div>
      <div className="flex items-center justify-between gap-2 text-sm md:justify-end md:gap-2.5 md:text-base">
        <span className="font-medium whitespace-nowrap text-black">Orcid ID:</span>
        <span className="bg-primary/10 text-primary px-2 py-1 text-xs font-normal md:p-2 md:text-sm lg:text-base">
          {orcidId}
        </span>
      </div>
    </div>
  );
}
