import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import * as jose from 'jose';

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'korkak-sair-muzeyyen-default-secret-key'
);

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Protect /yonetim routes except /yonetim/login and API routes
  if (pathname.startsWith('/yonetim') && pathname !== '/yonetim/login') {
    const token = request.cookies.get('auth_token')?.value;

    if (!token) {
      return NextResponse.redirect(new URL('/yonetim/login', request.url));
    }

    try {
      await jose.jwtVerify(token, JWT_SECRET);
      return NextResponse.next();
    } catch (error) {
      return NextResponse.redirect(new URL('/yonetim/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/yonetim/:path*'],
};
