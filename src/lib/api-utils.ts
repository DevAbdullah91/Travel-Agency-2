import { NextResponse } from 'next/server';
import { MongoConfigError } from '@/lib/mongodb';

export function handleApiError(err: unknown) {
  if (err instanceof MongoConfigError) {
    return NextResponse.json({ error: err.message, code: 'MONGO_NOT_CONFIGURED' }, { status: 503 });
  }
  const msg = err instanceof Error ? err.message : 'Unexpected server error';
  const status = msg.toLowerCase().includes('not found') ? 404 : 500;
  return NextResponse.json({ error: msg }, { status });
}
