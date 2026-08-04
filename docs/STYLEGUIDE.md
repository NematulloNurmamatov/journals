# Style Guide

For the tech-stack table, the command table, and the folder map, see [../CLAUDE.md](../CLAUDE.md).
This file covers formatting, linting, TypeScript rules, naming, the component template, styling,
and design tokens. For the component catalog see [COMPONENTS.md](COMPONENTS.md); for layering see
[ARCHITECTURE.md](ARCHITECTURE.md).

## Formatting

`.prettierrc`:

| Setting          | Value                             |
| ---------------- | --------------------------------- |
| `semi`           | `true`                            |
| `trailingComma`  | `"all"`                           |
| `singleQuote`    | `false`                           |
| `printWidth`     | `100`                             |
| `tabWidth`       | `2`                               |
| `useTabs`        | `false`                           |
| `bracketSpacing` | `true`                            |
| `arrowParens`    | `"always"`                        |
| `endOfLine`      | `"lf"`                            |
| `plugins`        | `["prettier-plugin-tailwindcss"]` |

`prettier-plugin-tailwindcss` reorders Tailwind class names into a canonical order automatically
on every format run — do not hand-sort them.

`.prettierignore` excludes `.next`, `node_modules`, `out`, `build`, `public`, `*.min.js`,
`coverage`, and `.env*`.

**The pre-commit hook already runs `npm run format` (then `npm run build`) on every commit** — see
[../CLAUDE.md](../CLAUDE.md#commands) for how husky wires this up. Run `npm run format` (or
`npm run format:check` in CI) yourself beforehand for a faster feedback loop.

## Linting

`eslint.config.mjs` is a flat config built from `eslint-config-next`'s `core-web-vitals` and
`typescript` presets (`next/core-web-vitals` + `next/typescript`), with a local rules override:

| Rule                                 | Setting   | Effect                                                                                                          |
| ------------------------------------ | --------- | --------------------------------------------------------------------------------------------------------------- |
| `@typescript-eslint/no-unused-vars`  | `"error"` | Unused variables/parameters fail lint (base `no-unused-vars` is `"off"` in favor of this)                       |
| `@typescript-eslint/no-explicit-any` | `"off"`   | Deliberate relaxation — `: any` annotations are **not** flagged                                                 |
| `react-hooks/set-state-in-effect`    | `"off"`   | Deliberate relaxation — permits calling a state setter inside `useEffect`, a pattern React normally warns about |

`globalIgnores` overrides `eslint-config-next`'s default ignore list with `.next/**`, `out/**`,
`build/**`, `next-env.d.ts`.

## TypeScript rules

`tsconfig.json`: `strict: true`, `noUnusedLocals: true`, `noUnusedParameters: true`,
`isolatedModules: true`, `moduleResolution: "bundler"`, target `ES2017`, path alias `@/*` →
`./src/*`. `npm run build` runs the type checker over the whole app, so an unused local/parameter
or a type error fails the build, not just the linter.

`grep -rn ": any" src | wc -l` → 60 and `grep -rn "as any" src | wc -l` → 21 already exist in
`src/` — 81 matching _lines_ (some lines carry more than one occurrence:
`grep -rno ": any" src | wc -l` → 63 actual occurrences, plus 21 for `as any` since none of those
lines repeat it, for 84 explicit-any escapes in total — same counts
[../CLAUDE.md](../CLAUDE.md) Do-not section uses). Since `@typescript-eslint/no-explicit-any` is
off, nothing catches new ones automatically — the direction of travel is to type new code properly
rather than add to the total.

## File and symbol naming

Measured over `src/components/**/*.tsx` (208 files, `find src/components -name "*.tsx" | wc -l`):

- **193 files (93%)** use PascalCase (`Header.tsx`, `ArticleSubmissionForm.tsx`).
- **15 files (7%)** use lowercase. Of those, 12 are shadcn/ui-generated primitives in
  `src/components/ui/` (`badge.tsx`, `button.tsx`, `calendar.tsx`, `dialog.tsx`,
  `dropdown-menu.tsx`, `form.tsx`, `input.tsx`, `label.tsx`, `popover.tsx`, `select.tsx`,
  `switch.tsx`, `textarea.tsx`) — lowercase is the shadcn CLI's own convention, not a project
  choice. The remaining 3 are `columns.tsx` files in three unrelated feature folders
  (`(public)/authors/components/`, `(profile)/profile/my-applications/components/`,
  `(profile)/profile/published/components/`); each exports a `useColumns()` hook returning an antd
  `ColumnsType` array, not a component, so it reads as a config/hook module rather than a
  component file.

