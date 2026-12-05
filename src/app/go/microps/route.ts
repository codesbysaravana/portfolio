import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const PRIMARY = 'https://microps.in';
// Always-on Vercel copy of the MicrOps frontend (public landing page + product tour).
// Its sign-in and dashboard call the same microps.in API, so they only work while the main host is up.
const FALLBACK = 'https://microps-development.vercel.app/';

async function isPrimaryUp(): Promise<boolean> {
  try {
    const res = await fetch(PRIMARY, {
      method: 'GET',
      redirect: 'manual',
      cache: 'no-store',
      signal: AbortSignal.timeout(3000),
    });
    // Cloudflare returns 52x when the origin is stopped.
    return res.status < 500;
  } catch {
    return false;
  }
}

export async function GET() {
  const target = (await isPrimaryUp()) ? PRIMARY : FALLBACK;
  const res = NextResponse.redirect(target, 307);
  res.headers.set('Cache-Control', 'no-store');
  return res;
}
