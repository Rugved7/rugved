/** "2026-12-17" → "17 December 2026", or "17 Dec 2026" when short. */
export function fmtDate(iso: string, month: "long" | "short" = "long") {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month, year: "numeric", timeZone: "UTC" }).format(
    new Date(`${iso}T00:00:00Z`),
  );
}
