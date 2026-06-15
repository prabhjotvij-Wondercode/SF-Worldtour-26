const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Client + server form validation (no game fields). */
export function validateLeadForm({ firstName, lastName, email, phone, company, consent }) {
  const fieldErrors = {};
  const fn = String(firstName ?? "").trim();
  const ln = String(lastName ?? "").trim();
  const em = String(email ?? "").trim();
  const ph = String(phone ?? "").trim();
  const co = String(company ?? "").trim();

  if (!fn) fieldErrors.firstName = "First name is required";
  else if (fn.length > 80) fieldErrors.firstName = "First name is too long";

  if (!ln) fieldErrors.lastName = "Last name is required";
  else if (ln.length > 80) fieldErrors.lastName = "Last name is too long";

  if (!em) fieldErrors.email = "Email is required";
  else if (!EMAIL_RE.test(em)) fieldErrors.email = "Enter a valid email address";
  else if (em.length > 254) fieldErrors.email = "Email is too long";

  if (!ph) fieldErrors.phone = "Phone is required";
  else if (ph.length > 30) fieldErrors.phone = "Phone is too long";

  if (!co) fieldErrors.company = "Company is required";
  else if (co.length > 200) fieldErrors.company = "Company is too long";

  if (!consent) fieldErrors.consent = "You must agree to be contacted";

  const messages = Object.values(fieldErrors);
  return {
    ok: messages.length === 0,
    fieldErrors,
  };
}

export function validateLeadPayload(body) {
  const form = validateLeadForm({
    firstName: body?.firstName,
    lastName: body?.lastName,
    email: body?.email,
    phone: body?.phone,
    company: body?.company,
    consent: body?.consent,
  });

  if (!form.ok) return { ok: false, errors: Object.values(form.fieldErrors) };

  const seconds = Number(body?.seconds);
  const moves = Number(body?.moves);
  const gameErrors = [];
  if (!Number.isFinite(seconds) || seconds < 5 || seconds > 600) gameErrors.push("Invalid time");
  if (!Number.isInteger(moves) || moves < 8 || moves > 200) gameErrors.push("Invalid moves");
  if (gameErrors.length) return { ok: false, errors: gameErrors };

  return {
    ok: true,
    data: {
      first_name: String(body.firstName).trim(),
      last_name: String(body.lastName).trim(),
      email: String(body.email).trim().toLowerCase(),
      phone: String(body.phone).trim(),
      company: String(body.company).trim(),
      seconds: Math.round(seconds * 10) / 10,
      moves,
    },
  };
}
