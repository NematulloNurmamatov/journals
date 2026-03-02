import { Trash2, PencilLine } from "lucide-react";
import buildingImage from "@/assets/image/city.png";
import Image from "next/image";
import { ProfilePageTitle } from "@/components/layouts/profile/profile-page-title";
import { GradientButton } from "@/components/ui";

export function WorkplaceInfo() {
  return (
    <div className="space-y-6">
      <ProfilePageTitle title="Ish joyi va lavozim" />

      <div className="bg-brand-foreground">
        <div className="flex">
          <div className="relative hidden h-38 w-38 md:block">
            <Image src={buildingImage} alt="Scopus" fill className="h-full w-full object-cover" />
          </div>

          <div className="space-y-3 p-4">
            <div className="space-y-2">
              <h3 className="text-primary text-xl font-medium md:text-lg">
                "IT PROGRAM SERVICE" MAS`ULIYATI CHEKLANGAN JAMIYAT
              </h3>
              <p className="text-brand/70 text-lg">Bosh mutaxasis</p>
            </div>

            <div className="flex items-center gap-2.5">
              <GradientButton>
                <PencilLine className="h-5 w-5" />
              </GradientButton>
              <GradientButton variant="error-outline">
                <Trash2 className="h-5 w-5" />
              </GradientButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
