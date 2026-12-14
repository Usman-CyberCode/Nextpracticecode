import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
    const pathname = request.nextUrl.pathname;
    const token = request.cookies.get("token")?.value;
    console.log(pathname);
    console.log(token);

    if (pathname.startsWith("/dashboard") && token!== "abc123") {
        return NextResponse.redirect(
            new URL("/login", request.url)
        );
    }
    if (pathname === "/login" && token) {
        return NextResponse.redirect(
            new URL("/dashboard", request.url)
        );
    }
    return NextResponse.next();
}
export const config = {
    matcher: ["/dashboard/:path*", "/login"]
};