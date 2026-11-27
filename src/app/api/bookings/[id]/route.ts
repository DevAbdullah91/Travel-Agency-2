import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { handleApiError } from '@/lib/api-utils';
import { updateBookingStatus } from '@/lib/bookings-repo';
import type { BookingStatus } from '@/types/travel';

export const dynamic = 'force-dynamic';

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await isAdminAuthenticated();
  if (!session.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const body = (await request.json()) as { status?: BookingStatus; adminNotes?: string };
    const updated = await updateBookingStatus(id, {
      status: body.status,
      adminNotes: body.adminNotes,
    });
    if (!updated) return NextResponse.json({ error: 'Booking not found' }, { status: 404 });
    return NextResponse.json({ booking: updated });
  } catch (err) {
    return handleApiError(err);
  }
}
