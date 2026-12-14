import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST() {
    const cookieStore = await cookies();
    const allCookies = cookieStore.getAll();

    return NextResponse.json({
        cookies: allCookies
    });

    cookieStore.set("token", "abc123", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/",
        maxAge: 1800 ///30 minutes 
        // expires: new Date(Date.now() + 60 * 60 * 1000)
    });
    cookieStore.set("token2", "xyz123", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/"
    });
    cookieStore.set("token3", "abc456", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/"
    });




    return NextResponse.json({
        message: "Cookie saved successfully"
    });

}
export async function GET() {
    const cookieStore = await cookies();

    const token1 = cookieStore.get("token");
    const token2 = cookieStore.get("token2");
    const token3 = cookieStore.get("token3");

    return NextResponse.json({
        token1: token1?.value,
        token2: token2?.value,
        token3: token3?.value

    });
}
export async function DELETE() {
    const cookieStore = await cookies();

    cookieStore.delete("token");
    cookieStore.delete("token2");
    cookieStore.delete("token3");
    return NextResponse.json({
        message: "Logout successful"
    });
}