import { LocalizedString } from "@/types/common-type";
import { ArticleTagsPayload } from "@/utils/articleTags";

export interface ArticleCreateRequest {
  annotation: LocalizedString;
  co_authors_count: number;
  article_author_affiliation_ids: number[];
  co_authors_ids: number[];
  doi: string | null;
  expert_conclusion_file: string | null;
  file: string;
  language_id: number;
  name: LocalizedString;
  study_fields_ids: number[];
  tags: ArticleTagsPayload;
  references: string[];
}

export interface ResubmitApplicationType {
  annotation: LocalizedString;
  co_authors_count: number;
  co_authors_ids: number[];
  // Asosiy muallif + barcha hammualliflar uchun article-author-affiliation
  // id lari — create payload'i bilan bir xil. Majburiy: tashlab ketilsa
  // maqolaning barcha affiliation'lari o'chib ketadi.
  article_author_affiliation_ids: number[];
  doi: string | null;
  doi_clear: boolean;
  expert_conclusion_file: string | null;
  expert_conclusion_file_clear: boolean;
  file: string;
  language_id: number;
  name: LocalizedString;
  study_fields_ids: number[];
  // Tahrir formasi kalit so'zlar va adabiyotlarni ko'rsatadi hamda talab
  // qiladi, shuning uchun ular ham create kabi qayta yuborishda ketadi —
  // aks holda bu tahrirlar jimgina yo'qoladi.
  tags: ArticleTagsPayload;
  references: string[];
}
