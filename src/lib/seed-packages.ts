import type { TravelPackage } from '@/types/travel';

const now = '2026-06-01T00:00:00.000Z';

export const SEED_PACKAGES: TravelPackage[] = [
  {
    id: '848',
    orderNumber: '01',
    title: 'Georgia Cultural Discovery Tour (2)',
    description:
      'Discover the rich cultural heritage, breathtaking landscapes, and warm hospitality of Georgia on this immersive 5-day journey. From the historic capital of Tbilisi to UNESCO World Heritage Sites, picturesque vineyards, and spectacular mountain scenery, this itinerary offers a perfect blend of history, culture, gastronomy, and natural beauty.',
    imageUrl: '/assets/images/travel-packages/pkg-01.jpg',
    webpUrl: '/assets/images/travel-packages/pkg-01.jpg.webp',
    category: 'Group Travel',
    categorySlug: 'group-travel',
    style: 'History / Civilisation',
    styleSlug: 'history-civilisation',
    destination: 'Europe',
    duration: '5 Days',
    physicalLevel: 'Suitable for All',
    months: 'August / 2026',
    departures: ['13/08/2026'],
    brochureUrl:
      'https://columbus-travel.com/wp-content/uploads/securepdfs/2026/09/Georgia-Cultural-Discovery-Tour-GE3397v2.pdf',
    pricePerPerson: null,
    maxCapacity: 20,
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: '846',
    orderNumber: '02',
    title: 'Georgia Cultural Discovery Tour',
    description:
      'Experience Georgia’s timeless charm on this thoughtfully designed 5-day cultural journey. From the historic streets of Tbilisi to UNESCO heritage landmarks, scenic vineyards of Kakheti, and the dramatic landscapes of the Caucasus Mountains, this itinerary combines history, culture, cuisine, and nature in one seamless travel experience.',
    imageUrl: '/assets/images/travel-packages/pkg-02.jpg',
    category: 'Group Travel',
    categorySlug: 'group-travel',
    style: 'History / Civilisation',
    styleSlug: 'history-civilisation',
    destination: 'Europe',
    duration: '5 Days',
    physicalLevel: 'Suitable for All',
    months: 'October / 2026',
    departures: ['25/10/2026'],
    brochureUrl:
      'https://columbus-travel.com/wp-content/uploads/securepdfs/2026/09/Georgia-Cultural-Discovery-Tour-GE3398v2.pdf',
    pricePerPerson: null,
    maxCapacity: 20,
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },
];
