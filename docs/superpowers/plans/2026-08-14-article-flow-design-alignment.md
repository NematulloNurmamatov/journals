# Maqola oqimi dizaynini `slib-ui` ga moslashtirish — implementatsiya rejasi

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** `journals-ui` dagi maqola topshirish, qayta topshirish, texnik
ekspertiza va taqriz ekranlari `slib-ui` dagi bir xil ekranlar bilan bir xil
ko'rinsin — lekin ranglar journalning o'z brend tokenlaridan olinsin.

**Architecture:** Bu faqat vizual qatlam ishi. Biznes mantiq, API chaqiruvlari,
`react-hook-form` sxemalari va validatsiya **umuman o'zgarmaydi**. `slib-ui`
markup'i namuna sifatida olinadi, har bir rang klassi `journals-ui` ning mavjud
shadcn tokenlariga o'giriladi (spec'dagi mapping jadvali). Bitta yangi umumiy
komponent qo'shiladi — `SectionCard`.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4,
antd 6, `react-hook-form`, `lucide-react`.

**Spec:** `docs/superpowers/specs/2026-08-14-article-flow-design-alignment-design.md`

## Global Constraints

Bularning har biri **har bir task**ga tegishli:

- **Yangi `: any` yoki `as any` qo'shilmaydi.** ESLint buni tutmaydi
  (`@typescript-eslint/no-explicit-any` = `"off"`), shuning uchun qo'lda diqqat
  qilish kerak. Mavjud `as any` larni olib tashlash bu ishning vazifasi emas —
  ularga tegilmaydi.
- **Foydalanuvchiga ko'rinadigan matn hardcode qilinmaydi.** Har bir yangi satr
  `src/locales/uz.json`, `ru.json`, `en.json` — **uchalasiga ham** qo'shiladi.
  Bitta faylda kalit tushib qolsa, o'sha tilda jimgina bo'shliq paydo bo'ladi.
- **Ishlatilmagan o'zgaruvchi/parametr qoldirilmaydi** — `noUnusedLocals` va
  `noUnusedParameters` (`tsconfig.json`) plus
  `"@typescript-eslint/no-unused-vars": "error"` build'ni yiqitadi.
- **Rang mapping'i spec'dagi jadval bo'yicha.** Asosiylari: `text-blue` /
  `bg-blue` → `text-primary` / `bg-primary`; `bg-blue-light` (to'ldirilgan
  tugma) → `bg-primary` + `text-primary-foreground`; `text-primary-blue` →
  `text-muted-foreground`; `text-gray-light-6` → `text-foreground`;
  `text-red` / `text-red-light` → `text-destructive`;
  `border-gray-light-5` → `border-border`. Status ranglari (yashil/sariq)
  literal qoladi.
- **`slib-ui` ga yozilmaydi.** U faqat manba. Yo'li:
  `/Users/mymac/Desktop/library/slib-ui`.
- **Test yo'q.** Loyihada test tooling o'rnatilmagan. Har bir task'ning
  tekshiruvi: `npm run lint`, `npm run build`, keyin brauzerda vizual
  solishtirish.
- **Pre-commit hook faol** — har commit `npm run format` va to'liq
  `npm run build` ni ishga tushiradi. Commit sekin bo'ladi va har qanday type
  xatosida yiqiladi. Bu kutilgan holat.
- **Commit uslubi:** Conventional Commits, masalan
  `refactor(article): group the submission form into section cards`.

---

## Fayl xaritasi

| Fayl                                                                                          | Nima bo'ladi                              | Task    |
| --------------------------------------------------------------------------------------------- | ----------------------------------------- | ------- |
| `src/components/shared/SectionCard.tsx`                                                       | **yangi** — bo'lim kartasi                | 1       |
| `src/components/shared/index.ts`                                                              | eksport qo'shiladi                        | 1       |
| `src/components/(profile)/article-create/ArticleSubmissionForm.tsx`                           | kartalarga bo'linadi, sarlavha + "Orqaga" | 2       |
| `src/components/(profile)/article-create/ArticleEdit.tsx`                                     | `applicationId` prop uzatadi              | 2       |
| `src/locales/{uz,ru,en}.json`                                                                 | yangi kalitlar                            | 2, 3, 4 |
| `src/components/alert-component/TechnicalReviewAlert.tsx`                                     | antd `Alert` ga                           | 3       |
| `src/components/(profile)/.../stages/TechnicalExpertStage.tsx`                                | hardcode matnlar → kalit                  | 3       |
| `src/components/alert-component/ReviewAlert.tsx`                                              | antd `Alert` ga                           | 4       |
| `src/components/(profile)/.../stages/ReviewStage.tsx`                                         | ortiqcha bloklar olib tashlanadi          | 4       |
| `src/components/review-stage/Review{Pending,Success,Rejected}.tsx`                            | **o'chiriladi**                           | 4       |
| `src/components/review-stage/index.ts`                                                        | eksportlar olib tashlanadi                | 4       |
| `src/components/(profile)/.../ApplicationInfoCard.tsx`                                        | stillanadi                                | 5       |
| `src/components/review-stage/{ReviewersTable,ReviewResponse,ReviewerDrawer,TimerDisplay}.tsx` | stillanadi                                | 6       |
| `src/components/modals/ArticleSubmissionModal.tsx`                                            | tugmalar rangi                            | 7       |

**Tegilmaydi** (tekshirilgan, allaqachon mos): `technical-stage/Waiting.tsx`,
`Accepted.tsx`, `Rejected.tsx`, `review-stage/PeerReviewStatus.tsx`,
`review-stage/StatusAlert.tsx`, `modals/ResubmitPeerReviewModal.tsx`,
`components/ui/AlertBox.tsx` va uning doiradan tashqaridagi 6 ta ishlatuvchisi.

