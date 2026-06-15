import { NextResponse } from "next/server";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase-server";
import { PRIZE_CATALOG } from "@/lib/prize-catalog";

export const dynamic = "force-dynamic";

function mapRow(row) {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    min_score: row.min_score,
    max_score: row.max_score,
    is_active: row.is_active,
    sort_order: row.sort_order,
  };
}

export async function GET() {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ prizes: PRIZE_CATALOG, configured: false });
  }

  try {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("prizes")
      .select("id,title,description,min_score,max_score,is_active,sort_order")
      .eq("is_active", true)
      .order("sort_order");

    if (error) throw error;

    const prizes = (data?.length ? data : PRIZE_CATALOG).map(mapRow);
    return NextResponse.json({ prizes, configured: true });
  } catch (err) {
    console.error("prizes GET", err);
    return NextResponse.json({ prizes: PRIZE_CATALOG, configured: false });
  }
}
