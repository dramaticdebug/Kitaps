import { cookies } from 'next/headers';
import * as jose from 'jose';

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'korkak-sair-muzeyyen-default-secret-key'
);

export interface AdminUser {
  id: string;
  username: string;
  role: string;
}

/**
 * ⚠️ DEV MODE: Authentication is bypassed in development.
 * In production, it checks for a secure HttpOnly JWT cookie.
 */
export async function getSession(): Promise<AdminUser | null> {
  // 1. DEVELOPMENT BYPASS
  if (process.env.NODE_ENV === 'development') {
    return {
      id: 'dev-admin',
      username: 'admin',
      role: 'admin'
    };
  }

  // 2. PRODUCTION JWT CHECK
  const cookieStore = cookies();
  const token = cookieStore.get('auth_token')?.value;

  if (!token) return null;

  try {
    const { payload } = await jose.jwtVerify(token, JWT_SECRET);
    return payload as unknown as AdminUser;
  } catch (error) {
    console.error('Auth Error:', error);
    return null;
  }
}

export async function signToken(payload: any) {
  return await new jose.SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('24h')
    .sign(JWT_SECRET);
}

export function getTokenCookieOptions() {
  return {
    name: 'auth_token',
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
    path: '/',
    maxAge: 60 * 60 * 24, // 24 hours
  };
}
