import { NextResponse } from "next/server";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase-server";
import { validateScorePayload } from "@/lib/validate-score";

export const dynamic = "force-dynamic";

export async function POST(request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Database not configured. Set Supabase env vars on Vercel." },
      { status: 503 }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const result = validateScorePayload(body);
  if (!result.ok) {
    return NextResponse.json({ error: result.errors.join(", ") }, { status: 400 });
  }

  try {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("game_scores")
      .insert(result.data)
      .select("id,seconds,moves,tier,prize,prize_value,prize_code,created_at")
      .single();

    if (error) throw error;

    return NextResponse.json({
      ok: true,
      id: data.id,
      sec: Number(data.seconds),
      moves: data.moves,
      tier: data.tier,
      prize: data.prize,
      prizeValue: Number(data.prize_value ?? 0),
      prizeCode: data.prize_code,
      ts: new Date(data.created_at).getTime(),
    });
  } catch (err) {
    console.error("scores POST", err);
    return NextResponse.json({ error: "Failed to save score" }, { status: 500 });
  }
}
