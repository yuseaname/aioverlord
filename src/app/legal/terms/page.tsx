import type { Metadata } from 'next';
import { SITE_NAME, SITE_URL } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms of service for Lost in the Woods Digital.',
  alternates: { canonical: `${SITE_URL}/legal/terms` },
  openGraph: {
    title: `${SITE_NAME} - Terms`,
    description: 'Terms of service for Lost in the Woods Digital.',
    url: `${SITE_URL}/legal/terms`,
    images: ['/og-default.svg'],
  },
};

export default function TermsPage() {
  return (
    <div className="space-y-6 text-sm text-[var(--muted)]">
      <h1 className="text-3xl font-semibold text-white">Terms of Service</h1>
      <p>
        Story Mode Beta is provided as-is. You control your progress and choices. Use common sense
        and keep your own backups.
      </p>
      <p>
        We do not offer financial or legal advice. All content is for educational and entertainment
        purposes only.
      </p>
    </div>
  );
}
