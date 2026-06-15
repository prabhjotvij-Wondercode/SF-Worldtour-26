const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateScorePayload(body) {
  const errors = [];

  const name = String(body?.name ?? "").trim();
  const email = String(body?.email ?? "").trim().toLowerCase();
  const company = String(body?.company ?? "").trim();
  const seconds = Number(body?.seconds);
  const moves = Number(body?.moves);
  const tier = String(body?.tier ?? "").trim();
  const prize = String(body?.prize ?? "").trim();
  const prizeValue = Number(body?.prizeValue ?? 0);
  const prizeCode = String(body?.prizeCode ?? "").trim();
  const consent = Boolean(body?.consent);

  if (!name || name.length > 120) errors.push("Invalid name");
  if (!EMAIL_RE.test(email) || email.length > 254) errors.push("Invalid email");
  if (company.length > 200) errors.push("Company too long");
  if (!Number.isFinite(seconds) || seconds < 5 || seconds > 600) errors.push("Invalid time");
  if (!Number.isInteger(moves) || moves < 8 || moves > 200) errors.push("Invalid moves");
  if (!tier) errors.push("Missing tier");
  if (!consent) errors.push("Consent required");

  if (errors.length) return { ok: false, errors };

  return {
    ok: true,
    data: {
      name,
      email,
      company: company || null,
      seconds: Math.round(seconds * 10) / 10,
      moves,
      tier,
      prize: prize || null,
      prize_value: Number.isFinite(prizeValue) ? prizeValue : 0,
      prize_code: prizeCode || null,
      consent_given: true,
    },
  };
}
