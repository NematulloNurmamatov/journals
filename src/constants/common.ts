export const PRICE_DIVISOR = 100;

/**
 * Which journal to request when the app cannot infer one from its own domain.
 *
 * Only consulted outside production: `journal.service.ts` sends `journal_id` when
 * NODE_ENV !== "production" or the host is localhost / 127.0.0.1 / *.ngrok-free.app,
 * and sends `website_url` otherwise. So this is the local- and preview-development
 * knob; a real production deployment is resolved by the domain it is served from.
 *
 * The env read below is a literal `process.env.NEXT_PUBLIC_JOURNAL_ID` on purpose:
 * Next.js only inlines static member expressions into the client bundle. A computed
 * read (`process.env[key]`) is left untouched and evaluates to undefined in the
 * browser — do not refactor this into a helper keyed by a string variable.
 */
const DEFAULT_JOURNAL_ID = 202;

function readJournalId(): number {
  const raw = process.env.NEXT_PUBLIC_JOURNAL_ID;
  const parsed = raw ? Number.parseInt(raw, 10) : Number.NaN;
  return Number.isFinite(parsed) && parsed > 0 ? parsed : DEFAULT_JOURNAL_ID;
}

export const GLOBAL_JOURNAL_ID = readJournalId();
