import { NextResponse } from "next/server";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const key = searchParams.get("key");
  const adminKey = process.env.ADMIN_EXPORT_KEY;

  if (!adminKey || key !== adminKey) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  }

  try {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("game_scores")
      .select("name,email,company,seconds,moves,tier,prize,prize_value,prize_code,consent_given,created_at")
      .order("created_at", { ascending: false });

    if (error) throw error;

    const header =
      "name,email,company,seconds,moves,tier,prize,prize_value,prize_code,consent,created_at\n";
    const rows = (data ?? [])
      .map((r) =>
        [
          r.name,
          r.email,
          r.company ?? "",
          r.seconds,
          r.moves,
          r.tier,
          r.prize ?? "",
          r.prize_value ?? 0,
          r.prize_code ?? "",
          r.consent_given ? "yes" : "no",
          r.created_at,
        ]
          .map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    return new NextResponse(header + rows, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="memory-match-leads.csv"',
      },
    });
  } catch (err) {
    console.error("export GET", err);
    return NextResponse.json({ error: "Export failed" }, { status: 500 });
  }
}
