import { NextResponse } from 'next/server';
import { MongoConfigError } from '@/lib/mongodb';

export function handleApiError(err: unknown) {
  if (err instanceof MongoConfigError) {
    return NextResponse.json({ error: err.message, code: 'MONGO_NOT_CONFIGURED' }, { status: 503 });
  }
  const msg = err instanceof Error ? err.message : 'Unexpected server error';
  const lower = msg.toLowerCase();

  if (
    lower.includes('ssl alert number 80') ||
    lower.includes('tlsv1 alert internal error') ||
    lower.includes('server selection timed out') ||
    lower.includes('mongoserverselectionerror')
  ) {
    console.error('[MongoDB Connection Error]', msg);
    return NextResponse.json(
      {
        error:
          'Unable to reach MongoDB Atlas from this server. In MongoDB Atlas → Network Access → IP Access List, allow 0.0.0.0/0 (Allow Access from Anywhere) so Vercel can connect.',
        code: 'MONGO_TLS_OR_NETWORK_ERROR',
      },
      { status: 503 }
    );
  }

  const status = lower.includes('not found') ? 404 : 500;
  return NextResponse.json({ error: msg }, { status });
}
