import type { JournalType } from "@/types";

/**
 * Every design variant this frontend can render. Adding one here is step 1 of adding a
 * variant; step 2 is registering its components in
 * `src/components/(public)/variants/registry.ts`, which is typed against `JournalType`
 * and will fail the build until every variant has a full set of slots.
 */
export const JOURNAL_TYPES = ["classic", "pro"] as const satisfies readonly JournalType[];

/**
 * Rendered when the journal config has not arrived yet, or names a variant this build
 * does not know about. Keep this at the oldest/most complete variant.
 */
export const DEFAULT_JOURNAL_TYPE: JournalType = "classic";

export function isJournalType(value: unknown): value is JournalType {
  return typeof value === "string" && (JOURNAL_TYPES as readonly string[]).includes(value);
}

/**
 * Local- and preview-development knob for the design variant, mirroring how
 * `GLOBAL_JOURNAL_ID` (src/constants/common.ts) lets you pick a journal locally.
 *
 * Deliberately ignored in production builds: a real deployment must take its variant from
 * the journal config the domain resolves to, never from a value baked into the bundle.
 * `next build` sets NODE_ENV=production, so this is also compiled out of Docker images —
 * which is why the variable is absent from `Dockerfile` and `docker-compose.yml`.
 *
 * The env read is a literal `process.env.NEXT_PUBLIC_JOURNAL_TYPE` on purpose: Next.js
 * only inlines static member expressions into the client bundle (see the longer note in
 * src/constants/common.ts).
 */
export const JOURNAL_TYPE_OVERRIDE: JournalType | undefined = (() => {
  if (process.env.NODE_ENV === "production") return undefined;
  const raw = process.env.NEXT_PUBLIC_JOURNAL_TYPE?.trim().toLowerCase();
  return isJournalType(raw) ? raw : undefined;
})();

/**
 * Raw `conf.type` values the API may send, mapped onto the variant that renders them.
 *
 * This exists because the backend's naming is not settled: today `conf.type` only ever
 * says `"classic"`, and whatever it eventually sends for the second design may be spelled
 * differently ("pro", "premium", "modern", …). When that name is known, add one line here
 * — no component, route or registry change is needed:
 *
 *     premium: "pro",
 *
 * Keys are matched lowercased and trimmed. Anything not listed falls back to
 * `DEFAULT_JOURNAL_TYPE`, so an unrecognised value degrades to the classic site instead of
 * breaking the page.
 */
const JOURNAL_TYPE_ALIASES: Record<string, JournalType> = {
  classic: "classic",
  pro: "pro",
};

let hasWarnedAboutUnknownType = false;

/**
 * Narrows a raw `conf.type` coming off the API into a variant this build can render.
 * The dev override wins when set, so you can work on `pro` against a `classic` journal.
 */
export function resolveJournalType(rawType: string | undefined): JournalType {
  if (JOURNAL_TYPE_OVERRIDE) return JOURNAL_TYPE_OVERRIDE;

  const key = rawType?.trim().toLowerCase();
  if (!key) return DEFAULT_JOURNAL_TYPE;

  const mapped = JOURNAL_TYPE_ALIASES[key];
  if (mapped) return mapped;

  // Loud in development, silent in production: this is how you find out that the backend
  // started sending a variant name this build has never heard of.
  if (process.env.NODE_ENV !== "production" && !hasWarnedAboutUnknownType) {
    hasWarnedAboutUnknownType = true;
    console.warn(
      `[journal-variant] Unknown conf.type "${rawType}" — rendering "${DEFAULT_JOURNAL_TYPE}". ` +
        `Map it in JOURNAL_TYPE_ALIASES (src/lib/journal-variant.ts) if it should render another variant.`,
    );
  }

  return DEFAULT_JOURNAL_TYPE;
}
