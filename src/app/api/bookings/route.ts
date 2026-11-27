import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { handleApiError } from '@/lib/api-utils';
import { createBooking, listBookings, lookupBooking } from '@/lib/bookings-repo';
import type { BookingInput } from '@/types/travel';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const ref = searchParams.get('ref');
    const email = searchParams.get('email');

    // Public customer lookup requires BOTH exact bookingRef & matching email
    if (ref && email) {
      const booking = await lookupBooking(ref, email);
      if (!booking) {
        return NextResponse.json(
          { error: 'No booking found matching that reference and email address.' },
          { status: 404 }
        );
      }
      return NextResponse.json({ booking });
    }

    const session = await isAdminAuthenticated();
    if (!session.authenticated) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const status = searchParams.get('status') || '';
    const search = searchParams.get('search') || '';
    const data = await listBookings({ status, search });
    return NextResponse.json(data);
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<BookingInput>;
    if (
      !body.firstName?.trim() ||
      !body.lastName?.trim() ||
      !body.email?.trim() ||
      !body.phone?.trim() ||
      !body.departureDate?.trim()
    ) {
      return NextResponse.json(
        { error: 'First name, last name, email, phone, and preferred departure date are required.' },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email.trim())) {
      return NextResponse.json({ error: 'Please provide a valid email address.' }, { status: 400 });
    }

    const booking = await createBooking({
      bookingType: body.bookingType === 'custom-trip' ? 'custom-trip' : 'travel-package',
      packageId: body.packageId || null,
      serviceOption: body.serviceOption || 'Travel Package',
      departureDate: body.departureDate,
      adults: Number(body.adults ?? 1),
      children: Number(body.children ?? 0),
      firstName: body.firstName,
      lastName: body.lastName,
      email: body.email,
      phone: body.phone,
      company: body.company || '',
      notes: body.notes || '',
    });

    return NextResponse.json({ booking }, { status: 201 });
  } catch (err) {
    return handleApiError(err);
  }
}