---

### Task 1: `SectionCard` komponenti

Uzun formani mazmuniy bo'laklarga ajratadigan oq karta. Boshqa hech narsa
o'zgarmaydi — bu task'dan keyin ilova ko'rinishi bir xil qoladi, faqat yangi
komponent mavjud bo'ladi.

**Files:**

- Create: `src/components/shared/SectionCard.tsx`
- Modify: `src/components/shared/index.ts`

**Interfaces:**

- Consumes: `cn` from `@/utils`
- Produces: `SectionCard` (default va nomli eksport), `SectionCardProps` tipi —
  Task 2 uni ishlatadi.

- [ ] **Step 1: `SectionCard.tsx` faylini yaratish**

```tsx
"use client";

import React from "react";
import { cn } from "@/utils";

export interface SectionCardProps {
  /** Lucide (yoki boshqa) ikonka — brend fonli nishon ichida chiziladi. */
  icon?: React.ElementType;
  /** Karta sarlavhasi. */
  title: React.ReactNode;
  /** Sarlavha ostidagi ixtiyoriy izoh. */
  subtitle?: React.ReactNode;
  /** Sarlavha qatorining o'ng tomonidagi ixtiyoriy element. */
  action?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  headerClassName?: string;
}

/**
 * Oq "bo'lim kartasi": ikonka + sarlavha + izoh, ostida mazmun.
 * Uzun formalarni mazmuniy bo'laklarga ajratish uchun.
 */
export const SectionCard: React.FC<SectionCardProps> = ({
  icon: Icon,
  title,
  subtitle,
  action,
  children,
  className,
  headerClassName,
}) => {
  return (
    <div className={cn("border-border bg-card rounded-2xl border p-5 shadow-sm md:p-6", className)}>
      <div
        className={cn(
          "mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
          headerClassName,
        )}
      >
        <div className="flex items-center gap-2.5">
          {Icon && (
            <div className="bg-primary/10 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl">
              <Icon className="text-primary h-5 w-5" />
            </div>
          )}
          <div>
            <h2 className="text-foreground text-base font-bold">{title}</h2>
            {subtitle && <p className="text-muted-foreground text-xs">{subtitle}</p>}
          </div>
        </div>
        {action}
      </div>

      {children}
    </div>
  );
};

export default SectionCard;
```

- [ ] **Step 2: Barrel'dan eksport qilish**

`src/components/shared/index.ts` ga qo'shing (mavjud eksportlar uslubiga
moslab — faylni ochib, qo'shni satrlar qanday yozilganini ko'ring):

```ts
export { SectionCard } from "./SectionCard";
export type { SectionCardProps } from "./SectionCard";
```

- [ ] **Step 3: Lint va build**

```bash
npm run lint && npm run build
```

Kutilgan natija: ikkalasi ham xatosiz o'tadi. `SectionCard` hali hech qayerda
ishlatilmagani uchun ilova ko'rinishi o'zgarmaydi.

- [ ] **Step 4: Commit**

```bash
git add src/components/shared/SectionCard.tsx src/components/shared/index.ts
git commit -m "feat(shared): add SectionCard for grouping long forms"
```

---

### Task 2: Submit va resubmit formasi kartalarga bo'linadi

Bu — eng katta va eng ko'zga tashlanadigan o'zgarish. Tekis forma oltita
`SectionCard` ga bo'linadi, sarlavha qatori `slib-ui` ko'rinishiga keltiriladi
va edit rejimida "Orqaga" tugmasi qo'shiladi.

**Muhim:** `journals-ui` da create va edit allaqachon bitta
`ArticleSubmissionForm` dan foydalanadi (`ArticleCreate.tsx` va
`ArticleEdit.tsx` uni chaqiradi). `slib-ui` dagi "one page shell" refaktori bu
yerda bajarilgan — uni takrorlash **shart emas**. Faqat shu bitta forma faylining
ichki tuzilishi o'zgaradi.

**Files:**

- Modify: `src/components/(profile)/article-create/ArticleSubmissionForm.tsx`
- Modify: `src/components/(profile)/article-create/ArticleEdit.tsx`
- Modify: `src/locales/uz.json`, `src/locales/ru.json`, `src/locales/en.json`

**Interfaces:**

- Consumes: `SectionCard` (Task 1)
- Produces: `ArticleSubmissionFormProps` ga bitta yangi ixtiyoriy prop
  qo'shiladi: `onBack?: () => void`. Keyingi tasklar unga tayanmaydi.

**Diqqat:** `applicationId` propini qo'shmang. "Orqaga" tugmasi uchun faqat
`onBack` kerak, chaqiruvchi manzilni o'zi biladi. Ishlatilmagan prop
`@typescript-eslint/no-unused-vars` (`"error"`) tufayli build'ni yiqitadi.

- [ ] **Step 1: Konteyner kengligini qo'shish**

`slib-ui` formani `max-w-container-lg` (1440px) ichiga oladi; `journals-ui` da
bunday utility yo'q.

**`globals.css` ga `--container-lg` QO'SHMANG.** Tailwind 4 da `--container-*`
maxsus namespace: `--container-lg` yangi `max-w-container-lg` klassini emas,
mavjud **`max-w-lg`** ni qayta belgilaydi. Uni `src/components/ui/dialog.tsx`
`sm:max-w-lg` orqali ishlatadi, ya'ni ilovadagi hamma dialog 1440px ga
cho'zilib ketadi. (Tekshirilgan: build'dan keyin CSS'da
`max-w-lg{max-width:1440px}` chiqdi.)

O'rniga formaning konteyner `div` iga bevosita qiymat yozing:

```tsx
<div className="mx-auto max-w-[1440px]">
```

Bu task'da `globals.css` ga umuman tegilmaydi.

- [ ] **Step 2: Tarjima kalitlarini qo'shish**

