import { NextResponse } from "next/server";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase-server";
import { hasPlayedEmail, isValidEmailFormat, normalizeEmail } from "@/lib/leads";

export const dynamic = "force-dynamic";

export async function GET(request) {
  const email = normalizeEmail(request.nextUrl.searchParams.get("email"));

  if (!email) {
    return NextResponse.json({ error: "Email is required" }, { status: 400 });
  }

  if (!isValidEmailFormat(email)) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json({ played: false, configured: false });
  }

  try {
    const supabase = getSupabaseAdmin();
    const played = await hasPlayedEmail(supabase, email);
    return NextResponse.json({ played, configured: true });
  } catch (err) {
    console.error("check-email GET", err);
    return NextResponse.json({ error: "Failed to check email" }, { status: 500 });
  }
}
