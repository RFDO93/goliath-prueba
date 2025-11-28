import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

const listPathNamePublic = ["/login", "/forgot-password", "/reset-password"];

export default async function proxy(req: NextRequest) {
  const isPublicPathName = listPathNamePublic.find(
    (pathname) => pathname === req.nextUrl.pathname
  );

  try {
    const cookieStore = await cookies();
    const authToken = await cookieStore?.get("auth_token")?.value;
    console.log("Auth Token:", authToken);
    console.log("Request URL:", req.url);
    console.log("Request Pathname:", req.nextUrl.pathname);
    console.log("Is Public Pathname:", isPublicPathName);

    console.log("1");
    if (!isPublicPathName && !authToken) {
      console.log("2");
      return NextResponse.redirect(new URL("/login", req.url));
    }

    console.log("3");
    return NextResponse.next();
  } catch (error) {
    console.log("");
    console.log("Proxy error:", error);
    return NextResponse.redirect(new URL("/login", req.url));
  }
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico).*)",
    "/login",
    "/forgot-password",
    "/reset-password",
    "/dashboard",
    "/dashboard/:path*",
  ],
};
