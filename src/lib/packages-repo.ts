import crypto from 'crypto';
import type { Filter, WithId, Document } from 'mongodb';
import { getDb, isMongoConfigured } from '@/lib/mongodb';
import { SEED_PACKAGES } from '@/lib/seed-packages';
import type { PackageFilterOptions, PackageInput, TravelPackage } from '@/types/travel';

let indexesInitialized = false;

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function mapPackage(doc: WithId<Document>): TravelPackage {
  return {
    id: String(doc.id),
    orderNumber: String(doc.orderNumber || '01'),
    title: String(doc.title || ''),
    description: String(doc.description || ''),
    imageUrl: String(doc.imageUrl || '/assets/images/travel-packages/pkg-01.jpg'),
    webpUrl: doc.webpUrl ? String(doc.webpUrl) : undefined,
    category: String(doc.category || 'Group Travel'),
    categorySlug: String(doc.categorySlug || slugify(String(doc.category || 'group-travel'))),
    style: String(doc.style || 'Cultural'),
    styleSlug: String(doc.styleSlug || slugify(String(doc.style || 'cultural'))),
    destination: String(doc.destination || 'Europe'),
    duration: String(doc.duration || '5 Days'),
    physicalLevel: String(doc.physicalLevel || 'Suitable for All'),
    months: String(doc.months || ''),
    departures: Array.isArray(doc.departures) ? doc.departures.map(String) : [],
    brochureUrl: String(doc.brochureUrl || ''),
    pricePerPerson: typeof doc.pricePerPerson === 'number' ? doc.pricePerPerson : null,
    maxCapacity: typeof doc.maxCapacity === 'number' ? doc.maxCapacity : 20,
    isActive: doc.isActive !== false,
    createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : new Date().toISOString(),
    updatedAt: doc.updatedAt ? new Date(doc.updatedAt).toISOString() : new Date().toISOString(),
  };
}

async function getCollection() {
  const db = await getDb();
  const col = db.collection('packages');
  if (!indexesInitialized) {
    await col.createIndex({ id: 1 }, { unique: true });
    await col.createIndex({ orderNumber: 1, createdAt: 1 });
    indexesInitialized = true;
  }
  return col;
}

export async function ensurePackagesSeeded(): Promise<void> {
  const col = await getCollection();
  const count = await col.countDocuments({});
  if (count === 0) {
    await col.insertMany(
      SEED_PACKAGES.map((pkg) => ({
        ...pkg,
        createdAt: new Date(pkg.createdAt),
        updatedAt: new Date(pkg.updatedAt),
      }))
    );
  }
}

export function buildFilterOptions(packages: TravelPackage[]): PackageFilterOptions {
  const catMap = new Map<string, string>();
  const styleMap = new Map<string, string>();
  const destSet = new Set<string>();
  const durSet = new Set<string>();

  for (const pkg of packages) {
    if (!pkg.isActive) continue;
    if (pkg.categorySlug && pkg.category) catMap.set(pkg.categorySlug, pkg.category);
    if (pkg.styleSlug && pkg.style) styleMap.set(pkg.styleSlug, pkg.style);
    if (pkg.destination) destSet.add(pkg.destination);
    if (pkg.duration) durSet.add(pkg.duration);
  }

  return {
    categories: Array.from(catMap.entries()).map(([value, label]) => ({ value, label })),
    styles: Array.from(styleMap.entries()).map(([value, label]) => ({ value, label })),
    destinations: Array.from(destSet),
    durations: Array.from(durSet),
  };
}

export interface ListPackagesParams {
  includeInactive?: boolean;
  category?: string;
  style?: string;
  destination?: string;
  duration?: string;
  search?: string;
}

export async function listPackages(params: ListPackagesParams = {}): Promise<{
  packages: TravelPackage[];
  filterOptions: PackageFilterOptions;
}> {
  await ensurePackagesSeeded();
  const col = await getCollection();

  const allDocs = await col.find({}).sort({ orderNumber: 1, createdAt: 1 }).toArray();
  const allPackages = allDocs.map(mapPackage);
  const filterOptions = buildFilterOptions(allPackages);

  const query: Filter<Document> = {};
  if (!params.includeInactive) query.isActive = { $ne: false };
  if (params.category) query.categorySlug = params.category;
  if (params.style) query.styleSlug = params.style;
  if (params.destination) query.destination = params.destination;
  if (params.duration) query.duration = params.duration;
  if (params.search?.trim()) {
    const q = params.search.trim();
    query.$or = [
      { title: { $regex: q, $options: 'i' } },
      { destination: { $regex: q, $options: 'i' } },
      { category: { $regex: q, $options: 'i' } },
    ];
  }

  const filteredDocs = await col.find(query).sort({ orderNumber: 1, createdAt: 1 }).toArray();
  return {
    packages: filteredDocs.map(mapPackage),
    filterOptions,
  };
}

