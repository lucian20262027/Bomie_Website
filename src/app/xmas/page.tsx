import type { Metadata } from 'next';
import XmasClient from './XmasClient';

export const metadata: Metadata = {
  title: 'Christmas & New Year Local Growth Sprint | Bomie AI',
  description:
    'This Christmas & New Year, we make a difference. Launch your holiday creator & promotional sprint with $0 platform fee, 3-Agent FTC compliance, and 30/40/30 Stripe Escrow.',
  alternates: {
    canonical: 'https://www.bomie.ai/xmas',
  },
};

export default function XmasPage() {
  return <XmasClient />;
}
