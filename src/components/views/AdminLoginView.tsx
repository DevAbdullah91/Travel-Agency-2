'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import PageShell from '@/components/PageShell';

export default function AdminLoginView() {
  const router = useRouter();
  const [email, setEmail] = useState('admin@columbus-travel.com');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Invalid credentials');
        return;
      }
      router.push('/admin');
      router.refresh();
    } catch {
      setError('Unable to sign in right now.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageShell bodyClass="wp-singular page-template page-custom-logo wp-theme-columbus-travel">
      <div
        className="min-vh-100 d-flex align-items-center justify-content-center p-4"
        style={{ backgroundColor: '#fef8ed' }}
      >
        <div
          className="bg-white p-4 p-md-5 w-100"
          style={{
            maxWidth: '460px',
            borderRadius: '24px',
            border: '1px solid rgba(38,34,98,0.12)',
            boxShadow: '0 20px 50px rgba(38,34,98,0.08)',
          }}
        >
          <div className="mb-4 text-center">
            <Link href="/" className="d-inline-block mb-3">
              <img
                src="/assets/images/white.png"
                alt="Joyland Travels & Tours"
                width={128}
                height={128}
                style={{
                  objectFit: 'contain',
                  borderRadius: '18px',
                  border: '1px solid rgba(38,34,98,0.08)',
                }}
              />
            </Link>
            <h1 className="text-26 font-600 c-dark-blue mb-1">Admin Portal</h1>
            <p className="text-14 c-dark-blue opacity-75 mb-0">
              Manage Travel Packages &amp; Customer Bookings
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="admin-email" className="d-block text-14 font-600 c-dark-blue mb-1">
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                className="w-100 px-3 py-2 text-16"
                style={{
                  borderRadius: '12px',
                  border: '1px solid rgba(38,34,98,0.2)',
                  color: '#262262',
                }}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-4">
              <label htmlFor="admin-password" className="d-block text-14 font-600 c-dark-blue mb-1">
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                className="w-100 px-3 py-2 text-16"
                style={{
                  borderRadius: '12px',
                  border: '1px solid rgba(38,34,98,0.2)',
                  color: '#262262',
                }}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                required
              />
            </div>

            {error && (
              <div className="mb-3 p-2 text-14" style={{ background: '#fee2e2', color: '#991b1b', borderRadius: '10px' }}>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-100 py-3 border-0 text-16 font-600"
              style={{
                borderRadius: '999px',
                backgroundColor: '#262262',
                color: '#fff',
                cursor: 'pointer',
              }}
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-4 text-center">
            <Link href="/travel-packages" className="text-14" style={{ color: '#379eda' }}>
              ← Back to Travel Packages
            </Link>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
