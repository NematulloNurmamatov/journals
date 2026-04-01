import { FooterBanner } from '@/components/shared';
import { FooterContent } from './FooterContent';

interface FooterProps {
  flat?: boolean;
}

export function Footer({ flat }: FooterProps) {
  return (
    <div className="hidden lg:block">
      <FooterBanner flat={flat} height={400}>
        <FooterContent />
      </FooterBanner>
    </div>
  );
}
