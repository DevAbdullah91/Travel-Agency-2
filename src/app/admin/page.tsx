import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import AdminDashboardView from '@/components/views/AdminDashboardView';
import { isAdminAuthenticated } from '@/lib/auth';
import { listBookings } from '@/lib/bookings-repo';
import { isCloudinaryConfigured } from '@/lib/cloudinary';
import { listPackagesSafe } from '@/lib/packages-repo';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Admin Dashboard - Joyland Travel & Tours',
};

export default async function AdminPage() {
  const session = await isAdminAuthenticated();
  if (!session.authenticated || !session.email) {
    redirect('/admin/login');
  }

  const { packages, dbConnected } = await listPackagesSafe({ includeInactive: true });
  const cloudinaryConnected = isCloudinaryConfigured();

  let bookingsData = {
    bookings: [] as Awaited<ReturnType<typeof listBookings>>['bookings'],
    counts: { total: 0, pending: 0, confirmed: 0, cancelled: 0 },
  };
  if (dbConnected) {
    try {
      bookingsData = await listBookings();
    } catch {
      // handled cleanly via mongoConnected status banner
    }
  }

  return (
    <AdminDashboardView
      adminEmail={session.email}
      mongoConnected={dbConnected}
      cloudinaryConnected={cloudinaryConnected}
      initialPackages={packages}
      initialBookings={bookingsData.bookings}
      initialBookingCounts={bookingsData.counts}
    />
  );
}
