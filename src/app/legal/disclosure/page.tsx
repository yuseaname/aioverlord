import type { Metadata } from 'next';
import { SITE_NAME, SITE_URL } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Disclosure',
  description: 'Affiliate and advertising disclosure.',
  alternates: { canonical: `${SITE_URL}/legal/disclosure` },
  openGraph: {
    title: `${SITE_NAME} - Disclosure`,
    description: 'Affiliate and advertising disclosure.',
    url: `${SITE_URL}/legal/disclosure`,
    images: ['/og-default.svg'],
  },
};

export default function DisclosurePage() {
  return (
    <div className="space-y-6 text-sm text-[var(--muted)]">
      <h1 className="text-3xl font-semibold text-white">Disclosure</h1>
      <p>
        Some future links may be affiliate links. If you click and purchase, we may earn a small
        commission at no extra cost to you.
      </p>
      <p>
        Ads will never appear next to deceptive calls to action. We will clearly label ad placements.
      </p>
    </div>
  );
}