The rule that actually follows: **component files are PascalCase.** Files that are not
themselves a component — a shadcn-generated primitive (kept lowercase by upstream convention) or
a hook/config module named for its content — are the only lowercase exceptions, and the project
does not otherwise mix cases within the same category.

Other observed conventions:

- **Hooks:** `use<Domain>.ts` in `src/lib/api/hooks/`, re-exported with `export *` from that
  folder's `index.ts`.
- **Services:** `<domain>.service.ts` in `src/lib/api/services/`, exported as a camelCase object
  (`articleService`, `authService`) from that folder's `index.ts`.
- **Types:** grouped by domain folder under `src/types/<domain>/`, except `notification-api.ts`,
  `notification-type.ts`, and `notification-ui.ts`, which are loose files directly under
  `src/types/`, imported by direct path.
- **Barrels:** every folder under `src/lib/api/services/`, `src/lib/api/hooks/`,
  `src/components/ui/`, and `src/components/shared/` carries an `index.ts` re-export.

## Component template

`src/components/ui/AlertBox.tsx` (66 lines) is a representative small component, shown here in
full and unedited:

```tsx
"use client";

import { Info, AlertCircle, CheckCircle } from "lucide-react";
import { cn } from "@/utils";

interface AlertBoxProps {
  children: React.ReactNode;
  title?: string;
  variant?: "warning" | "error" | "info" | "success";
  className?: string;
}

export const AlertBox = ({ children, title, variant = "warning", className }: AlertBoxProps) => {
  const variantStyles = {
    warning: {
      container: "bg-[#FFF9DF] border-l-4 border-[#F1C21B]",
      iconColor: "text-[#F1C21B]",
      icon: Info,
    },
    error: {
      container: "bg-red-50 border-l-4 border-red-500",
      iconColor: "text-red-500",
      icon: AlertCircle,
    },
    info: {
      container: "bg-blue-50 border-l-4 border-blue-500",
      iconColor: "text-blue-500",
      icon: Info,
    },
    success: {
      container: "bg-green-50 border-l-4 border-green-500",
      iconColor: "text-green-500",
      icon: CheckCircle,
    },
  };

  const currentVariant = variantStyles[variant];
  const IconComponent = currentVariant.icon;

  return (
    <div
      className={cn(currentVariant.container, "flex items-start gap-3 rounded-r-lg p-4", className)}
    >
      <IconComponent
        className={cn("mt-0.5 h-4 w-4 shrink-0 md:h-8 md:w-8", currentVariant.iconColor)}
      />
      <div className="w-full space-y-1 text-sm">
        {title && (
          <p
            className={cn(
              "text-lg font-semibold md:text-xl",
              variant === "warning" ? "text-brand" : "text-inherit",
            )}
          >
            {title}
          </p>
        )}
        <div
          className={cn(variant === "warning" ? "text-brand" : "text-zinc-700 dark:text-zinc-300")}
        >
          {children}
        </div>
      </div>
    </div>
  );
};
```

Annotated shape:

- `"use client"` at the top when the component needs it — 12 of the 17 files in
  `src/components/ui/` carry the directive; add it whenever a component uses hooks, state, or
  browser-only APIs, and omit it otherwise.
- A local `<Name>Props` interface, not an inline type — typed, optional props use `?` with
  defaults applied in the destructured parameter list (`variant = "warning"`).
- `cn()` from `@/utils` (re-exported from `src/utils/cn.ts`) merges static Tailwind classes with a
  conditional/variant class and an optional `className` prop passed in by the caller — used
  instead of template-literal string concatenation.
