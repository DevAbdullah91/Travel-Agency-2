import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import AdminLoginView from '@/components/views/AdminLoginView';
import { isAdminAuthenticated } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Admin Login - Joyland Travel & Tours',
};

export default async function AdminLoginPage() {
  const session = await isAdminAuthenticated();
  if (session.authenticated) {
    redirect('/admin');
  }
  return <AdminLoginView />;
}
