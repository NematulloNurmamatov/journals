import { HeroBanner } from "./HeroBanner";

export function Hero() {
  return (
    <HeroBanner>
      <h1 className="font-ibm-sans text-brand-foreground text-lg font-normal sm:text-2xl md:text-[32px] md:leading-10">
        TO'QIMACHILIK VA YENGIL SANOAT SOHASIDA INNOVATSION TADQIQOTLAR JURNALI
      </h1>
      <p className="font-ibm-sans text-brand-foreground text-sm font-normal sm:text-base md:text-xl">
        Nashriyot: RESEARCH AND INNOVATION CENTER
      </p>
    </HeroBanner>
  );
}
