import { Plus, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import scopusLogo from "@/assets/image/scopus.png";
import wosLogo from "@/assets/image/web.png";
import { ProfilePageTitle } from "@/components/layouts/profile/profile-page-title";
import { GradientButton } from "@/components/ui";

export function ResearchMetrics() {
  return (
    <div className="space-y-6">
      <ProfilePageTitle title="H-Index Scopus va WoS" />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Scopus Card */}
        <div className="bg-brand-foreground relative">
          <div className="flex">
            <div className="relative h-40 w-40">
              <Image src={scopusLogo} alt="Scopus" fill className="h-full w-full object-cover" />
            </div>
            <div className="space-y-4 p-4">
              <p className="text-brand text-xl font-semibold">0</p>
              <p className="text-primary/70 text-lg font-medium">Scopus</p>

              <div className="absolute right-4 bottom-4">
                <GradientButton variant="ghost" className="text-end">
                  <Plus className="h-6 w-6 text-blue-500" />
                </GradientButton>
              </div>
            </div>
          </div>
        </div>

        {/* Web of Science Card */}
        <div className="bg-brand-foreground relative">
          <div className="flex">
            <div className="relative h-40 w-40">
              <Image src={wosLogo} alt="Scopus" fill className="h-full w-full object-cover" />
            </div>
            <div className="space-y-4 p-4">
              <p className="text-brand text-xl font-semibold">0</p>
              <p className="text-primary/70 text-lg font-medium">Web of Science</p>

              <div className="absolute right-4 bottom-4">
                <GradientButton variant="ghost" className="text-end">
                  <ArrowUpRight className="h-6 w-6 text-blue-500" />
                </GradientButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
