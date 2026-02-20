import { HeroBanner } from './HeroBanner';

export function Hero() {
  return (
    <HeroBanner>
      <h1 className="font-ibm-sans font-normal text-lg sm:text-2xl md:text-[32px] md:leading-10 text-brand-foreground">
        TO'QIMACHILIK VA YENGIL SANOAT SOHASIDA INNOVATSION TADQIQOTLAR JURNALI
      </h1>
      <p className="font-ibm-sans font-normal text-sm sm:text-base md:text-xl text-brand-foreground">
        Nashriyot: RESEARCH AND INNOVATION CENTER
      </p>
    </HeroBanner>
  );
}
