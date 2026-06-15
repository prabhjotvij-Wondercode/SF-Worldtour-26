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
      .from("game_scores")
      .select("id,name,company,seconds,moves,tier,prize,prize_value,prize_code,created_at")
      .order("seconds", { ascending: true })
      .order("moves", { ascending: true })
      .order("created_at", { ascending: true })
      .limit(LIMIT);

    if (error) throw error;

    const scores = (data ?? []).map((row) => ({
      id: row.id,
      name: row.name,
      company: row.company,
      sec: Number(row.seconds),
      moves: row.moves,
      tier: row.tier,
      prize: row.prize,
      prizeValue: Number(row.prize_value ?? 0),
      prizeCode: row.prize_code,
      ts: new Date(row.created_at).getTime(),
    }));

    return NextResponse.json({ scores, configured: true });
  } catch (err) {
    console.error("leaderboard GET", err);
    return NextResponse.json({ error: "Failed to load leaderboard" }, { status: 500 });
  }
}
