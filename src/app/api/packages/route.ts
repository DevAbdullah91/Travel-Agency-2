import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { handleApiError } from '@/lib/api-utils';
import { createPackage, listPackages } from '@/lib/packages-repo';
import type { PackageInput } from '@/types/travel';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const allParam = searchParams.get('all') === '1';
    const includeInactive = allParam ? (await isAdminAuthenticated()).authenticated : false;

    const category = searchParams.get('category') || '';
    const style = searchParams.get('style') || '';
    const destination = searchParams.get('destination') || '';
    const duration = searchParams.get('duration') || '';
    const search = searchParams.get('search') || '';
    const page = parseInt(searchParams.get('page') || '0', 10);
    const perPage = parseInt(searchParams.get('perPage') || '6', 10) || 6;

    const { packages, filterOptions } = await listPackages({
      includeInactive,
      category,
      style,
      destination,
      duration,
      search,
    });

    if (page > 0) {
      const start = (page - 1) * perPage;
      const sliced = packages.slice(start, start + perPage);
      const totalPages = Math.max(1, Math.ceil(packages.length / perPage));
      return NextResponse.json({
        packages: sliced,
        filterOptions,
        pagination: { page, perPage, total: packages.length, totalPages },
      });
    }

    return NextResponse.json({
      packages,
      filterOptions,
      pagination: { page: 1, perPage: packages.length || perPage, total: packages.length, totalPages: 1 },
    });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(request: Request) {
  const session = await isAdminAuthenticated();
  if (!session.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Partial<PackageInput>;
    if (!body.title?.trim() || !body.description?.trim() || !body.category?.trim() || !body.style?.trim() || !body.destination?.trim() || !body.duration?.trim()) {
      return NextResponse.json(
        { error: 'Title, description, category, style, destination, and duration are required.' },
        { status: 400 }
      );
    }

    const created = await createPackage({
      orderNumber: body.orderNumber,
      title: body.title,
      description: body.description,
      imageUrl: body.imageUrl || '/assets/images/travel-packages/pkg-01.jpg',
      webpUrl: body.webpUrl,
      category: body.category,
      style: body.style,
      destination: body.destination,
      duration: body.duration,
      physicalLevel: body.physicalLevel || 'Suitable for All',
      months: body.months || 'Year-round',
      departures: Array.isArray(body.departures) ? body.departures : [],
      brochureUrl: body.brochureUrl || '',
      pricePerPerson: body.pricePerPerson ?? null,
      maxCapacity: body.maxCapacity ?? 20,
      isActive: body.isActive !== false,
    });

    return NextResponse.json({ package: created }, { status: 201 });
  } catch (err) {
    return handleApiError(err);
  }
}