`articleCreate` obyektiga, **uchala faylga ham**. `editArticle`, `saveChanges`,
`submitArticle`, `submitting` allaqachon bor — ularni qayta qo'shmang.

`src/locales/uz.json`:

```json
"sectionMain": "Asosiy ma'lumotlar",
"sectionKeywords": "Kalit so'zlar",
"sectionKeywordsHint": "Har bir tilda kamida bitta kalit so'z kiriting",
"sectionAuthors": "Mualliflar",
"sectionReferences": "Foydalanilgan adabiyotlar",
"sectionAnnotation": "Annotatsiya",
"sectionFiles": "Fayllar"
```

`src/locales/ru.json`:

```json
"sectionMain": "Основные сведения",
"sectionKeywords": "Ключевые слова",
"sectionKeywordsHint": "Введите хотя бы одно ключевое слово на каждом языке",
"sectionAuthors": "Авторы",
"sectionReferences": "Список литературы",
"sectionAnnotation": "Аннотация",
"sectionFiles": "Файлы"
```

`src/locales/en.json`:

```json
"sectionMain": "Main details",
"sectionKeywords": "Keywords",
"sectionKeywordsHint": "Enter at least one keyword in each language",
"sectionAuthors": "Authors",
"sectionReferences": "References",
"sectionAnnotation": "Annotation",
"sectionFiles": "Files"
```

Yana `common` obyektiga "Orqaga" kaliti kerak. `auth.back` mavjud, lekin u auth
doirasiga tegishli — umumiy kalit qo'shing:

- `uz.json` → `"back": "Orqaga"`
- `ru.json` → `"back": "Назад"`
- `en.json` → `"back": "Back"`

- [ ] **Step 3: Import'larni yangilash**

`ArticleSubmissionForm.tsx` ning yuqorisiga qo'shing:

```tsx
import { AlignLeft, ArrowLeft, BookOpen, FileText, Paperclip, Tags, Users } from "lucide-react";
import { FileUpload, SectionCard } from "@/components/shared";
```

`FileUpload` allaqachon `@/components/shared` dan import qilingan — uni
takrorlamang, mavjud satrga `SectionCard` ni qo'shing.

- [ ] **Step 4: `FieldLabel` yordamchisini qo'shish**

`ArticleSubmissionForm` funksiyasidan **oldin**, fayl ichida:

```tsx
/** `FormInput` o'z yorlig'ini chizadi; qolgan maydonlar uchun umumiy yorliq. */
const FieldLabel: React.FC<{
  children: React.ReactNode;
  required?: boolean;
}> = ({ children, required }) => (
  <FormLabel className="text-foreground mb-2 block text-lg font-medium">
    {children} {required && <span className="text-destructive">*</span>}
  </FormLabel>
);
```

- [ ] **Step 5: Props interfeysiga bitta maydon qo'shish**

`ArticleSubmissionFormProps` ichiga:

```tsx
  onBack?: () => void;
```

va funksiya parametrlari destructuring'iga `onBack` ni qo'shing.

- [ ] **Step 6: `return` blokini almashtirish**

Hozirgi `return ( ... )` (fayl oxirigacha) o'rniga quyidagini qo'ying. Maydon
mantiqi — `FormField`, `name`, `render` — o'zgarmagan; faqat o'ram o'zgargan.

```tsx
return (
  <div className="px-4 py-6 sm:px-6">
    <div className="mx-auto max-w-[1440px]">
      <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-foreground text-2xl font-semibold">{title}</h2>
        {mode === "edit" && onBack && (
          <button
            type="button"
            onClick={onBack}
            className="text-muted-foreground hover:text-foreground self-start text-sm font-medium transition-colors sm:self-auto"
          >
            <ArrowLeft className="mr-2 inline h-4 w-4" />
            {t("common.back")}
          </button>
        )}
      </div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit, onInvalid)} className="mt-6 w-full" noValidate>
          {/* Maydonlar maqola qanday tasvirlanishiga qarab bo'limlarga
                ajratilgan: nima, qanday indekslanadi, kim yozgan, nimaga
                tayangan, nima deydi va fayllar. */}
          <div className="w-full space-y-5">
            <SectionCard icon={FileText} title={t("articleCreate.sectionMain")}>
              <div className="space-y-6">
                <div className="grid w-full grid-cols-1 items-start gap-6 lg:grid-cols-3">
                  {/* ⬇︎ Mavjud uchta `name.uz` / `name.ru` / `name.en`
                        FormField blokini shu yerga o'zgartirmasdan ko'chiring. */}
                </div>
                <div className="grid w-full grid-cols-1 items-start gap-6 sm:grid-cols-2">
                  {/* ⬇︎ Mavjud `language_id` va `study_fields_ids`
                        FormField bloklarini shu yerga ko'chiring. */}
                </div>
              </div>
            </SectionCard>

            <SectionCard
              icon={Tags}
              title={t("articleCreate.sectionKeywords")}
              subtitle={t("articleCreate.sectionKeywordsHint")}
            >
              {/* Teglar ustma-ust: ro'yxat uzun bo'ladi va tor ustunda
                    ko'rinmay qolardi. */}
              <div className="w-full space-y-4">
                {/* ⬇︎ Mavjud `tags.*` map blokini shu yerga ko'chiring. */}
              </div>
            </SectionCard>

            <SectionCard icon={Users} title={t("articleCreate.sectionAuthors")}>
              <div className="space-y-6">
                <div className="w-full">
                  <FormItem>
                    <FieldLabel required>{t("articleCreate.yourWorkplace")}</FieldLabel>
                    <AuthorWorkplaceSection />
                  </FormItem>
                </div>
                {/* ⬇︎ Mavjud `co_authors_ids` FormField blokini shu yerga
                      ko'chiring; ichidagi `FormLabel` ni `FieldLabel` ga
                      almashtiring. */}
              </div>
            </SectionCard>

            <SectionCard icon={BookOpen} title={t("articleCreate.sectionReferences")}>
              {/* ⬇︎ Mavjud `references` FormField blokini shu yerga ko'chiring. */}
            </SectionCard>

            <SectionCard icon={AlignLeft} title={t("articleCreate.sectionAnnotation")}>
              <div className="space-y-4">
                {/* ⬇︎ Mavjud uchta `annotation.*` FormField blokini shu yerga
                      ko'chiring. */}
              </div>
            </SectionCard>

            <SectionCard icon={Paperclip} title={t("articleCreate.sectionFiles")}>
              <div className="grid w-full items-start gap-6 lg:grid-cols-2">
                {/* ⬇︎ Mavjud `file` va `expert_conclusion_file` FormField
                      bloklarini shu yerga ko'chiring; ichidagi `FormLabel`
                      larni `FieldLabel` ga almashtiring (`file` uchun
                      `required`). */}
              </div>
            </SectionCard>
          </div>
          <div className="pt-6">
            <div className="flex justify-start gap-4">
              <GradientButton
                type="submit"
                isLoading={isSubmitting}
                disabled={isSubmitting || !isValidJournalId}
                className="bg-primary h-auto rounded-md px-8 py-3 font-medium transition-all duration-200 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSubmitting ? t("articleCreate.submitting") : submitLabel}
              </GradientButton>
            </div>
          </div>
        </form>
      </Form>
    </div>
  </div>
);
```

