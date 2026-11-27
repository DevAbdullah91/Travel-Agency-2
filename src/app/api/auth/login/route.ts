import { NextResponse } from 'next/server';
import { ADMIN_COOKIE_NAME, getAdminCredentials, signAdminToken } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { email?: string; password?: string };
    const email = (body.email || '').trim().toLowerCase();
    const password = body.password || '';

    const creds = getAdminCredentials();
    if (email !== creds.email || password !== creds.password) {
      return NextResponse.json({ error: 'Invalid admin email or password.' }, { status: 401 });
    }

    const token = signAdminToken(creds.email);
    const res = NextResponse.json({ authenticated: true, email: creds.email });
    res.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 7 * 24 * 60 * 60,
    });
    return res;
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }
}
