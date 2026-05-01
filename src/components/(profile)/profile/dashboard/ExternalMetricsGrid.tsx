"use client";

import Image from "next/image";
import scopusLogo from "@/assets/image/scopus.png";
import wosLogo from "@/assets/image/wos.png";
import etaqrizLogo from "@/assets/image/taqriz.png";

export const ExternalMetricsGrid = () => {
  return (
    <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 md:gap-5 lg:col-span-8">
      {/* Scopus H-index */}
      <div className="flex items-center border bg-white">
        <div className="relative h-25 w-25">
          <Image src={scopusLogo} alt="Scopus" fill className="object-contain" />
        </div>
        <div className="space-1">
          <p className="text-brand text-2xl font-normal">0</p>
          <p className="text-brand/70 text-sm font-medium">H-index Scopus</p>
        </div>
      </div>

      {/* WoS H-index */}
      <div className="flex items-center border bg-white">
        <div className="relative h-25 w-25">
          <Image src={wosLogo} alt="WoS" fill className="object-contain" />
        </div>
        <div className="space-1">
          <p className="text-brand text-2xl font-normal">0</p>
          <p className="text-brand/70 text-sm font-medium">H-index Wos</p>
        </div>
      </div>

      {/* E-Taqriz Rating */}
      <div className="flex items-center border bg-white">
        <div className="relative h-25 w-25">
          <Image src={etaqrizLogo} alt="E-Taqriz" fill className="object-contain" />
        </div>
        <div className="space-1">
          <p className="text-brand text-2xl font-normal">0</p>
          <p className="text-brand/70 text-sm font-medium">E-Taqrizdagi reytingi</p>
        </div>
      </div>

      {/* Reviews Given */}
      <div className="flex items-center border bg-white">
        <div className="relative h-25 w-25">
          <Image src={etaqrizLogo} alt="Reviews Given" fill className="object-contain" />
        </div>
        <div className="space-1">
          <p className="text-brand text-2xl font-normal">0</p>
          <p className="text-brand/70 text-sm font-medium">Bergan taqrizlari soni</p>
        </div>
      </div>
    </div>
  );
};
