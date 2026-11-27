import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { isMongoConfigured } from '@/lib/mongodb';

export async function GET() {
  const session = await isAdminAuthenticated();
  return NextResponse.json({
    ...session,
    mongoConfigured: isMongoConfigured(),
  });
}
