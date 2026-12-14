import { NextResponse } from 'next/server';
import { revalidateTag } from 'next/cache';
import { timingSafeEqual, createHash } from 'crypto';
import { WORKS_TAG } from '@/lib/projects';

// Called by the admin API after a project is created, edited or deleted,
// so the Works pages update immediately instead of within 60 seconds.
const hash = (s) => createHash('sha256').update(s).digest();

export async function POST(req) {
  const secret = process.env.REVALIDATE_SECRET;
  const given = req.headers.get('x-revalidate-secret') || '';
  if (!secret || !timingSafeEqual(hash(given), hash(secret))) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  revalidateTag(WORKS_TAG);
  return NextResponse.json({ ok: true, revalidated: WORKS_TAG });
}
