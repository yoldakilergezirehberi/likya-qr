import { NextResponse } from "next/server";
import { decrypt } from "@/lib/session";
import { cookies } from "next/headers";

export async function middleware(request) {
  const path = request.nextUrl.pathname;
  
  if (path.startsWith("/admin") && path !== "/admin/login") {
    const cookieStore = await cookies();
    const session = cookieStore.get("session")?.value;
    
    if (!session) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }
    
    const parsed = await decrypt(session);
    if (!parsed) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }
  }
  
  // Login sayfasına giderse ve zaten session varsa panele yönlendir
  if (path === "/admin/login") {
     const cookieStore = await cookies();
     const session = cookieStore.get("session")?.value;
     if (session) {
        const parsed = await decrypt(session);
        if (parsed) {
           return NextResponse.redirect(new URL("/admin", request.url));
        }
     }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
