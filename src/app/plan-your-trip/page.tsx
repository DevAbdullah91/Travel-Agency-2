import type { Metadata } from 'next';
import PlanYourTripView from '@/components/views/PlanYourTripView';
import { listPackagesSafe } from '@/lib/packages-repo';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Plan Your Trip - Joyland Travel & Tours',
  description:
    'Book a curated Joyland Travel & Tours package or submit a tailor-made corporate or leisure travel request.',
};

export default async function PlanYourTripPage({
  searchParams,
}: {
  searchParams: Promise<{ ID?: string; id?: string; option?: string }>;
}) {
  const sp = await searchParams;
  const { packages } = await listPackagesSafe();
  return (
    <PlanYourTripView
      packages={packages}
      initialPackageId={sp.ID || sp.id}
      initialOption={sp.option}
    />
  );
}
