import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export const middleware = (request: NextRequest) => {
  const userCookie = request.cookies.get('user');
  const themeCookie = request.cookies.get('theme');
  let isAuthenticated = false;

  if (userCookie?.value) {
    try {
      const userData = JSON.parse(userCookie.value);
      isAuthenticated = userData.role === 'admin';
    } catch (error) {
      console.error('Error parsing user cookie:', error);
    }
  }

  const isAdminPage = request.nextUrl.pathname.startsWith('/admin');

  if (isAdminPage && !isAuthenticated) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('from', request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-is-authenticated', isAuthenticated.toString());

  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    }
  });

  if (!themeCookie) {
    response.cookies.set('theme', 'light', {
      path: '/',
      httpOnly: true,
      sameSite: 'lax',
    });
  }

  return response;
};

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ]
};
