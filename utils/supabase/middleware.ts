import { authPages } from '@/lib/routes';
import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll: (cookiesToSet: { name: string; value: string; options?: CookieOptions }[]) => {
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const isAuthPage = authPages.includes(request.nextUrl.pathname);

  if (isAuthPage) {
    if (user) {
      return NextResponse.redirect(new URL('/home', request.nextUrl));
    }
    return supabaseResponse;
  }

  if (!user) {
    // Save the full URL (pathname + search params) for redirecting after login
    const redirectTo = encodeURIComponent(request.nextUrl.href);
    return NextResponse.redirect(new URL(`/sign-in?redirectTo=${redirectTo}`, request.nextUrl));
  }

  return supabaseResponse;
}
