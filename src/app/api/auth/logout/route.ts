import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getTokenCookieOptions } from '@/lib/auth';

export async function POST() {
  const cookieOptions = getTokenCookieOptions();
  
  cookies().set(cookieOptions.name, '', {
    ...cookieOptions,
    maxAge: 0,
  });

  return NextResponse.json({ success: true });
}
