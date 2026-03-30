"use client";
import Image from "next/image";
import buildingImage from "@/assets/image/city.png";
import { Trash2, PencilLine } from "lucide-react";
import { GradientButton } from "@/components/ui";
import { UserProfileData } from "@/types/user-type/userProfileType";

interface JobCardProps {
  userData: UserProfileData;
  onEdit: () => void;
  onDelete: () => void;
  isDeleting: boolean;
}

export const JobCard = ({ userData, onEdit, onDelete, isDeleting }: JobCardProps) => (
  <div className="bg-brand-foreground relative mt-6 overflow-hidden">
    <div className="flex">
      <div className="relative ml-2 hidden h-40 w-50 md:block">
        <Image src={buildingImage} alt="Workplace" fill className="h-full w-full object-cover" />
      </div>
      <div className="space-y-3 p-6">
        <div className="space-y-2">
          <h3 className="text-primary text-xl font-bold">{userData.job?.organization_name}</h3>
          <p className="text-brand/70 text-lg font-medium">{userData.job?.position_name}</p>
        </div>
        <div className="flex items-center gap-2.5 pt-2">
          <GradientButton variant="outline" className="h-10 px-4" onClick={onEdit}>
            <PencilLine className="h-5 w-5" />
          </GradientButton>
          <GradientButton
            variant="error-outline"
            className="h-10 px-4"
            onClick={onDelete}
            isLoading={isDeleting}
          >
            <Trash2 className="h-5 w-5" />
          </GradientButton>
        </div>
      </div>
    </div>
  </div>
);
