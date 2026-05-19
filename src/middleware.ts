import {
  NextRequest,
  NextResponse,
} from "next/server"

export function middleware(
  request: NextRequest
) {
  const { pathname } =
    request.nextUrl

  const token =
    request.cookies.get("token")?.value

  const role =
    request.cookies.get("role")?.value

  // Protected dashboard
  if (
    pathname.startsWith("/dashboard") &&
    !token
  ) {
    return NextResponse.redirect(
      new URL("/login", request.url)
    )
  }

  // Logged in users cannot access login/register
  if (
    (pathname === "/login" ||
      pathname === "/register") &&
    token
  ) {
    return NextResponse.redirect(
      new URL("/dashboard", request.url)
    )
  }

  // Example role protection
  if (
    pathname.startsWith("/admin") &&
    role !== "admin"
  ) {
    return NextResponse.redirect(
      new URL("/forbidden", request.url)
    )
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/login",
    "/register",
    "/admin/:path*",
  ],
}