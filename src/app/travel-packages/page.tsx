import type { Metadata } from 'next';
import TravelPackagesView from '@/components/views/TravelPackagesView';
import { listPackagesSafe } from '@/lib/packages-repo';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Travel Packages - Joyland Travel & Tours',
  description:
    'Explore curated travel packages, group tours, Umrah journeys, and tailor-made holidays from Joyland Travel & Tours.',
};

export default async function TravelPackagesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; style?: string; destination?: string; duration?: string }>;
}) {
  const sp = await searchParams;
  const { packages: allPackages, filterOptions } = await listPackagesSafe();

  const initialCategory = sp.category || '';
  const initialStyle = sp.style || '';
  const initialDestination = sp.destination || '';
  const initialDuration = sp.duration || '';

  const filteredInitial = allPackages.filter(
    (pkg) =>
      (!initialCategory ||
        pkg.categorySlug === initialCategory ||
        pkg.category.toLowerCase().includes(initialCategory.toLowerCase())) &&
      (!initialStyle || pkg.styleSlug === initialStyle) &&
      (!initialDestination || pkg.destination.toLowerCase() === initialDestination.toLowerCase()) &&
      (!initialDuration || pkg.duration.toLowerCase() === initialDuration.toLowerCase())
  );

  return (
    <TravelPackagesView
      initialPackages={filteredInitial}
      allPackages={allPackages}
      initialFilterOptions={filterOptions}
      initialFilters={{
        category: initialCategory,
        style: initialStyle,
        destination: initialDestination,
        duration: initialDuration,
      }}
    />
  );
}
