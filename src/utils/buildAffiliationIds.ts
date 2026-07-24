/**
 * Har bir muallif (asosiy foydalanuvchi + barcha hammualliflar) uchun
 * article-author-affiliation id larini quradi.
 *
 * Mantiq (e-slib.uz application-create formasidagi buildAffiliationIds bilan bir xil):
 * ish joyi (tashkilot + lavozim) allaqachon shu qiymatlar bilan yaratilgan
 * affiliation'ga ega bo'lsa (existingAffiliationId) — o'sha id qayta yuboriladi,
 * yangi yaratilmaydi. Aks holda POST /article-author-affiliation/create orqali
 * yangi affiliation yaratiladi.
 *
 * journals'da (e-slib'dan farqli) hammualliflarning avval yuborilgan arizadagi
 * affiliation id'lari alohida saqlanmaydi (Article/CoAuthor tipida
 * `co_authors_with_affiliation` ekvivalenti yo'q), shu sabab "reuse" faqat joriy
 * sessiyada (redux `selectedAuthors`) allaqachon ma'lum bo'lgan `affiliation_id`
 * bo'yicha ishlaydi — bu AuthorOrganizationModal orqali qo'lda tashkilot
 * kiritilganda yaratiladi. Asosiy muallif uchun mavjud affiliation id manbai
 * umuman yo'q, shu sabab u har safar submit'da qayta yaratiladi.
 */

export interface AffiliationCoAuthor {
  id: number;
  organization?: { id: number; name: string };
  position_name?: string;
  affiliation_id?: number;
}

export interface AffiliationMainAuthor {
  id?: number;
  organization_id?: number | null;
  position_name?: string;
}

export type CreateAuthorAffiliationFn = (body: {
  author_id: number;
  organization_id: number;
  position_name: string;
}) => Promise<{ data?: { id?: number } } | null | undefined>;

export async function buildAffiliationIds(
  mainAuthor: AffiliationMainAuthor | undefined,
  coAuthors: AffiliationCoAuthor[],
  createAffiliationAsync: CreateAuthorAffiliationFn,
): Promise<number[]> {
  type AffEntry = {
    author_id: number;
    organization_id: number;
    position_name: string;
    existingAffiliationId?: number;
  };
  const entries: AffEntry[] = [];

  // Asosiy muallif — o'z ish joyi mavjud bo'lsa. Mavjud affiliation id manbai
  // yo'qligi sabab har doim yangi yaratiladi.
  if (mainAuthor?.id && mainAuthor.organization_id != null && mainAuthor.position_name) {
    entries.push({
      author_id: mainAuthor.id,
      organization_id: mainAuthor.organization_id,
      position_name: mainAuthor.position_name,
    });
  }

  // Hammualliflar — ish joyi to'liq bo'lganlar uchun. `affiliation_id` mavjud
  // bo'lsa (shu sessiyada AuthorOrganizationModal orqali yaratilgan va joriy
  // tashkilot/lavozimga mos) — uni qayta ishlatamiz, yangi yaratmaymiz.
  coAuthors.forEach((author) => {
    if (author.id && author.organization?.id && author.position_name) {
      entries.push({
        author_id: author.id,
        organization_id: author.organization.id,
        position_name: author.position_name,
        existingAffiliationId: author.affiliation_id ?? undefined,
      });
    }
  });

  const ids = await Promise.all(
    entries.map(async (entry) => {
      if (entry.existingAffiliationId != null) {
        return entry.existingAffiliationId;
      }
      const response = await createAffiliationAsync({
        author_id: entry.author_id,
        organization_id: entry.organization_id,
        position_name: entry.position_name,
      });
      return response?.data?.id;
    }),
  );

  return ids.filter((id): id is number => id != null);
}
