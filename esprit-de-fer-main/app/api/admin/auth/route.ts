import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

const COOKIE_NAME = "edf_admin_session";
const SESSION_VALUE = "edf_authenticated_admin_v1";

export async function GET() {
  const cookieStore = await cookies();
  const session = cookieStore.get(COOKIE_NAME);
  return NextResponse.json({
    authenticated: session?.value === SESSION_VALUE,
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const password = body?.password;
    const expectedPassword = process.env.ADMIN_PASSWORD || "edf2025";

    if (!password || password !== expectedPassword) {
      return NextResponse.json(
        { error: "Mot de passe incorrect" },
        { status: 401 }
      );
    }

    const response = NextResponse.json({ success: true, authenticated: true });
    response.cookies.set(COOKIE_NAME, SESSION_VALUE, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: "Requête invalide" },
      { status: 400 }
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json({ success: true, authenticated: false });
  response.cookies.delete(COOKIE_NAME);
  return response;
}