**Diqqat:** yuqoridagi `{/* ⬇︎ ... */}` izohlar — ko'chirish ko'rsatmasi, kod
emas. Har birining o'rniga hozirgi fayldagi tegishli blokni **bir belgi ham
o'zgartirmasdan** qo'ying, so'ng izohni o'chiring. Ishni tugatgach faylda
birorta `⬇︎` qolmasligi kerak.

Hozirgi `ArticleSubmissionForm.tsx` dagi aniq satr oraliqlari (o'zgartirishdan
oldingi holat bo'yicha — ishni yuqoridan pastga qilsangiz raqamlar suriladi,
shuning uchun blokni mazmuni bo'yicha toping):

| Karta                  | Ko'chiriladigan blok                                | Satrlar |
| ---------------------- | --------------------------------------------------- | ------- |
| Asosiy — nomlar        | uchta `name.uz` / `name.ru` / `name.en` `FormField` | 95–135  |
| Asosiy — til/yo'nalish | `language_id` va `study_fields_ids` `FormField`     | 140–199 |
| Kalit so'zlar          | `tags.*` map bloki                                  | 205–226 |
| Mualliflar             | `co_authors_ids` `FormField`                        | 237–265 |
| Adabiyotlar            | `references` `FormField`                            | 268–281 |
| Annotatsiya            | uchta `annotation.*` `FormField`                    | 284–328 |
| Fayllar                | `file` va `expert_conclusion_file` `FormField`      | 331–400 |

228–235-satrlardagi ish joyi bloki ko'chirilmaydi — yuqoridagi yangi kodda
`FieldLabel` bilan qayta yozilgan.

Ko'chirishdan keyin `FormLabel` bevosita ishlatilgan uchta joyni `FieldLabel` ga
almashtiring: `co_authors_ids`, `file` (`required` bilan) va
`expert_conclusion_file`. `FormLabel` import'i **qoladi** — `FieldLabel` uni
o'z ichida ishlatadi.

- [ ] **Step 7: `ArticleEdit.tsx` da "Orqaga" ni ulash**

`ArticleSubmissionForm` chaqiruviga qo'shing (`title` propidan keyin):

```tsx
        onBack={() => router.push(`/my-applications/${applicationId}`)}
```

`router` va `applicationId` shu faylda allaqachon mavjud (`router.push` 300-satr
atrofida ishlatilgan).

- [ ] **Step 8: Lint va build**

```bash
npm run lint && npm run build
```

Kutilgan: xatosiz.

- [ ] **Step 9: Vizual tekshiruv**

```bash
npm run dev
```

`/article-create` va mavjud arizaning `/my-applications/<id>/edit` sahifasini
oching. Tekshiring:

1. Oltita karta ko'rinadi, tartibi: Asosiy ma'lumotlar → Kalit so'zlar →
   Mualliflar → Foydalanilgan adabiyotlar → Annotatsiya → Fayllar.
2. Har bir kartada brend rangli ikonka nishoni bor.
3. "Kalit so'zlar" kartasi ostida izoh matni ko'rinadi.
4. Edit sahifasida yuqori o'ngda "Orqaga" tugmasi bor va ariza sahifasiga
   qaytaradi.
5. Uchala tilni almashtirib, ochiq qolgan tarjima kaliti yo'qligini tekshiring.
6. Brauzerni `sm` dan tor qilib, kartalar va sarlavha qatori to'g'ri
   yig'ilishini tekshiring.
7. Formani to'ldirib yuborib ko'ring — yuborish ishlashi kerak, chunki maydon
   mantiqi tegilmagan.

- [ ] **Step 10: Commit**

```bash
git add "src/components/(profile)/article-create/ArticleSubmissionForm.tsx" \
  "src/components/(profile)/article-create/ArticleEdit.tsx" \
  src/locales/uz.json src/locales/ru.json src/locales/en.json
git commit -m "refactor(article): group the submission form into section cards"
```

---

### Task 3: `TechnicalReviewAlert` antd `Alert` ga o'tkaziladi

`slib-ui` alert'lar uchun antd `<Alert>` ishlatadi (to'liq chegara, antd
ikonkasi); `journals-ui` esa `AlertBox` (chapdan 4px aksent chizig'i). Faqat shu
fayl o'zgaradi — `AlertBox` ning o'zi va qolgan 6 ta ishlatuvchisi tegilmaydi.

**Files:**

- Modify: `src/components/alert-component/TechnicalReviewAlert.tsx`
- Modify: `src/components/(profile)/profile/my-applications/components/stages/TechnicalExpertStage.tsx`
- Modify: `src/locales/uz.json`, `src/locales/ru.json`, `src/locales/en.json`

**Interfaces:**

- Consumes: `Alert` from `antd`, `StageStatus` from
  `@/types/article-type/userApplicationType`
- Produces: `TechnicalReviewAlert` — proplari o'zgarmaydi
  (`status`, `reason`, `onEditApplication`, `onComplaint`), shuning uchun
  chaqiruvchi kod o'zgarmaydi.

- [ ] **Step 1: Faylni to'liq almashtirish**

`src/components/alert-component/TechnicalReviewAlert.tsx`:

```tsx
"use client";

import React from "react";
import { Alert } from "antd";
import { Edit } from "lucide-react";
import { StageStatus } from "@/types/article-type/userApplicationType";
import { useTranslation } from "@/contexts/TranslationContext";

const linkClass =
  "text-primary font-medium underline underline-offset-2 transition-colors hover:opacity-80";

const editButtonClass =
  "bg-primary text-primary-foreground hover:bg-primary/90 flex items-center gap-2 rounded-[4px] px-4 py-2 transition-colors";

interface TechnicalReviewAlertProps {
  status: StageStatus;
  reason?: string | null;
  onEditApplication?: () => void;
  onComplaint?: () => void;
}

const TechnicalReviewAlert: React.FC<TechnicalReviewAlertProps> = ({
  status,
  reason,
  onEditApplication,
  onComplaint,
}) => {
  const { t } = useTranslation();

  const complaintControl = onComplaint ? (
    <button type="button" onClick={onComplaint} className={linkClass}>
      &quot;{t("alerts.technicalReview.complaint")}&quot;
    </button>
  ) : (
    <strong className="text-primary font-semibold">
      &quot;{t("alerts.technicalReview.complaint")}&quot;
    </strong>
  );

  const renderAlertContent = () => {
    switch (status) {
      case StageStatus.Pending:
        return {
          type: "warning" as const,
          message: t("alerts.technicalReview.pending.title"),
          description: (
            <div className="mb-3">
              {t("alerts.technicalReview.pending.descBefore")}
              <strong>{t("alerts.technicalReview.pending.descHighlight")}</strong>
              {t("alerts.technicalReview.pending.descMiddle")}
              {complaintControl}
              {t("alerts.technicalReview.pending.descMiddle2")}
            </div>
          ),
        };

      case StageStatus.Rejected:
        return {
          type: "error" as const,
          message: (
            <div className="text-destructive">{t("alerts.technicalReview.rejected.title")}</div>
          ),
          description: (
            <div>
              <div className="mb-3">
                {t("alerts.technicalReview.rejected.descBefore")}
                <strong>{t("alerts.technicalReview.rejected.descHighlight")}</strong>
                {t("alerts.technicalReview.rejected.descAfter")}
                {reason ? (
                  <>
                    <br />
                    <span>{t("alerts.technicalReview.rejected.reason")}: </span>
                    <strong className="text-destructive">{reason}</strong>
                  </>
                ) : null}
              </div>
              {onEditApplication ? (
                <div className="mt-3 flex gap-2">
                  <button type="button" onClick={onEditApplication} className={editButtonClass}>
                    <Edit className="h-4 w-4" />
                    {t("alerts.technicalReview.rejected.edit")}
                  </button>
                </div>
              ) : null}
            </div>
          ),
        };

      case StageStatus.Completed:
        return {
          type: "success" as const,
          message: t("alerts.technicalReview.completed.title"),
          description: <div>{t("alerts.technicalReview.completed.desc")}</div>,
        };

      default:
        return null;
    }
  };

  const alertContent = renderAlertContent();

  if (!alertContent) {
    return null;
  }

  return (
    <Alert
      message={alertContent.message}
      type={alertContent.type}
      description={alertContent.description}
      showIcon
      closable={false}
    />
  );
};

export default TechnicalReviewAlert;
```

Barcha `alerts.technicalReview.*` kalitlari allaqachon mavjud — yangisi kerak
emas.

- [ ] **Step 2: `TechnicalExpertStage.tsx` dagi hardcode matnlarni almashtirish**

57–60-satrlardagi to'rtta o'zbekcha satr CLAUDE.md ning "Do not hardcode
user-facing strings" qoidasini buzadi. Almashtiring:

```tsx
        receivedDateLabel={t("myApplications.sentDate")}
        approvedDateLabel={t("myApplications.acceptedDate")}
        guideLabel={t("myApplications.guide")}
        guideLinkText={t("myApplications.guide")}
```

Fayl boshiga import qo'shing va komponent ichida `t` ni oling:

```tsx
import { useTranslation } from "@/contexts/TranslationContext";
```

```tsx
const { t } = useTranslation();
```

- [ ] **Step 3: Kalitlarni uchala locale'ga qo'shish**

`myApplications` obyektiga:

- `uz.json`: `"sentDate": "Yuborilgan sana"`, `"acceptedDate": "Qabul qilingan sana"`, `"guide": "Qo'llanma"`
- `ru.json`: `"sentDate": "Дата отправки"`, `"acceptedDate": "Дата принятия"`, `"guide": "Руководство"`
- `en.json`: `"sentDate": "Sent date"`, `"acceptedDate": "Accepted date"`, `"guide": "Guide"`

- [ ] **Step 4: Lint va build**

```bash
npm run lint && npm run build
```

- [ ] **Step 5: Vizual tekshiruv**

Texnik ekspertiza bosqichidagi arizani oching. Uchala holatni ham ko'ring
(kutilmoqda / rad etilgan / qabul qilingan) — agar test ma'lumoti bo'lmasa,
kamida bittasini. Alert endi to'liq chegarali antd ko'rinishida bo'lishi kerak,
chapdan aksent chizig'i emas. Rad etilgan holatda tahrirlash tugmasi brend
rangida bo'ladi.

- [ ] **Step 6: Commit**

```bash
git add src/components/alert-component/TechnicalReviewAlert.tsx \
  "src/components/(profile)/profile/my-applications/components/stages/TechnicalExpertStage.tsx" \
  src/locales/uz.json src/locales/ru.json src/locales/en.json
git commit -m "style(technical-stage): match slib-ui alert presentation"
```

---

### Task 4: `ReviewAlert` antd `Alert` ga + taqriz bosqichi tozalanadi

Ikkita ish: alert'ni Task 3 dagidek o'tkazish, va `ReviewStage` dan
`slib-ui` da mavjud bo'lmagan uchta blokni olib tashlash.

**Files:**

- Modify: `src/components/alert-component/ReviewAlert.tsx`
- Modify: `src/components/(profile)/profile/my-applications/components/stages/ReviewStage.tsx`
- Delete: `src/components/review-stage/ReviewPending.tsx`,
  `ReviewSuccess.tsx`, `ReviewRejected.tsx`
- Modify: `src/components/review-stage/index.ts`

**Interfaces:**

- Consumes: `Alert` from `antd`, `myApplications.*` kalitlari (Task 3 da
  qo'shilgan)
- Produces: `ReviewAlert` — proplari o'zgarmaydi (`status`, `onEditApplication`)

- [ ] **Step 1: `ReviewAlert.tsx` ni to'liq almashtirish**

```tsx
"use client";

import React from "react";
import { Alert } from "antd";
import { Edit } from "lucide-react";
import { StageStatus } from "@/types/article-type/userApplicationType";
import { useTranslation } from "@/contexts/TranslationContext";

const editButtonClass =
  "bg-primary text-primary-foreground hover:bg-primary/90 flex items-center gap-2 rounded-[4px] px-4 py-2 transition-colors";

interface ReviewAlertProps {
  status: StageStatus;
  onEditApplication?: () => void;
}

const ReviewAlert: React.FC<ReviewAlertProps> = ({ status, onEditApplication }) => {
  const { t } = useTranslation();

  const renderAlertContent = () => {
    switch (status) {
      case StageStatus.Pending:
        return {
          type: "warning" as const,
          message: t("alerts.review.pending.title"),
          description: (
            <div className="mb-3">
              {t("alerts.review.pending.descBefore")}
              <strong>{t("alerts.review.pending.descHighlight")}</strong>
              {t("alerts.review.pending.descAfter")}
            </div>
          ),
        };

      case StageStatus.Rejected:
        return {
          type: "error" as const,
          message: <div className="text-destructive">{t("alerts.review.rejected.title")}</div>,
          description: (
            <div>
              <div className="mb-3">
                {t("alerts.review.rejected.descBefore")}
                <strong>{t("alerts.review.rejected.descHighlight")}</strong>
                {t("alerts.review.rejected.descAfter")}
              </div>
              {onEditApplication ? (
                <div className="mt-3 flex gap-2">
                  <button type="button" onClick={onEditApplication} className={editButtonClass}>
                    <Edit className="h-4 w-4" />
                    {t("alerts.review.rejected.edit")}
                  </button>
                </div>
              ) : null}
            </div>
          ),
        };

      case StageStatus.Completed:
        return {
          type: "success" as const,
          message: t("alerts.review.completed.title"),
          description: <div>{t("alerts.review.completed.desc")}</div>,
        };

      default:
        return null;
    }
  };

  const alertContent = renderAlertContent();

  if (!alertContent) {
    return null;
  }

  return (
    <Alert
      message={alertContent.message}
      type={alertContent.type}
      description={alertContent.description}
      showIcon
      closable={false}
    />
  );
};

export default ReviewAlert;
```

- [ ] **Step 2: `ReviewStage.tsx` ni almashtirish**

Uchta ortiqcha blok olib tashlanadi va `ReviewersTable` `slib-ui` dagidek
`ReviewAlert` bilan bitta konteynerga kiritiladi. Hardcode matnlar ham
kalitlarga o'tadi.

```tsx
"use client";

import { useState } from "react";
import ApplicationInfoCard from "../ApplicationInfoCard";
import { ReviewersTable } from "@/components/review-stage";
import { ApplicationDetailType, StageStatus } from "@/types/article-type/userApplicationType";
import { fullDateTimeFormat } from "@/utils";
import { ReviewAlert } from "@/components/alert-component";
import { ResubmitPeerReviewModal } from "@/components/modals";
import { useTranslation } from "@/contexts/TranslationContext";

interface ReviewStageProps {
  applicationDetail: ApplicationDetailType;
}

export function ReviewStage({ applicationDetail }: ReviewStageProps) {
  const { t } = useTranslation();
  const [isResubmitModalOpen, setIsResubmitModalOpen] = useState(false);
  const applicationNumber = applicationDetail?.number;

  const handleEditApplication = () => {
    setIsResubmitModalOpen(true);
  };

  const handleResubmitSuccess = () => {
    setIsResubmitModalOpen(false);
  };

  const handleGuideClick = () => {};

  const reviewStage = applicationDetail?.review_stages?.find(
    (stage) => stage?.stage === 20 && stage?.is_old === false,
  );

  return (
    <div className="my-4 space-y-6">
      <ApplicationInfoCard
        applicationId={applicationNumber}
        receivedDate={
          reviewStage?.created_at ? fullDateTimeFormat(reviewStage?.created_at) : undefined
        }
        approvedDate={
          reviewStage?.reviewed_at ? fullDateTimeFormat(reviewStage?.reviewed_at) : undefined
        }
        receivedDateLabel={t("myApplications.sentDate")}
        approvedDateLabel={t("myApplications.acceptedDate")}
        guideLabel={t("myApplications.guide")}
        guideLinkText={t("myApplications.guide")}
        onGuideClick={handleGuideClick}
      />

      <div className="space-y-4">
        <ReviewAlert
          status={reviewStage?.status as StageStatus}
          onEditApplication={handleEditApplication}
        />
        <ReviewersTable applicationId={applicationDetail.id} />
      </div>

      <ResubmitPeerReviewModal
        open={isResubmitModalOpen}
        onClose={() => setIsResubmitModalOpen(false)}
        applicationDetail={applicationDetail}
        onSuccess={handleResubmitSuccess}
      />
    </div>
  );
}

export default ReviewStage;
```

- [ ] **Step 3: Uchta faylni o'chirish**

```bash
git rm src/components/review-stage/ReviewPending.tsx \
       src/components/review-stage/ReviewSuccess.tsx \
       src/components/review-stage/ReviewRejected.tsx
```

- [ ] **Step 4: Barrel'ni tozalash**

`src/components/review-stage/index.ts` dan `ReviewPending`, `ReviewSuccess`,
`ReviewRejected` eksportlarini olib tashlang.

- [ ] **Step 5: Boshqa ishlatuvchi qolmaganini tekshirish**

```bash
grep -rn "ReviewPending\|ReviewSuccess\|ReviewRejected" src
```

Kutilgan: natija bo'sh. Agar biror joy chiqsa, o'sha faylni ham tuzating —
aks holda build yiqiladi.

- [ ] **Step 6: Lint va build**

```bash
npm run lint && npm run build
```

- [ ] **Step 7: Vizual tekshiruv**

Taqriz bosqichidagi arizani oching. Tekshiring: alert antd ko'rinishida;
taqrizchilar jadvali alert bilan bitta blokda, oralig'i `space-y-4`; ortiqcha
holat rasmlari (kutilmoqda/muvaffaqiyat/rad) endi yo'q.

- [ ] **Step 8: Commit**

```bash
git add -A src/components/review-stage src/components/alert-component/ReviewAlert.tsx \
  "src/components/(profile)/profile/my-applications/components/stages/ReviewStage.tsx"
git commit -m "style(review-stage): match slib-ui review stage layout"
```

---

### Task 5: `ApplicationInfoCard`

Ariza raqami va sanalar ko'rsatiladigan karta — texnik ekspertiza va taqriz
bosqichlarida ham ishlatiladi.

**Files:**

- Modify: `src/components/(profile)/profile/my-applications/components/ApplicationInfoCard.tsx`

**Interfaces:**

- Consumes: yo'q (proplar o'zgarmaydi)
- Produces: `ApplicationInfoCard` — proplari o'zgarmaydi

- [ ] **Step 1: Ikkala versiyani yonma-yon ochish**

```bash
sed -n '1,130p' /Users/mymac/Desktop/library/slib-ui/src/features/article/components/application/ApplicationInfoCard.tsx
```

- [ ] **Step 2: Klasslarni tekislash**

`slib-ui` da bor, `journals-ui` da yo'q: `text-sm`, `mb-2`, `font-medium`,
`cursor-pointer`, va matn ranglari. Mapping bo'yicha qo'ying:

| `slib-ui`                                          | `journals-ui` da yoziladi |
| -------------------------------------------------- | ------------------------- |
| `text-gray-600`                                    | `text-muted-foreground`   |
| `text-gray-light-10`                               | `text-muted-foreground`   |
| `text-dark-gray-2`                                 | `text-foreground`         |
| `text-sm`, `mb-2`, `font-medium`, `cursor-pointer` | o'zgarishsiz ko'chiriladi |

`journals-ui` dagi `transition-colors` va `underline-offset-4` qoladi —
ular havola holatini yaxshilaydi va `slib-ui` bilan ziddiyatga kirmaydi.

- [ ] **Step 3: Lint va build**

```bash
npm run lint && npm run build
```

- [ ] **Step 4: Vizual tekshiruv**

Ikkala bosqichni ham (texnik va taqriz) ochib, karta `slib-ui` dagidek
ko'rinishini tekshiring.

- [ ] **Step 5: Commit**

```bash
git add "src/components/(profile)/profile/my-applications/components/ApplicationInfoCard.tsx"
git commit -m "style(my-applications): align application info card with slib-ui"
```

---

### Task 6: Taqriz bosqichining qolgan komponentlari

To'rtta fayl, hammasi kichik. Eng kattasi `ReviewResponse`.

**Files:**

- Modify: `src/components/review-stage/ReviewResponse.tsx`
- Modify: `src/components/review-stage/ReviewersTable.tsx`
- Modify: `src/components/review-stage/ReviewerDrawer.tsx`
- Modify: `src/components/review-stage/TimerDisplay.tsx`

**Interfaces:**

- Consumes: yo'q
- Produces: to'rtala komponentning proplari o'zgarmaydi

- [ ] **Step 1: `ReviewResponse.tsx`**

`journals-ui` da fayl havolasi boyroq bezatilgan
(`border border-gray-200 px-3 py-2 rounded truncate hover:underline sm:w-96`);
`slib-ui` da soddaroq va kengligi `md:w-96`. `slib-ui` ga tekislang:
`sm:w-96` → `md:w-96`, ortiqcha `border`, `px-3 py-2`, `rounded` ni olib
tashlang.

Shu faylda **o'lik klass** bor: `text-primary-blue` — `journals-ui` bu nomni
token qilib aniqlamagan, ya'ni hozir hech qanday rang bermayapti. Uni
`text-muted-foreground` ga almashtiring.

- [ ] **Step 2: `ReviewersTable.tsx`**

`journals-ui` da havola stillari yetishmaydi. Havola elementiga qo'shing:

```
font-medium transition-colors hover:underline
```

`slib-ui` dagi `text-primary-blue` → `text-muted-foreground`,
`hover:text-blue-800` → `hover:text-primary`.

- [ ] **Step 3: `ReviewerDrawer.tsx`**

Bitta klass: `lg:space-y-10` → `lg:space-y-10.5`.

- [ ] **Step 4: `TimerDisplay.tsx`**

Bitta klass: `lg:h-6` → `lg:h-5.5`.

- [ ] **Step 5: O'lik klass qolmaganini tekshirish**

```bash
grep -rn "text-primary-blue\|text-gray-light-6\|bg-blue-light-2" src/components/review-stage
```

Kutilgan: natija bo'sh.

- [ ] **Step 6: Lint va build**

```bash
npm run lint && npm run build
```

Diqqat: `lg:space-y-10.5` va `lg:h-5.5` — kasrli qiymatlar. Build
ogohlantirmasligini va klasslar haqiqatan qo'llanayotganini brauzerning
inspector'ida tekshiring. Agar Tailwind ularni hosil qilmasa, `lg:space-y-10`
va `lg:h-6` ni qaytaring — 2px farq uchun build'ni buzish arzimaydi.

- [ ] **Step 7: Vizual tekshiruv**

Taqriz bosqichini ochib, taqrizchi kartasini bosing (drawer ochiladi), taqriz
javobi va fayl havolasini ko'ring.

- [ ] **Step 8: Commit**

```bash
git add src/components/review-stage
git commit -m "style(review-stage): align reviewer table, drawer and response with slib-ui"
```

---

### Task 7: `ArticleSubmissionModal` tugmalari

`slib-ui` da tasdiqlash modalining tugmalari rangli — yashil (tasdiqlash) va
qizil (bekor qilish). `journals-ui` da bu yo'q.

**Files:**

- Modify: `src/components/modals/ArticleSubmissionModal.tsx`

**Interfaces:**

- Consumes: yo'q
- Produces: proplari o'zgarmaydi

- [ ] **Step 1: `slib-ui` versiyasini o'qish**

```bash
sed -n '1,210p' /Users/mymac/Desktop/library/slib-ui/src/features/article/components/ArticleSubmissionModal.tsx
```

- [ ] **Step 2: Tugma klasslarini qo'shish**

`slib-ui` da bor, `journals-ui` da yo'q: `bg-green`, `bg-red`,
`hover:bg-green/50`, `hover:bg-red/50`, `text-white`, `px-6`, `border-0`,
`flex-shrink-0`.

Yashil va qizil — **status ranglari**, brendga bog'lanmaydi (spec'dagi qaror),
shuning uchun literal qiymat bilan yoziladi:

