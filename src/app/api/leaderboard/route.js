import { NextResponse } from "next/server";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

const LIMIT = 50;

export async function GET() {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ scores: [], configured: false });
  }

  try {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("leads")
      .select("id,first_name,last_name,company,score,reward_name,played_at")
      .eq("has_played", true)
      .order("score", { ascending: false, nullsFirst: false })
      .order("played_at", { ascending: true })
      .limit(LIMIT);

    if (error) throw error;

    const scores = (data ?? []).map((row) => ({
      id: row.id,
      name: `${row.first_name} ${row.last_name}`.trim(),
      company: row.company,
      score: row.score,
      prize: row.reward_name,
      ts: new Date(row.played_at).getTime(),
    }));

    return NextResponse.json({ scores, configured: true });
  } catch (err) {
    console.error("leaderboard GET", err);
    return NextResponse.json({ error: "Failed to load leaderboard" }, { status: 500 });
  }
}
