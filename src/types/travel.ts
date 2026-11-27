export type BookingStatus = 'pending' | 'confirmed' | 'cancelled';
export type BookingType = 'travel-package' | 'custom-trip';

export interface TravelPackage {
  id: string;
  orderNumber: string;
  title: string;
  description: string;
  imageUrl: string;
  webpUrl?: string;
  category: string;
  categorySlug: string;
  style: string;
  styleSlug: string;
  destination: string;
  duration: string;
  physicalLevel: string;
  months: string;
  departures: string[];
  brochureUrl: string;
  pricePerPerson: number | null;
  maxCapacity: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PackageFilterOptions {
  categories: { label: string; value: string }[];
  styles: { label: string; value: string }[];
  destinations: string[];
  durations: string[];
}

export interface PackageInput {
  orderNumber?: string;
  title: string;
  description: string;
  imageUrl: string;
  webpUrl?: string;
  category: string;
  style: string;
  destination: string;
  duration: string;
  physicalLevel: string;
  months: string;
  departures: string[];
  brochureUrl?: string;
  pricePerPerson?: number | null;
  maxCapacity?: number;
  isActive?: boolean;
}

export interface Booking {
  id: string;
  bookingRef: string;
  bookingType: BookingType;
  packageId: string | null;
  packageTitle: string;
  serviceOption: string;
  departureDate: string;
  adults: number;
  children: number;
  estimatedTotal: number | null;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  notes: string;
  status: BookingStatus;
  adminNotes: string;
  createdAt: string;
  updatedAt: string;
}

export interface BookingInput {
  bookingType: BookingType;
  packageId?: string | null;
  serviceOption: string;
  departureDate: string;
  adults: number;
  children: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company?: string;
  notes?: string;
}