- yashil: `bg-[#00A706] hover:bg-[#00A706]/50 text-white`
- qizil: `bg-[#FE5B5B] hover:bg-[#FE5B5B]/50 text-white`

Qolganlari o'zgarishsiz: `px-6`, `border-0`, `flex-shrink-0`.
`journals-ui` dagi `shrink-0` — `flex-shrink-0` ning yangi nomi, uni
o'zgartirish shart emas.

- [ ] **Step 3: Lint va build**

```bash
npm run lint && npm run build
```

- [ ] **Step 4: Vizual tekshiruv**

Maqola yuborish formasini to'ldirib "Topshirish" ni bosing — tasdiqlash modali
ochiladi. Tugmalar rangli bo'lishi kerak. Edit sahifasidan ham tekshiring
(`variant="edit"`).

- [ ] **Step 5: Commit**

```bash
git add src/components/modals/ArticleSubmissionModal.tsx
git commit -m "style(modals): colour submission modal actions like slib-ui"
```

---

## Yakuniy tekshiruv

Hamma tasklar tugagach:

- [ ] **To'liq build**

```bash
npm run lint && npm run build
```

- [ ] **O'lik klasslar qolmaganini tekshirish**

```bash
grep -rn "text-gray-light-6\|text-primary-blue\|bg-blue-light-2" src
```

