'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import PageShell from '@/components/PageShell';
import type { Booking, BookingStatus, TravelPackage } from '@/types/travel';

interface AdminDashboardViewProps {
  adminEmail: string;
  mongoConnected: boolean;
  cloudinaryConnected: boolean;
  initialPackages: TravelPackage[];
  initialBookings: Booking[];
  initialBookingCounts: { total: number; pending: number; confirmed: number; cancelled: number };
}

interface PackageFormState {
  orderNumber: string;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
  style: string;
  destination: string;
  duration: string;
  physicalLevel: string;
  months: string;
  departuresText: string;
  brochureUrl: string;
  pricePerPerson: string;
  maxCapacity: string;
  isActive: boolean;
}

const EMPTY_FORM: PackageFormState = {
  orderNumber: '',
  title: '',
  description: '',
  imageUrl: '/assets/images/travel-packages/pkg-01.jpg',
  category: 'Group Travel',
  style: 'History / Civilisation',
  destination: 'Europe',
  duration: '5 Days',
  physicalLevel: 'Suitable for All',
  months: 'November / 2026',
  departuresText: '15/11/2026',
  brochureUrl: '',
  pricePerPerson: '',
  maxCapacity: '20',
  isActive: true,
};

export default function AdminDashboardView({
  adminEmail,
  mongoConnected,
  cloudinaryConnected,
  initialPackages,
  initialBookings,
  initialBookingCounts,
}: AdminDashboardViewProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'packages' | 'bookings'>('packages');
  const [packages, setPackages] = useState<TravelPackage[]>(initialPackages);
  const [bookings, setBookings] = useState<Booking[]>(initialBookings);
  const [bookingCounts, setBookingCounts] = useState(initialBookingCounts);
  const [pkgSearch, setPkgSearch] = useState('');
  const [bookingSearch, setBookingSearch] = useState('');
  const [bookingStatusFilter, setBookingStatusFilter] = useState<string>('all');

  // Package Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<PackageFormState>(EMPTY_FORM);
  const [savingPkg, setSavingPkg] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadingBrochure, setUploadingBrochure] = useState(false);
  const [actionError, setActionError] = useState('');
  const [actionSuccess, setActionSuccess] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Booking note edits
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [updatingBookingId, setUpdatingBookingId] = useState<string | null>(null);

  const refreshPackages = async () => {
    const res = await fetch('/api/packages?all=1');
    if (res.ok) {
      const data = await res.json();
      setPackages(data.packages || []);
    }
  };

  const refreshBookings = async () => {
    const res = await fetch('/api/bookings');
    if (res.ok) {
      const data = await res.json();
      setBookings(data.bookings || []);
      if (data.counts) setBookingCounts(data.counts);
    }
  };

  const openAddModal = () => {
    setEditingId(null);
    setActionError('');
    const nextOrder = String(packages.length + 1).padStart(2, '0');
    setForm({ ...EMPTY_FORM, orderNumber: nextOrder });
    setModalOpen(true);
  };

  const openEditModal = (pkg: TravelPackage) => {
    setEditingId(pkg.id);
    setActionError('');
    setForm({
      orderNumber: pkg.orderNumber,
      title: pkg.title,
      description: pkg.description,
      imageUrl: pkg.imageUrl,
      category: pkg.category,
      style: pkg.style,
      destination: pkg.destination,
      duration: pkg.duration,
      physicalLevel: pkg.physicalLevel,
      months: pkg.months,
      departuresText: pkg.departures.join(', '),
      brochureUrl: pkg.brochureUrl,
      pricePerPerson: pkg.pricePerPerson !== null ? String(pkg.pricePerPerson) : '',
      maxCapacity: String(pkg.maxCapacity || 20),
      isActive: pkg.isActive,
    });
    setModalOpen(true);
  };

  const handleFileUpload = async (
    file: File,
    field: 'imageUrl' | 'brochureUrl'
  ) => {
    setActionError('');
    if (field === 'imageUrl') setUploadingImage(true);
    else setUploadingBrochure(true);

    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) {
        setActionError(data.error || 'File upload failed.');
        return;
      }
      setForm((prev) => ({ ...prev, [field]: data.url }));
      setActionSuccess(
        field === 'imageUrl'
          ? 'Image uploaded to Cloudinary — public link added below.'
          : 'PDF brochure uploaded to Cloudinary — public link added below.'
      );
    } catch {
      setActionError('Upload failed.');
    } finally {
      if (field === 'imageUrl') setUploadingImage(false);
      else setUploadingBrochure(false);
    }
  };

  const handleSavePackage = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionError('');
    setActionSuccess('');
    setSavingPkg(true);

    const payload = {
      orderNumber: form.orderNumber.trim(),
      title: form.title.trim(),
      description: form.description.trim(),
      imageUrl: form.imageUrl.trim(),
      category: form.category.trim(),
      style: form.style.trim(),
      destination: form.destination.trim(),
      duration: form.duration.trim(),
      physicalLevel: form.physicalLevel.trim(),
      months: form.months.trim(),
      departures: form.departuresText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      brochureUrl: form.brochureUrl.trim(),
      pricePerPerson: form.pricePerPerson.trim() ? Number(form.pricePerPerson) : null,
      maxCapacity: Math.max(1, parseInt(form.maxCapacity || '20', 10)),
      isActive: form.isActive,
    };

    try {
      const url = editingId ? `/api/packages/${encodeURIComponent(editingId)}` : '/api/packages';
      const method = editingId ? 'PATCH' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setActionError(data.error || 'Could not save package.');
        return;
      }
      await refreshPackages();
      setModalOpen(false);
      setActionSuccess(editingId ? 'Package updated in MongoDB.' : 'New travel package saved to MongoDB.');
    } catch {
      setActionError('Network error while saving package.');
    } finally {
      setSavingPkg(false);
    }
  };

  const handleDeletePackage = async (id: string) => {
    setActionError('');
    setActionSuccess('');
    try {
      const res = await fetch(`/api/packages/${encodeURIComponent(id)}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) {
        setActionError(data.error || 'Failed to delete package.');
        return;
      }
      setConfirmDeleteId(null);
      await refreshPackages();
      setActionSuccess('Package deleted from MongoDB.');
    } catch {
      setActionError('Network error while deleting package.');
    }
  };

  const handleTogglePackageActive = async (pkg: TravelPackage) => {
    setActionError('');
    try {
      const res = await fetch(`/api/packages/${encodeURIComponent(pkg.id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: !pkg.isActive }),
      });
      if (res.ok) {
        await refreshPackages();
      } else {
        const d = await res.json();
        setActionError(d.error || 'Could not update visibility.');
      }
    } catch {
      setActionError('Network error updating package.');
    }
  };

  const handleBookingUpdate = async (id: string, status: BookingStatus) => {
    setUpdatingBookingId(id);
    setActionError('');
    setActionSuccess('');
    try {
      const adminNotes = noteDrafts[id];
      const res = await fetch(`/api/bookings/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status,
          ...(adminNotes !== undefined ? { adminNotes } : {}),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setActionError(data.error || 'Could not update booking.');
        return;
      }
      await refreshBookings();
      setActionSuccess(`Booking ${data.booking.bookingRef} marked as ${status}.`);
    } catch {
      setActionError('Network error updating booking.');
    } finally {
      setUpdatingBookingId(null);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  };

  const filteredPackages = packages.filter((pkg) => {
    if (!pkgSearch.trim()) return true;
    const q = pkgSearch.toLowerCase();
    return (
      pkg.title.toLowerCase().includes(q) ||
      pkg.destination.toLowerCase().includes(q) ||
      pkg.category.toLowerCase().includes(q)
    );
  });

  const filteredBookings = bookings.filter((b) => {
    if (bookingStatusFilter !== 'all' && b.status !== bookingStatusFilter) return false;
    if (!bookingSearch.trim()) return true;
    const q = bookingSearch.toLowerCase();
    return (
      b.bookingRef.toLowerCase().includes(q) ||
      b.firstName.toLowerCase().includes(q) ||
      b.lastName.toLowerCase().includes(q) ||
      b.email.toLowerCase().includes(q) ||
      b.packageTitle.toLowerCase().includes(q)
    );
  });

  return (
    <PageShell bodyClass="wp-singular page-template page-custom-logo wp-theme-columbus-travel">
      <div className="min-vh-100 pb-5" style={{ backgroundColor: '#fef8ed' }}>
        {/* Admin Top Bar */}
        <header className="bg-white border-bottom py-3 px-4 px-lg-5 d-flex flex-wrap align-items-center justify-content-between gap-3">
          <div className="d-flex align-items-center gap-3 flex-wrap">
            <Link href="/">
              <img
                src="/assets/images/white.png"
                alt="Joyland Travels & Tours"
                width={64}
                height={64}
                style={{
                  objectFit: 'contain',
                  borderRadius: '12px',
                  border: '1px solid rgba(38,34,98,0.08)',
                }}
              />
            </Link>
            <span
              className="px-3 py-1 text-12 font-600 text-uppercase"
              style={{ borderRadius: '999px', backgroundColor: '#262262', color: '#fff' }}
            >
              Admin Dashboard
            </span>
            <span
              className="px-3 py-1 text-12 font-600"
              style={{
                borderRadius: '999px',
                backgroundColor: mongoConnected ? '#d1fae5' : '#fef3c7',
                color: mongoConnected ? '#065f46' : '#92400e',
              }}
            >
              {mongoConnected ? 'MongoDB Connected' : 'MongoDB URI Needed'}
            </span>
            <span
              className="px-3 py-1 text-12 font-600"
              style={{
                borderRadius: '999px',
                backgroundColor: cloudinaryConnected ? '#dbeafe' : '#fef3c7',
                color: cloudinaryConnected ? '#1e40af' : '#92400e',
              }}
            >
              {cloudinaryConnected ? 'Cloudinary Connected' : 'Cloudinary Keys Needed'}
            </span>
          </div>

          <div className="d-flex align-items-center gap-3 flex-wrap">
            <Link href="/travel-packages" className="text-14 font-500" style={{ color: '#262262' }}>
              View Public Packages →
            </Link>
            <Link href="/plan-your-trip" className="text-14 font-500" style={{ color: '#379eda' }}>
              View Booking Page →
            </Link>
            <span className="text-14 c-dark-blue opacity-75">{adminEmail}</span>
            <button
              type="button"
              onClick={handleLogout}
              className="px-3 py-1 border-0 text-14 font-500"
              style={{ borderRadius: '999px', backgroundColor: '#f3f4f6', color: '#262262' }}
            >
              Sign Out
            </button>
          </div>
        </header>

        <div className="container-fluid px-4 px-lg-5 pt-4">
          {!mongoConnected && (
            <div
              className="p-3 mb-4 d-flex justify-content-between align-items-center flex-wrap gap-2"
              style={{ backgroundColor: '#fef3c7', color: '#92400e', borderRadius: '14px', border: '1px solid #f59e0b' }}
            >
              <div className="text-14">
                <strong>MongoDB not connected yet:</strong> Replace <code>YOUR_CLUSTER_HOST</code> inside <code>.env.local</code> with your MongoDB Atlas cluster hostname and restart Next.js so Add/Update/Delete and Bookings persist to MongoDB.
              </div>
            </div>
          )}

          {actionError && (
            <div className="p-3 mb-3 text-14" style={{ background: '#fee2e2', color: '#991b1b', borderRadius: '12px' }}>
              {actionError}
            </div>
          )}
          {actionSuccess && (
            <div className="p-3 mb-3 text-14" style={{ background: '#d1fae5', color: '#065f46', borderRadius: '12px' }}>
              {actionSuccess}
            </div>
          )}

          {/* Navigation Tabs */}
          <div className="d-flex gap-2 mb-4 flex-wrap">
            <button
              type="button"
              onClick={() => setActiveTab('packages')}
              className="px-4 py-2 border-0 text-16 font-600"
              style={{
                borderRadius: '999px',
                backgroundColor: activeTab === 'packages' ? '#262262' : '#fff',
                color: activeTab === 'packages' ? '#fff' : '#262262',
              }}
            >
              Travel Packages ({packages.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('bookings')}
              className="px-4 py-2 border-0 text-16 font-600"
              style={{
                borderRadius: '999px',
                backgroundColor: activeTab === 'bookings' ? '#262262' : '#fff',
                color: activeTab === 'bookings' ? '#fff' : '#262262',
              }}
            >
              Bookings ({bookingCounts.total})
            </button>
          </div>

          {activeTab === 'packages' ? (
            <div>
              <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
                <input
                  type="text"
                  placeholder="Search packages by title, destination, or category..."
                  className="px-3 py-2 text-16"
                  style={{
                    minWidth: '300px',
                    maxWidth: '460px',
                    flex: 1,
                    borderRadius: '999px',
                    border: '1px solid rgba(38,34,98,0.2)',
                    background: '#fff',
                    color: '#262262',
                  }}
                  value={pkgSearch}
                  onChange={(e) => setPkgSearch(e.target.value)}
                />
                <button
                  type="button"
                  data-testid="add-package-btn"
                  onClick={openAddModal}
                  className="px-4 py-2 border-0 text-16 font-600"
                  style={{ borderRadius: '999px', backgroundColor: '#379eda', color: '#262262' }}
                >
                  + Add New Package
                </button>
              </div>

              <div className="row g-3">
                {filteredPackages.map((pkg) => (
                  <div key={pkg.id} className="col-12">
                    <div
                      className="bg-white p-3 p-lg-4 d-flex flex-column flex-lg-row justify-content-between align-items-start align-items-lg-center gap-3"
                      style={{ borderRadius: '18px', border: '1px solid rgba(38,34,98,0.12)' }}
                    >
                      <div className="d-flex align-items-start gap-3">
                        <img
                          src={pkg.imageUrl}
                          alt={pkg.title}
                          width={120}
                          height={80}
                          style={{ objectFit: 'cover', borderRadius: '12px', flexShrink: 0 }}
                        />
                        <div>
                          <div className="d-flex align-items-center gap-2 flex-wrap mb-1">
                            <span className="text-14 font-600" style={{ color: '#379eda' }}>
                              #{pkg.orderNumber}
                            </span>
                            <h3 className="text-20 font-600 c-dark-blue mb-0">{pkg.title}</h3>
                            <span
                              className="px-2 py-0 text-12 font-600"
                              style={{
                                borderRadius: '999px',
                                backgroundColor: pkg.isActive ? '#d1fae5' : '#f3f4f6',
                                color: pkg.isActive ? '#065f46' : '#4b5563',
                              }}
                            >
                              {pkg.isActive ? 'Active' : 'Hidden'}
                            </span>
                          </div>
                          <div className="text-14 c-dark-blue opacity-75">
                            {pkg.category} · {pkg.style} · {pkg.destination} · {pkg.duration} · Departures: {pkg.departures.join(', ') || 'None'}
                            {typeof pkg.pricePerPerson === 'number' ? ` · €${pkg.pricePerPerson}` : ' · Price on Request'}
                          </div>
                        </div>
                      </div>

                      <div className="d-flex gap-2 flex-wrap">
                        <button
                          type="button"
                          onClick={() => openEditModal(pkg)}
                          className="px-3 py-1 border-0 text-14 font-500"
                          style={{ borderRadius: '999px', backgroundColor: '#262262', color: '#fff' }}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleTogglePackageActive(pkg)}
                          className="px-3 py-1 text-14 font-500 bg-white"
                          style={{ borderRadius: '999px', border: '1px solid rgba(38,34,98,0.25)', color: '#262262' }}
                        >
                          {pkg.isActive ? 'Hide' : 'Publish'}
                        </button>
                        {confirmDeleteId === pkg.id ? (
                          <>
                            <button
                              type="button"
                              onClick={() => handleDeletePackage(pkg.id)}
                              className="px-3 py-1 border-0 text-14 font-600"
                              style={{ borderRadius: '999px', backgroundColor: '#dc2626', color: '#fff' }}
                            >
                              Confirm Delete
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="px-3 py-1 border-0 text-14"
                              style={{ borderRadius: '999px', backgroundColor: '#e5e7eb', color: '#111827' }}
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(pkg.id)}
                            className="px-3 py-1 border-0 text-14 font-500"
                            style={{ borderRadius: '999px', backgroundColor: '#fee2e2', color: '#991b1b' }}
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div>
              {/* KPI cards */}
              <div className="row g-3 mb-4">
                {[
                  { label: 'Total Bookings', val: bookingCounts.total, bg: '#fff', color: '#262262' },
                  { label: 'Pending', val: bookingCounts.pending, bg: '#dbeafe', color: '#1e40af' },
                  { label: 'Confirmed', val: bookingCounts.confirmed, bg: '#d1fae5', color: '#065f46' },
                  { label: 'Cancelled', val: bookingCounts.cancelled, bg: '#fee2e2', color: '#991b1b' },
                ].map((k) => (
                  <div key={k.label} className="col-6 col-lg-3">
                    <div className="p-3" style={{ backgroundColor: k.bg, color: k.color, borderRadius: '16px', border: '1px solid rgba(38,34,98,0.08)' }}>
                      <div className="text-12 font-600 text-uppercase">{k.label}</div>
                      <div className="text-30 font-600">{k.val}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
                <div className="d-flex gap-2 flex-wrap">
                  {(['all', 'pending', 'confirmed', 'cancelled'] as const).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setBookingStatusFilter(st)}
                      className="px-3 py-1 border-0 text-14 font-500 text-capitalize"
                      style={{
                        borderRadius: '999px',
                        backgroundColor: bookingStatusFilter === st ? '#379eda' : '#fff',
                        color: '#262262',
                      }}
                    >
                      {st}
                    </button>
                  ))}
                </div>

                <input
                  type="text"
                  placeholder="Search bookings by ref, customer name, email..."
                  className="px-3 py-2 text-14"
                  style={{
                    minWidth: '280px',
                    borderRadius: '999px',
                    border: '1px solid rgba(38,34,98,0.2)',
                    background: '#fff',
                    color: '#262262',
                  }}
                  value={bookingSearch}
                  onChange={(e) => setBookingSearch(e.target.value)}
                />
              </div>

              <div className="row g-3">
                {filteredBookings.length === 0 ? (
                  <div className="col-12">
                    <div className="bg-white p-4 text-center c-dark-blue" style={{ borderRadius: '16px' }}>
                      No bookings found yet.
                    </div>
                  </div>
                ) : (
                  filteredBookings.map((b) => (
                    <div key={b.id} className="col-12">
                      <div
                        className="bg-white p-3 p-lg-4"
                        style={{ borderRadius: '18px', border: '1px solid rgba(38,34,98,0.12)' }}
                      >
                        <div className="d-flex justify-content-between align-items-start flex-wrap gap-3 mb-2">
                          <div>
                            <div className="d-flex align-items-center gap-2 flex-wrap">
                              <strong className="text-18 c-dark-blue">{b.bookingRef}</strong>
                              <span
                                className="px-2 py-0 text-12 font-600 text-uppercase"
                                style={{
                                  borderRadius: '999px',
                                  backgroundColor:
                                    b.status === 'confirmed'
                                      ? '#d1fae5'
                                      : b.status === 'cancelled'
                                      ? '#fee2e2'
                                      : '#dbeafe',
                                  color:
                                    b.status === 'confirmed'
                                      ? '#065f46'
                                      : b.status === 'cancelled'
                                      ? '#991b1b'
                                      : '#1e40af',
                                }}
                              >
                                {b.status}
                              </span>
                            </div>
                            <div className="text-16 font-500 c-dark-blue mt-1">{b.packageTitle}</div>
                            <div className="text-14 c-dark-blue opacity-75">
                              {b.firstName} {b.lastName} · {b.email} · {b.phone}
                              {b.company ? ` · ${b.company}` : ''}
                            </div>
                            <div className="text-14 c-dark-blue mt-1">
                              Departure: <strong>{b.departureDate}</strong> · Guests: {b.adults} Adults, {b.children} Children
                              {b.estimatedTotal !== null ? ` · Est. Total: €${b.estimatedTotal.toLocaleString()}` : ''}
                            </div>
                            {b.notes && (
                              <div className="text-14 c-dark-blue mt-1">
                                <em>Request Notes:</em> {b.notes}
                              </div>
                            )}
                          </div>

                          <div className="d-flex gap-2 flex-wrap">
                            <button
                              type="button"
                              disabled={updatingBookingId === b.id}
                              onClick={() => handleBookingUpdate(b.id, 'confirmed')}
                              className="px-3 py-1 border-0 text-14 font-500"
                              style={{ borderRadius: '999px', backgroundColor: '#d1fae5', color: '#065f46' }}
                            >
                              Confirm
                            </button>
                            <button
                              type="button"
                              disabled={updatingBookingId === b.id}
                              onClick={() => handleBookingUpdate(b.id, 'pending')}
                              className="px-3 py-1 border-0 text-14 font-500"
                              style={{ borderRadius: '999px', backgroundColor: '#dbeafe', color: '#1e40af' }}
                            >
                              Pending
                            </button>
                            <button
                              type="button"
                              disabled={updatingBookingId === b.id}
                              onClick={() => handleBookingUpdate(b.id, 'cancelled')}
                              className="px-3 py-1 border-0 text-14 font-500"
                              style={{ borderRadius: '999px', backgroundColor: '#fee2e2', color: '#991b1b' }}
                            >
                              Cancel
                            </button>
                          </div>
                        </div>

                        <div className="mt-3 pt-2 border-top d-flex gap-2 flex-wrap align-items-center">
                          <input
                            type="text"
                            placeholder="Internal consultant note (visible on status check)..."
                            className="px-3 py-1 text-14 flex-grow-1"
                            style={{
                              borderRadius: '999px',
                              border: '1px solid rgba(38,34,98,0.18)',
                              color: '#262262',
                            }}
                            value={noteDrafts[b.id] ?? b.adminNotes}
                            onChange={(e) => setNoteDrafts((prev) => ({ ...prev, [b.id]: e.target.value }))}
                          />
                          <button
                            type="button"
                            disabled={updatingBookingId === b.id}
                            onClick={() => handleBookingUpdate(b.id, b.status)}
                            className="px-3 py-1 border-0 text-14 font-500"
                            style={{ borderRadius: '999px', backgroundColor: '#262262', color: '#fff' }}
                          >
                            Save Note
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Add / Edit Package Modal */}
        {modalOpen && (
          <div
            className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3"
            style={{ backgroundColor: 'rgba(15, 23, 42, 0.55)', zIndex: 100000, overflowY: 'auto' }}
          >
            <div
              className="bg-white p-4 p-lg-5 w-100"
              style={{
                maxWidth: '760px',
                maxHeight: '92vh',
                overflowY: 'auto',
                borderRadius: '24px',
              }}
            >
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="text-24 font-600 c-dark-blue mb-0">
                  {editingId ? 'Update Travel Package' : 'Add New Travel Package'}
                </h2>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="border-0 bg-transparent text-24 c-dark-blue"
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleSavePackage}>
                <div className="row g-3">
                  <div className="col-12 col-md-3">
                    <label className="text-14 font-600 c-dark-blue mb-1 d-block">Order #</label>
                    <input
                      type="text"
                      className="w-100 px-3 py-2"
                      style={{ borderRadius: '10px', border: '1px solid rgba(38,34,98,0.2)' }}
                      value={form.orderNumber}
                      onChange={(e) => setForm({ ...form, orderNumber: e.target.value })}
                    />
                  </div>
                  <div className="col-12 col-md-9">
                    <label className="text-14 font-600 c-dark-blue mb-1 d-block">Package Title *</label>
                    <input
                      type="text"
                      required
                      className="w-100 px-3 py-2"
                      style={{ borderRadius: '10px', border: '1px solid rgba(38,34,98,0.2)' }}
                      value={form.title}
                      onChange={(e) => setForm({ ...form, title: e.target.value })}
                    />
                  </div>

                  <div className="col-12">
                    <label className="text-14 font-600 c-dark-blue mb-1 d-block">Description *</label>
                    <textarea
                      required
                      rows={3}
                      className="w-100 px-3 py-2"
                      style={{ borderRadius: '10px', border: '1px solid rgba(38,34,98,0.2)' }}
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                    />
                  </div>

                  <div className="col-12 col-md-6">
                    <label className="text-14 font-600 c-dark-blue mb-1 d-block">Category *</label>
                    <input
                      type="text"
                      required
                      className="w-100 px-3 py-2"
                      style={{ borderRadius: '10px', border: '1px solid rgba(38,34,98,0.2)' }}
                      value={form.category}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                    />
                  </div>
                  <div className="col-12 col-md-6">
                    <label className="text-14 font-600 c-dark-blue mb-1 d-block">Style *</label>
                    <input
                      type="text"
                      required
                      className="w-100 px-3 py-2"
                      style={{ borderRadius: '10px', border: '1px solid rgba(38,34,98,0.2)' }}
                      value={form.style}
                      onChange={(e) => setForm({ ...form, style: e.target.value })}
                    />
                  </div>

                  <div className="col-12 col-md-4">
                    <label className="text-14 font-600 c-dark-blue mb-1 d-block">Destination *</label>
                    <input
                      type="text"
                      required
                      className="w-100 px-3 py-2"
                      style={{ borderRadius: '10px', border: '1px solid rgba(38,34,98,0.2)' }}
                      value={form.destination}
                      onChange={(e) => setForm({ ...form, destination: e.target.value })}
                    />
                  </div>
                  <div className="col-12 col-md-4">
                    <label className="text-14 font-600 c-dark-blue mb-1 d-block">Duration *</label>
                    <input
                      type="text"
                      required
                      className="w-100 px-3 py-2"
                      style={{ borderRadius: '10px', border: '1px solid rgba(38,34,98,0.2)' }}
                      value={form.duration}
                      onChange={(e) => setForm({ ...form, duration: e.target.value })}
                    />
                  </div>
                  <div className="col-12 col-md-4">
                    <label className="text-14 font-600 c-dark-blue mb-1 d-block">Physical Level</label>
                    <input
                      type="text"
                      className="w-100 px-3 py-2"
                      style={{ borderRadius: '10px', border: '1px solid rgba(38,34,98,0.2)' }}
                      value={form.physicalLevel}
                      onChange={(e) => setForm({ ...form, physicalLevel: e.target.value })}
                    />
                  </div>

                  <div className="col-12 col-md-6">
                    <label className="text-14 font-600 c-dark-blue mb-1 d-block">Months</label>
                    <input
                      type="text"
                      placeholder="e.g. August / 2026"
                      className="w-100 px-3 py-2"
                      style={{ borderRadius: '10px', border: '1px solid rgba(38,34,98,0.2)' }}
                      value={form.months}
                      onChange={(e) => setForm({ ...form, months: e.target.value })}
                    />
                  </div>
                  <div className="col-12 col-md-6">
                    <label className="text-14 font-600 c-dark-blue mb-1 d-block">Departures (comma separated)</label>
                    <input
                      type="text"
                      placeholder="13/08/2026, 20/09/2026"
                      className="w-100 px-3 py-2"
                      style={{ borderRadius: '10px', border: '1px solid rgba(38,34,98,0.2)' }}
                      value={form.departuresText}
                      onChange={(e) => setForm({ ...form, departuresText: e.target.value })}
                    />
                  </div>

                  <div className="col-12 col-md-6">
                    <label className="text-14 font-600 c-dark-blue mb-1 d-block">Price Per Person (EUR, optional)</label>
                    <input
                      type="number"
                      placeholder="Leave empty for Price on Request"
                      className="w-100 px-3 py-2"
                      style={{ borderRadius: '10px', border: '1px solid rgba(38,34,98,0.2)' }}
                      value={form.pricePerPerson}
                      onChange={(e) => setForm({ ...form, pricePerPerson: e.target.value })}
                    />
                  </div>
                  <div className="col-12 col-md-6">
                    <label className="text-14 font-600 c-dark-blue mb-1 d-block">Max Capacity</label>
                    <input
                      type="number"
                      min={1}
                      className="w-100 px-3 py-2"
                      style={{ borderRadius: '10px', border: '1px solid rgba(38,34,98,0.2)' }}
                      value={form.maxCapacity}
                      onChange={(e) => setForm({ ...form, maxCapacity: e.target.value })}
                    />
                  </div>

                  <div className="col-12">
                    <label className="text-14 font-600 c-dark-blue mb-1 d-block">Cover Image URL or Upload via Cloudinary</label>
                    <div className="d-flex gap-2 flex-wrap align-items-center">
                      <input
                        type="text"
                        placeholder="https://res.cloudinary.com/..."
                        className="flex-grow-1 px-3 py-2"
                        style={{ borderRadius: '10px', border: '1px solid rgba(38,34,98,0.2)' }}
                        value={form.imageUrl}
                        onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                      />
                      <label
                        className="px-3 py-2 text-14 font-500 mb-0"
                        style={{ borderRadius: '10px', backgroundColor: '#fef8ed', color: '#262262', cursor: 'pointer', border: '1px solid rgba(38,34,98,0.2)' }}
                      >
                        {uploadingImage ? 'Uploading to Cloudinary...' : 'Upload Image'}
                        <input
                          type="file"
                          accept=".jpg,.jpeg,.png,.webp"
                          hidden
                          disabled={uploadingImage}
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) handleFileUpload(f, 'imageUrl');
                            e.target.value = '';
                          }}
                        />
                      </label>
                    </div>
                    {form.imageUrl && /^https?:\/\//i.test(form.imageUrl) && (
                      <div className="mt-1 text-12">
                        <a href={form.imageUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#379eda' }}>
                          Open public image link ↗
                        </a>
                      </div>
                    )}
                  </div>

                  <div className="col-12">
                    <label className="text-14 font-600 c-dark-blue mb-1 d-block">Brochure PDF URL or Upload via Cloudinary</label>
                    <div className="d-flex gap-2 flex-wrap align-items-center">
                      <input
                        type="text"
                        placeholder="https://res.cloudinary.com/... or PDF link"
                        className="flex-grow-1 px-3 py-2"
                        style={{ borderRadius: '10px', border: '1px solid rgba(38,34,98,0.2)' }}
                        value={form.brochureUrl}
                        onChange={(e) => setForm({ ...form, brochureUrl: e.target.value })}
                      />
                      <label
                        className="px-3 py-2 text-14 font-500 mb-0"
                        style={{ borderRadius: '10px', backgroundColor: '#fef8ed', color: '#262262', cursor: 'pointer', border: '1px solid rgba(38,34,98,0.2)' }}
                      >
                        {uploadingBrochure ? 'Uploading to Cloudinary...' : 'Upload PDF'}
                        <input
                          type="file"
                          accept=".pdf"
                          hidden
                          disabled={uploadingBrochure}
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) handleFileUpload(f, 'brochureUrl');
                            e.target.value = '';
                          }}
                        />
                      </label>
                    </div>
                    {form.brochureUrl && /^https?:\/\//i.test(form.brochureUrl) && (
                      <div className="mt-1 text-12">
                        <a href={form.brochureUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#379eda' }}>
                          Open public PDF link ↗
                        </a>
                      </div>
                    )}
                  </div>

                  <div className="col-12">
                    <label className="d-flex align-items-center gap-2 text-14 c-dark-blue" style={{ cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={form.isActive}
                        onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                      />
                      Active (visible on public Travel Packages page)
                    </label>
                  </div>
                </div>

                {actionError && (
                  <div className="mt-3 p-2 text-14" style={{ background: '#fee2e2', color: '#991b1b', borderRadius: '10px' }}>
                    {actionError}
                  </div>
                )}

                <div className="mt-4 d-flex justify-content-end gap-2">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2 border-0 text-14 font-500"
                    style={{ borderRadius: '999px', backgroundColor: '#f3f4f6', color: '#262262' }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={savingPkg}
                    className="px-4 py-2 border-0 text-14 font-600"
                    style={{ borderRadius: '999px', backgroundColor: '#262262', color: '#fff' }}
                  >
                    {savingPkg ? 'Saving...' : editingId ? 'Save Changes' : 'Create Package'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </PageShell>
  );
}
