import NextAuth from 'next-auth';
import { authConfig } from '@/lib/auth.config';

const { auth } = NextAuth(authConfig);

export default auth((req) => {
  const isAdminRoute = req.nextUrl.pathname.startsWith('/admin');

  if (isAdminRoute && !req.auth) {
    const signIn = new URL('/auth/signin', req.nextUrl.origin);
    signIn.searchParams.set('callbackUrl', req.nextUrl.pathname);
    return Response.redirect(signIn);
  }

  if (isAdminRoute && req.auth?.user) {
    const role = (req.auth.user as { role?: string }).role;
    if (role !== 'admin' && role !== 'super-admin') {
      return Response.redirect(new URL('/', req.nextUrl.origin));
    }
  }
});

export const config = {
  matcher: ['/admin/:path*', '/dashboard/:path*'],
};
