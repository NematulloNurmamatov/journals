import * as z from "zod";

/** Bitta tildagi kalit so'zlar ro'yxati — har bir til uchun kamida bitta teg. */
const tagListSchema = z
  .array(
    z.string().min(1, {
      message: "components.forms.article-validation.keyword-min-length",
    }),
  )
  .min(1, {
    message: "components.forms.article-validation.add-at-least-one-keyword",
  });

export const articleCreateFormSchema = z.object({
  journalId: z.number({
    message: "components.forms.article-validation.journal-id-number",
  }),
  study_fields_ids: z.array(z.number()).min(1, {
    message: "components.forms.article-validation.select-at-least-one-field",
  }),
  language_id: z.number({
    message: "components.forms.article-validation.language-id-number",
  }),
  name: z.object({
    uz: z
      .string()
      .min(1, {
        message: "components.forms.article-validation.article-name-min-length",
      })
      .trim(),
    ru: z
      .string()
      .min(1, {
        message: "components.forms.article-validation.article-name-min-length",
      })
      .trim(),
    en: z
      .string()
      .min(1, {
        message: "components.forms.article-validation.article-name-min-length",
      })
      .trim(),
  }),
  // Kalit so'zlar `name`/`annotation` kabi uchala tilda to'ldiriladi.
  tags: z.object({
    uz: tagListSchema,
    ru: tagListSchema,
    en: tagListSchema,
  }),
  article_author_affiliation_ids: z.array(z.number()),
  co_authors_count: z.number(),
  co_authors_ids: z.array(z.number()),
  annotation: z.object({
    uz: z
      .string()
      .min(1, {
        message: "components.forms.article-validation.annotation-min-length",
      })
      .trim(),
    ru: z
      .string()
      .min(1, {
        message: "components.forms.article-validation.annotation-min-length",
      })
      .trim(),
    en: z
      .string()
      .min(1, {
        message: "components.forms.article-validation.annotation-min-length",
      })
      .trim(),
  }),
  file: z.string().min(1, {
    message: "components.forms.article-validation.file-required",
  }),
  expert_conclusion_file: z.string().optional(),
  references: z
    .array(z.string())
    .transform((arr) => arr.filter((ref) => ref && ref.trim() !== ""))
    .pipe(
      z
        .array(
          z.string().min(1, {
            message: "components.forms.article-validation.reference-min-length",
          }),
        )
        .min(1, {
          message: "components.forms.article-validation.add-at-least-one-reference",
        }),
    ),
});

/** Edit: maqola fayli avvaldan bo'lsa, yangi yuklash ixtiyoriy */
export const articleEditFormSchema = articleCreateFormSchema
  .omit({ file: true, expert_conclusion_file: true })
  .extend({
    file: z.string().optional(),
    expert_conclusion_file: z.string().optional(),
    existingContentFile: z.string().optional(),
    existingExpertConclusionFile: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    const hasArticleFile =
      (data.file && data.file.trim().length > 0) ||
      (data.existingContentFile && data.existingContentFile.trim().length > 0);
    if (!hasArticleFile) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "components.forms.article-validation.file-required",
        path: ["file"],
      });
    }
  });