export async function listPackagesSafe(params: ListPackagesParams = {}): Promise<{
  packages: TravelPackage[];
  filterOptions: PackageFilterOptions;
  dbConnected: boolean;
}> {
  if (!isMongoConfigured()) {
    const filterOptions = buildFilterOptions(SEED_PACKAGES);
    return { packages: SEED_PACKAGES, filterOptions, dbConnected: false };
  }
  try {
    const result = await listPackages(params);
    return { ...result, dbConnected: true };
  } catch {
    const filterOptions = buildFilterOptions(SEED_PACKAGES);
    return { packages: SEED_PACKAGES, filterOptions, dbConnected: false };
  }
}

export async function getPackageById(id: string): Promise<TravelPackage | null> {
  await ensurePackagesSeeded();
  const col = await getCollection();
  const doc = await col.findOne({ id });
  return doc ? mapPackage(doc) : null;
}

export async function getPackageByIdSafe(id: string): Promise<TravelPackage | null> {
  if (!isMongoConfigured()) {
    return SEED_PACKAGES.find((p) => p.id === id) || null;
  }
  try {
    return await getPackageById(id);
  } catch {
    return SEED_PACKAGES.find((p) => p.id === id) || null;
  }
}

export async function createPackage(input: PackageInput): Promise<TravelPackage> {
  await ensurePackagesSeeded();
  const col = await getCollection();

  const existing = await col.find({}, { projection: { orderNumber: 1 } }).toArray();
  const maxOrder = existing.reduce((max, doc) => {
    const num = parseInt(String(doc.orderNumber || '0'), 10);
    return Number.isFinite(num) && num > max ? num : max;
  }, 0);

  const nextOrder = input.orderNumber?.trim() || String(maxOrder + 1).padStart(2, '0');
  const id = String(Date.now()).slice(-6) + crypto.randomBytes(2).toString('hex');
  const now = new Date();

  const doc = {
    id,
    orderNumber: nextOrder,
    title: input.title.trim(),
    description: input.description.trim(),
    imageUrl: input.imageUrl.trim() || '/assets/images/travel-packages/pkg-01.jpg',
    ...(input.webpUrl ? { webpUrl: input.webpUrl.trim() } : {}),
    category: input.category.trim(),
    categorySlug: slugify(input.category),
    style: input.style.trim(),
    styleSlug: slugify(input.style),
    destination: input.destination.trim(),
    duration: input.duration.trim(),
    physicalLevel: input.physicalLevel.trim() || 'Suitable for All',
    months: input.months.trim(),
    departures: input.departures.map((d) => d.trim()).filter(Boolean),
    brochureUrl: (input.brochureUrl || '').trim(),
    pricePerPerson:
      typeof input.pricePerPerson === 'number' && !Number.isNaN(input.pricePerPerson)
        ? input.pricePerPerson
        : null,
    maxCapacity:
      typeof input.maxCapacity === 'number' && input.maxCapacity > 0 ? Math.floor(input.maxCapacity) : 20,
    isActive: input.isActive !== false,
    createdAt: now,
    updatedAt: now,
  };

  await col.insertOne(doc);
  return mapPackage({ _id: doc.id as unknown as WithId<Document>['_id'], ...doc });
}

export async function updatePackage(id: string, input: Partial<PackageInput>): Promise<TravelPackage | null> {
  await ensurePackagesSeeded();
  const col = await getCollection();

  const updates: Record<string, unknown> = { updatedAt: new Date() };
  if (input.orderNumber !== undefined) updates.orderNumber = input.orderNumber.trim();
  if (input.title !== undefined) updates.title = input.title.trim();
  if (input.description !== undefined) updates.description = input.description.trim();
  if (input.imageUrl !== undefined) {
    updates.imageUrl = input.imageUrl.trim();
    updates.webpUrl = undefined;
  }
  if (input.webpUrl !== undefined) updates.webpUrl = input.webpUrl;
  if (input.category !== undefined) {
    updates.category = input.category.trim();
    updates.categorySlug = slugify(input.category);
  }
  if (input.style !== undefined) {
    updates.style = input.style.trim();
    updates.styleSlug = slugify(input.style);
  }
  if (input.destination !== undefined) updates.destination = input.destination.trim();
  if (input.duration !== undefined) updates.duration = input.duration.trim();
  if (input.physicalLevel !== undefined) updates.physicalLevel = input.physicalLevel.trim();
  if (input.months !== undefined) updates.months = input.months.trim();
  if (input.departures !== undefined) {
    updates.departures = input.departures.map((d) => d.trim()).filter(Boolean);
  }
  if (input.brochureUrl !== undefined) updates.brochureUrl = input.brochureUrl.trim();
  if (input.pricePerPerson !== undefined) updates.pricePerPerson = input.pricePerPerson;
  if (input.maxCapacity !== undefined) updates.maxCapacity = input.maxCapacity;
  if (input.isActive !== undefined) updates.isActive = Boolean(input.isActive);

  const res = await col.findOneAndUpdate({ id }, { $set: updates }, { returnDocument: 'after' });
  return res ? mapPackage(res) : null;
}

export async function deletePackage(id: string): Promise<boolean> {
  await ensurePackagesSeeded();
  const col = await getCollection();
  const res = await col.deleteOne({ id });
  return res.deletedCount > 0;
}
