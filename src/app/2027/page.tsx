import type { Metadata } from 'next';
import Annual2027Client from './Annual2027Client';

export const metadata: Metadata = {
  title: '2027 Annual Growth Plan for Small Businesses | Bomie AI',
  description:
    'Partner with Bomie AI to design and execute your entire 2027 seasonal promo and local creator calendar—from Q1 launch to Q4 holiday peaks.',
  alternates: {
    canonical: 'https://www.bomie.ai/2027',
  },
};

export default function Annual2027Page() {
  return <Annual2027Client />;
}