Kutilgan: bo'sh. Bular `globals.css` da aniqlanmagan, ya'ni hech qanday rang
bermaydi.

- [ ] **Tarjima kalitlari uchala faylda borligini tekshirish**

```bash
node -e "
const [uz,ru,en]=['uz','ru','en'].map(l=>require('./src/locales/'+l+'.json'));
const flat=(o,p='')=>Object.entries(o).flatMap(([k,v])=>{const q=p?p+'.'+k:k;return typeof v==='object'&&v?flat(v,q):[q]});
const [a,b,c]=[flat(uz),flat(ru),flat(en)].map(x=>new Set(x));
const miss=(x,y,n)=>[...x].filter(k=>!y.has(k)).forEach(k=>console.log(n+' da yo\'q:',k));
miss(a,b,'ru'); miss(a,c,'en'); miss(b,a,'uz'); miss(c,a,'uz');
console.log('tekshiruv tugadi');
"
```

Kutilgan: faqat "tekshiruv tugadi".

- [ ] **To'rtala ekranni uchala tilda qo'lda ko'rib chiqish**

`/article-create`, `/my-applications/<id>/edit`, texnik ekspertiza bosqichi,
taqriz bosqichi. Har birini `slib-ui` (`npm run dev` alohida portda) bilan
yonma-yon solishtiring. Kutilgan yagona farq — brend rangi.

- [ ] **Mobil kenglikda tekshirish** — `sm` dan tor ekranda kartalar, sarlavha
      qatori va modal tugmalari to'g'ri yig'ilishi kerak.
