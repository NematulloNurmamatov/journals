export const PRICE_DIVISOR = 100;

/**
 * Which journal this deployment serves. Each journal gets its own build, so the id
 * is supplied per-deployment through NEXT_PUBLIC_JOURNAL_ID rather than edited here.
 *
 * The env read below is a literal `process.env.NEXT_PUBLIC_JOURNAL_ID` on purpose:
 * Next.js only inlines static member expressions into the client bundle. A computed
 * read (`process.env[key]`) is left untouched and evaluates to undefined in the
 * browser — do not refactor this into a helper keyed by a string variable.
 */
const DEFAULT_JOURNAL_ID = 91;

function readJournalId(): number {
  const raw = process.env.NEXT_PUBLIC_JOURNAL_ID;
  const parsed = raw ? Number.parseInt(raw, 10) : Number.NaN;
  return Number.isFinite(parsed) && parsed > 0 ? parsed : DEFAULT_JOURNAL_ID;
}

export const GLOBAL_JOURNAL_ID = readJournalId();
