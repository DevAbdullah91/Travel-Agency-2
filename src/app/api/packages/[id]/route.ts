import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { handleApiError } from '@/lib/api-utils';
import { deletePackage, getPackageById, updatePackage } from '@/lib/packages-repo';
import type { PackageInput } from '@/types/travel';

export const dynamic = 'force-dynamic';

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const pkg = await getPackageById(id);
    if (!pkg) return NextResponse.json({ error: 'Package not found' }, { status: 404 });
    return NextResponse.json({ package: pkg });
  } catch (err) {
    return handleApiError(err);
  }
}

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
    const body = (await request.json()) as Partial<PackageInput>;
    const updated = await updatePackage(id, body);
    if (!updated) return NextResponse.json({ error: 'Package not found' }, { status: 404 });
    return NextResponse.json({ package: updated });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await isAdminAuthenticated();
  if (!session.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const deleted = await deletePackage(id);
    if (!deleted) return NextResponse.json({ error: 'Package not found' }, { status: 404 });
    return NextResponse.json({ deleted: true, id });
  } catch (err) {
    return handleApiError(err);
  }
}
