import crypto from 'crypto';
import type { Document, Filter, WithId } from 'mongodb';
import { getDb } from '@/lib/mongodb';
import { getPackageById } from '@/lib/packages-repo';
import type { Booking, BookingInput, BookingStatus } from '@/types/travel';

let bookingIndexesInitialized = false;

function mapBooking(doc: WithId<Document>): Booking {
  return {
    id: String(doc.id),
    bookingRef: String(doc.bookingRef),
    bookingType: doc.bookingType === 'custom-trip' ? 'custom-trip' : 'travel-package',
    packageId: doc.packageId ? String(doc.packageId) : null,
    packageTitle: String(doc.packageTitle || ''),
    serviceOption: String(doc.serviceOption || 'Travel Package'),
    departureDate: String(doc.departureDate || ''),
    adults: Number(doc.adults ?? 1),
    children: Number(doc.children ?? 0),
    estimatedTotal: typeof doc.estimatedTotal === 'number' ? doc.estimatedTotal : null,
    firstName: String(doc.firstName || ''),
    lastName: String(doc.lastName || ''),
    email: String(doc.email || ''),
    phone: String(doc.phone || ''),
    company: String(doc.company || ''),
    notes: String(doc.notes || ''),
    status: (['pending', 'confirmed', 'cancelled'].includes(String(doc.status))
      ? doc.status
      : 'pending') as BookingStatus,
    adminNotes: String(doc.adminNotes || ''),
    createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : new Date().toISOString(),
    updatedAt: doc.updatedAt ? new Date(doc.updatedAt).toISOString() : new Date().toISOString(),
  };
}

async function getCollection() {
  const db = await getDb();
  const col = db.collection('bookings');
  if (!bookingIndexesInitialized) {
    await col.createIndex({ bookingRef: 1 }, { unique: true });
    await col.createIndex({ id: 1 }, { unique: true });
    await col.createIndex({ createdAt: -1 });
    bookingIndexesInitialized = true;
  }
  return col;
}

function generateBookingRef(): string {
  const year = new Date().getFullYear();
  const token = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `CT-${year}-${token}`;
}

export async function createBooking(input: BookingInput): Promise<Booking> {
  const col = await getCollection();

  let packageTitle = input.serviceOption;
  let estimatedTotal: number | null = null;
  let packageId: string | null = null;

  if (input.bookingType === 'travel-package' && input.packageId) {
    const pkg = await getPackageById(input.packageId);
    if (!pkg) {
      throw new Error('Selected travel package could not be found.');
    }
    packageId = pkg.id;
    packageTitle = pkg.title;
    if (typeof pkg.pricePerPerson === 'number') {
      const totalGuests = Math.max(1, input.adults) + Math.max(0, input.children);
      estimatedTotal = pkg.pricePerPerson * totalGuests;
    }
  }

  const now = new Date();
  const doc = {
    id: crypto.randomUUID(),
    bookingRef: generateBookingRef(),
    bookingType: input.bookingType,
    packageId,
    packageTitle,
    serviceOption: input.serviceOption.trim(),
    departureDate: input.departureDate.trim(),
    adults: Math.max(1, Math.floor(input.adults || 1)),
    children: Math.max(0, Math.floor(input.children || 0)),
    estimatedTotal,
    firstName: input.firstName.trim(),
    lastName: input.lastName.trim(),
    email: input.email.trim().toLowerCase(),
    phone: input.phone.trim(),
    company: (input.company || '').trim(),
    notes: (input.notes || '').trim(),
    status: 'pending' as BookingStatus,
    adminNotes: '',
    createdAt: now,
    updatedAt: now,
  };

  await col.insertOne(doc);
  return mapBooking({ _id: doc.id as unknown as WithId<Document>['_id'], ...doc });
}

export async function listBookings(params: { status?: string; search?: string } = {}): Promise<{
  bookings: Booking[];
  counts: { total: number; pending: number; confirmed: number; cancelled: number };
}> {
  const col = await getCollection();
  const allDocs = await col.find({}).sort({ createdAt: -1 }).toArray();
  const allBookings = allDocs.map(mapBooking);

  const counts = {
    total: allBookings.length,
    pending: allBookings.filter((b) => b.status === 'pending').length,
    confirmed: allBookings.filter((b) => b.status === 'confirmed').length,
    cancelled: allBookings.filter((b) => b.status === 'cancelled').length,
  };

  const query: Filter<Document> = {};
  if (params.status && ['pending', 'confirmed', 'cancelled'].includes(params.status)) {
    query.status = params.status;
  }
  if (params.search?.trim()) {
    const q = params.search.trim();
    query.$or = [
      { bookingRef: { $regex: q, $options: 'i' } },
      { firstName: { $regex: q, $options: 'i' } },
      { lastName: { $regex: q, $options: 'i' } },
      { email: { $regex: q, $options: 'i' } },
      { packageTitle: { $regex: q, $options: 'i' } },
    ];
  }

  const filteredDocs = await col.find(query).sort({ createdAt: -1 }).toArray();
  return {
    bookings: filteredDocs.map(mapBooking),
    counts,
  };
}

export async function lookupBooking(bookingRef: string, email: string): Promise<Booking | null> {
  const col = await getCollection();
  const doc = await col.findOne({
    bookingRef: bookingRef.trim().toUpperCase(),
    email: email.trim().toLowerCase(),
  });
  return doc ? mapBooking(doc) : null;
}

export async function updateBookingStatus(
  id: string,
  updates: { status?: BookingStatus; adminNotes?: string }
): Promise<Booking | null> {
  const col = await getCollection();
  const setFields: Record<string, unknown> = { updatedAt: new Date() };
  if (updates.status && ['pending', 'confirmed', 'cancelled'].includes(updates.status)) {
    setFields.status = updates.status;
  }
  if (updates.adminNotes !== undefined) {
    setFields.adminNotes = updates.adminNotes.trim();
  }

  const doc = await col.findOneAndUpdate({ id }, { $set: setFields }, { returnDocument: 'after' });
  return doc ? mapBooking(doc) : null;
}
