import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

export async function proxy(request: NextRequest) {
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
      "https://evdrraxwnedkvhflljfp.supabase.co",
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
      "sb_publishable_j6lz3qChShJvY-gMnvkT2Q_5bArLN6g",
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          response = NextResponse.next({
            request,
          });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const url = request.nextUrl.clone();

  // If visiting /admin routes
  if (url.pathname.startsWith("/admin")) {
    if (url.pathname === "/admin/login") {
      if (user) {
        url.pathname = "/admin/dashboard";
        return NextResponse.redirect(url, { headers: response.headers });
      }
    } else {
      if (!user) {
        url.pathname = "/admin/login";
        return NextResponse.redirect(url, { headers: response.headers });
      }
    }
  }

  return response;
}

export const config = {
  matcher: ["/admin/:path*"],
};
