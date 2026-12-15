import type { Metadata } from 'next';
import PanjangamWidget from '@/components/PanjangamWidget';

export const metadata: Metadata = {
  title: 'Daily Panjangam & Muhurat | E-Prarthana',
  description:
    'Check daily Hindu Panjangam including Tithi, Nakshatram, Yogam, Karanam, Rahu Kalam, Yamagandam, Gulikai, Abhijit Muhurat, and upcoming festivals.',
};

export default function PanjangamPage() {
  return <PanjangamWidget />;
}
