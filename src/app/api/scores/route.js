import { NextResponse } from "next/server";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase-server";
import { PRIZE_CATALOG, resolveAward } from "@/lib/prize-catalog";
import { validateLeadPayload } from "@/lib/validate-lead";

export const dynamic = "force-dynamic";

async function loadPrizes() {
  if (!isSupabaseConfigured()) return PRIZE_CATALOG;

  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("prizes")
    .select("id,title,description,min_score,max_score,is_active,sort_order")
    .eq("is_active", true);

  if (error || !data?.length) return PRIZE_CATALOG;
  return data;
}

export async function POST(request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Database not configured." }, { status: 503 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const result = validateLeadPayload(body);
  if (!result.ok) {
    return NextResponse.json({ error: result.errors.join(", ") }, { status: 400 });
  }

  try {
    const prizes = await loadPrizes();
    const award = resolveAward(prizes, result.data.seconds, result.data.moves);
    const supabase = getSupabaseAdmin();
    const now = new Date().toISOString();

    const { data: existing } = await supabase
      .from("leads")
      .select("id,score,rounds_completed,reward_name,reward_description")
      .eq("email", result.data.email)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    let row;

    if (existing) {
      const improved = award.gameScore > (existing.score ?? 0);
      const { data, error } = await supabase
        .from("leads")
        .update({
          first_name: result.data.first_name,
          last_name: result.data.last_name,
          company: result.data.company,
          phone: result.data.phone,
          score: improved ? award.gameScore : existing.score,
          rounds_completed: existing.rounds_completed + 1,
          reward_name: improved ? award.prize.title : existing.reward_name,
          reward_description: improved ? award.prize.description : existing.reward_description,
          has_played: true,
          played_at: now,
        })
        .eq("id", existing.id)
        .select("id,score,reward_name,reward_description,played_at")
        .single();

      if (error) throw error;
      row = data;
    } else {
      const { data, error } = await supabase
        .from("leads")
        .insert({
          first_name: result.data.first_name,
          last_name: result.data.last_name,
          company: result.data.company,
          email: result.data.email,
          phone: result.data.phone,
          score: award.gameScore,
          rounds_completed: 1,
          reward_name: award.prize.title,
          reward_description: award.prize.description,
          has_played: true,
          played_at: now,
        })
        .select("id,score,reward_name,reward_description,played_at")
        .single();

      if (error) throw error;
      row = data;
    }

    return NextResponse.json({
      ok: true,
      id: row.id,
      score: row.score,
      prize: row.reward_name,
      prizeDescription: row.reward_description,
      ts: new Date(row.played_at).getTime(),
    });
  } catch (err) {
    console.error("scores POST", err);
    return NextResponse.json({ error: "Failed to save lead" }, { status: 500 });
  }
}
