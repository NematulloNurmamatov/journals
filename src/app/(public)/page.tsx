import { HomePage } from '@/components';
import { Hero } from '@/components/(public)/home/hero/Hero';

export default function Home() {
  return <HomePage hero={<Hero />} />;
}
