import type { Metadata } from 'next';
import HomeView from '@/components/views/HomeView';
import { listPackagesSafe } from '@/lib/packages-repo';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Home - Joyland Travel & Tours | Karachi, Pakistan',
  description:
    'Joyland Travel & Tours (DTS Licence No. 6185) — Trusted tour packages, Umrah journeys, worldwide air ticketing, visas, and executive travel solutions from Karachi, Pakistan.',
};

export default async function HomePage() {
  const { packages } = await listPackagesSafe();
  return <HomeView packages={packages} />;
}
