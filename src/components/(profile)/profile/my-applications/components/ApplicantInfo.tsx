"use client";

import { User, Building2, Briefcase } from "lucide-react";
import { ProfilePageTitle } from "@/components/layouts/profile/profile-page-title";

export function ApplicantInfo() {
    return (
        <div className="space-y-2 md:space-y-4">
            <ProfilePageTitle title="Maqola yuboruvchi" />

            <div className="p-4 bg-brand-foreground border-t-2">
                <div className="flex flex-col md:flex-row gap-6 items-start">
                    {/* Photo */}
                    <div className="flex items-center justify-center w-full md:w-auto shrink-0">
                        <div className="relative w-20 h-20 rounded-full overflow-hidden border border-primary flex items-center justify-center bg-white">
                            {/* Placeholder if no image */}
                            <User className="w-10 h-10 text-primary" />
                        </div>
                    </div>

                    {/* Details */}
                    <div className="flex-1 w-full">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-center">
                            <div className="space-y-2 text-center md:text-left">
                                <h4 className="font-semibold text-lg text-brand uppercase leading-tight">
                                    ISMOILOV DUSTMUROD G'AYBULLA O'G'LI
                                </h4>
                                <div className="flex flex-col md:flex-row items-center md:items-start gap-1 md:gap-4 text-sm text-brand/70 justify-center md:justify-start">
                                    <div className="flex items-center gap-1">
                                        <span>Science ID:</span>
                                        <span className="text-primary font-semibold">BNV-0125-0002</span>
                                    </div>
                                </div>
                                <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 text-sm text-brand/70">
                                    <div className="flex items-center gap-1">
                                        <span>Ta'lim daraja:</span>
                                        <span className="font-semibold text-primary">PhD</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <span>Ilmiy unvoni:</span>
                                        <span className="font-semibold text-primary">Professor</span>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-3 pt-2 md:pt-0 border-t md:border-t-0 border-dashed border-brand/20 md:pl-6">
                                <div className="flex items-start gap-3">
                                    <Building2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                                    <span className="text-sm font-medium text-brand">
                                        Innovation rivojlanish agentligi huzuridagi Ilmiy-texnik axborot markazi
                                    </span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Briefcase className="w-5 h-5 text-primary shrink-0" />
                                    <span className="text-sm font-medium text-brand">
                                        Bo'lim boshlig'i
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
