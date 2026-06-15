const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizeEmail(email) {
  return String(email ?? "").trim().toLowerCase();
}

export function isValidEmailFormat(email) {
  const em = normalizeEmail(email);
  return em.length > 0 && EMAIL_RE.test(em) && em.length <= 254;
}

/** True if this email already completed a game (has_played). */
export async function hasPlayedEmail(supabase, email) {
  const em = normalizeEmail(email);
  if (!em) return false;

  const { data, error } = await supabase
    .from("leads")
    .select("id")
    .eq("email", em)
    .eq("has_played", true)
    .limit(1)
    .maybeSingle();

  if (error) throw error;
  return Boolean(data);
}

export const DUPLICATE_EMAIL_MESSAGE = "This email has already been used to play.";