- Variant-conditional Tailwind classes inside the JSX (`variant === "warning" ? "text-brand" :
"text-inherit"`, and similarly for the body text) apply per-variant text styling on top of the
  per-variant `container`/`iconColor` picked from `variantStyles` — this ternary-inside-`cn()`
  pattern recurs across the codebase wherever a small state/variant needs to drive styling without
  a separate `cva()` definition.
- Exported as a named `const`, then re-exported from `src/components/ui/index.ts`
  (`export { AlertBox } from "./AlertBox"`) — the barrel is the import surface for callers.

## Styling

Tailwind v4 is wired through `@tailwindcss/postcss` in `postcss.config.mjs` — there is **no**
`tailwind.config.*` file; all configuration (theme tokens, custom variants) lives in
`src/app/globals.css`, referenced from `components.json` (`"tailwind": { "config": "" }`).

- **`cn()`** (`src/utils/cn.ts`) combines `clsx` (conditional class composition) with
  `tailwind-merge` (dedupes conflicting Tailwind utilities, last one wins) — use it any time
  classes are conditional or a `className` prop is merged with internal classes.
- **`class-variance-authority` (cva)** defines variant/size class maps for primitives —
  `src/components/ui/button.tsx` and `src/components/ui/badge.tsx` both build their `variant`/
  `size` props with `cva(...)` and export the generated function alongside the component
  (`export { Button, buttonVariants }`; `export { Badge, badgeVariants }`). `VariantProps<typeof
buttonVariants>` from `class-variance-authority` is used inline in each component's prop type —
  it is not re-exported, so import it fresh from `class-variance-authority` if a consumer needs it.

## Design tokens

All custom properties are declared in `src/app/globals.css`. Dark mode is a **class-based
variant**, not a media query: `@custom-variant dark (&:is(.dark *));` (line 4) switches the token
set based on a `.dark` ancestor class, and every token below is redefined inside a `.dark { }`
block (lines 109–146). The `@theme inline` block (lines 6–61) re-exposes each token as a Tailwind
utility, e.g. `--color-brand: var(--brand)` powers `bg-brand`/`text-brand`; the `--radius-*` scale
(`sm`/`md`/`lg`/`xl`/`2xl`/`3xl`/`4xl`) is derived from the single `--radius` token via `calc()`.

