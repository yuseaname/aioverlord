import type { Metadata } from 'next';
import { SITE_NAME, SITE_URL } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy policy for Lost in the Woods Digital.',
  alternates: { canonical: `${SITE_URL}/legal/privacy` },
  openGraph: {
    title: `${SITE_NAME} - Privacy`,
    description: 'Privacy policy for Lost in the Woods Digital.',
    url: `${SITE_URL}/legal/privacy`,
    images: ['/og-default.svg'],
  },
};

export default function PrivacyPage() {
  return (
    <div className="space-y-6 text-sm text-[var(--muted)]">
      <h1 className="text-3xl font-semibold text-white">Privacy Policy</h1>
      <p>
        We keep data minimal in beta. Progress is stored locally in your browser unless you choose to
        export it.
      </p>
      <p>
        If you enter an email for a waitlist, it is stored in localStorage only. No backend is
        connected yet.
      </p>
      <p>
        When analytics are enabled later, we will update this policy with transparent disclosures.
      </p>
    </div>
  );
}
