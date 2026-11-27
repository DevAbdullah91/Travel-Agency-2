import type { Metadata } from 'next';
import TravelPackagesView from '@/components/views/TravelPackagesView';
import { listPackagesSafe } from '@/lib/packages-repo';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Travel Packages - Joyland Travel & Tours',
  description:
    'Explore curated travel packages and start planning your next unforgettable journey with Joyland Travel & Tours.',
};

export default async function TravelPackagesPage() {
  const { packages, filterOptions } = await listPackagesSafe();
  return (
    <TravelPackagesView
      initialPackages={packages}
      initialFilterOptions={filterOptions}
    />
  );
}