| Token group                                                                                                                                                                       | Role                                                                                                                                                                                                                                                                |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--radius`                                                                                                                                                                        | Base corner radius (`0.625rem`); source for the derived `--radius-*` scale                                                                                                                                                                                          |
| `--brand`, `--brand-foreground`                                                                                                                                                   | Constant project brand teal; a different shade per theme, not user-overridable                                                                                                                                                                                      |
| `--blue`                                                                                                                                                                          | Secondary accent blue                                                                                                                                                                                                                                               |
| `--primary`, `--primary-foreground`                                                                                                                                               | Dynamic brand color — `src/app/layout.tsx` (lines 58–71) runs an inline script before hydration that reads `localStorage.getItem('primaryColor')` and calls `document.documentElement.style.setProperty('--primary', color)`, overriding the CSS default at runtime |
| `--gray-foreground`                                                                                                                                                               | Secondary gray text                                                                                                                                                                                                                                                 |
| `--background`, `--foreground`                                                                                                                                                    | Page background/text; applied globally via `@layer base` (`body { @apply bg-background text-foreground }`)                                                                                                                                                          |
| `--card`, `--card-foreground`                                                                                                                                                     | Card surface                                                                                                                                                                                                                                                        |
| `--popover`, `--popover-foreground`                                                                                                                                               | Popover/dropdown surface                                                                                                                                                                                                                                            |
| `--secondary`, `--secondary-foreground`                                                                                                                                           | Secondary surface/button                                                                                                                                                                                                                                            |
| `--muted`, `--muted-foreground`                                                                                                                                                   | Muted/disabled text and surface                                                                                                                                                                                                                                     |
| `--accent`, `--accent-foreground`                                                                                                                                                 | Hover/accent surface                                                                                                                                                                                                                                                |
| `--destructive`                                                                                                                                                                   | Error/destructive actions                                                                                                                                                                                                                                           |
| `--border`, `--input`, `--ring`                                                                                                                                                   | Border, input border, focus ring; `--border`/`--ring` applied globally via `@layer base` (`* { @apply border-border outline-ring/50 }`)                                                                                                                             |
| `--chart-1` … `--chart-5`                                                                                                                                                         | Five-color chart-series palette                                                                                                                                                                                                                                     |
| `--sidebar`, `--sidebar-foreground`, `--sidebar-primary`, `--sidebar-primary-foreground`, `--sidebar-accent`, `--sidebar-accent-foreground`, `--sidebar-border`, `--sidebar-ring` | Sidebar-specific palette, mirrors the main token set                                                                                                                                                                                                                |

Fonts (`src/app/layout.tsx`, lines 7–33), all loaded via `next/font/google`:

| Family                  | CSS variable                     | Weights loaded                   | Subsets              |
| ----------------------- | -------------------------------- | -------------------------------- | -------------------- |
| Geist                   | `--font-geist-sans`              | variable (no weight restriction) | `latin`              |
| Geist Mono              | `--font-geist-mono`              | variable (no weight restriction) | `latin`              |
| IBM Plex Sans           | `--font-ibm-plex-sans`           | `400`, `600`                     | `latin`, `latin-ext` |
| IBM Plex Sans Condensed | `--font-ibm-plex-sans-condensed` | `600`                            | `latin`, `latin-ext` |
| IBM Plex Mono           | `--font-ibm-plex-mono`           | `400`                            | `latin`, `latin-ext` |

Geist/Geist Mono are wired as the Tailwind `--font-sans`/`--font-mono` defaults
(`globals.css` lines 20–21), so they apply to body text unless overridden. IBM Plex is opt-in via
the `.font-ibm-sans` / `.font-ibm-sans-condensed` / `.font-ibm-mono` utility classes
(`globals.css` lines 154–164). The code comment there reads `/* Navbar: IBM Plex fonts */`, but
usage is broader in practice: 47 files under `src/` reference one of the three classes
(`grep -rlE 'font-ibm-sans|font-ibm-mono' src --include="*.tsx" --include="*.ts" | wc -l`),
spanning headers, hero sections, cards, and modals, not just the navbar.

## Ant Design and shadcn/ui together

Both libraries are in active use at comparable scale: [COMPONENTS.md](COMPONENTS.md) counts 45
files importing from `"antd"` and 57 importing from `@/components/ui`. Neither is being phased
out in the code as it stands today — `forms/formField/FormInput.tsx` and `FormSelect.tsx` wrap
antd's `Input`/`Select` rather than the shadcn equivalents in `src/components/ui/`, while
`src/components/shared/DatePicker.tsx` and `Pagination.tsx` also wrap antd directly.

Practical guidance: **do not mix a shadcn and an antd version of the same control on one screen**
(e.g. shadcn `Select` next to antd `Select`) — pick whichever the surrounding form/screen already
uses.

❓ NEEDS CONFIRMATION: is there an agreed migration direction between the two?

## Accessibility minimums

- `eslint-plugin-jsx-a11y` (v6.10.2, an `eslint-config-next` dependency) ships active through
  `next/core-web-vitals` — confirmed by reading
  `node_modules/eslint-config-next/dist/index.js`, which registers the `jsx-a11y` plugin and sets
  rules including `jsx-a11y/alt-text`, `jsx-a11y/aria-props`, `jsx-a11y/aria-proptypes`,
  `jsx-a11y/aria-unsupported-elements`, `jsx-a11y/role-has-required-aria-props`, and
  `jsx-a11y/role-supports-aria-props` (all at `"warn"`). This is enforced by the linter, not by a
  manual audit — no accessibility audit has been performed on this codebase.
- Images must go through `next/image`; `next.config.ts` only allows four remote hostnames
  (`api-journal.sciencelib.uz`, `journal.sciencelib.uz`, `dev-s3.ilmiy1.uz`, `storage.slib.uz`) —
  a new image host has to be added there before it will load.
- Interactive elements need accessible names (visible text, `aria-label`, or an associated
  `<label>`) — `jsx-a11y` rules above warn on the more mechanical gaps (missing `alt`, malformed
  ARIA) but do not guarantee a good label.

---

_Last updated: 2026-08-03_
_Update this file when: Prettier, ESLint, TypeScript, or Tailwind configuration changes, or a design token is added._
