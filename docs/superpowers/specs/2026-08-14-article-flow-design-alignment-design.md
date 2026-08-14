# Maqola oqimi dizaynini `slib-ui` ga moslashtirish

_Sana: 2026-08-14_

## Maqsad

`journals-ui` dagi to'rtta ekran — maqola topshirish (submit), qayta topshirish
(resubmit/edit), texnik ekspertiza (technical review) va taqriz (review stage) —
`slib-ui` (`e-slib.uz`) dagi bir xil ekranlar bilan bir xil ko'rinsin.

Bu **dizaynni tekislash** ishi, kod ko'chirish emas. Ikkala ilovadagi biznes
mantiq allaqachon bir xil; farq faqat vizual qatlamda.

## Doiradan tashqarida

- Boshqa ekranlar (home, articles, editions, authors, news, profile, dashboard,
  payment stage, final stage, plagiarism natijalari) — tegilmaydi.
- `slib-ui` da bor, `journals-ui` da yo'q feature'lar (guide, statistics,
  support/chatbot, study-field UI, privacy-policy) — bu ishga kirmaydi.
- Backend, API chaqiruvlari, validatsiya sxemalari, react-hook-form mantiqi
  o'zgarmaydi.
- `slib-ui` ning o'zi o'zgarmaydi — u faqat manba (reference).

## Qabul qilingan qarorlar

### 1. Rang: layout `slib-ui` dan, rang journalniki

`slib-ui` literal palitradan foydalanadi (`blue #0C57A6`, `text-gray-light-6`,
`text-red`). `journals-ui` shadcn semantik tokenlaridan foydalanadi va brend
rangi boshqa (`--brand: #004953`), ustiga `ThemeColorPicker` orqali journal o'z
rangini tanlashi mumkin.

**Qaror:** joylashuv, oraliqlar, tipografiya, kartalar — `slib-ui` dagidek.
Ranglar esa `journals-ui` ning mavjud tokenlariga o'giriladi. `slib-ui` ning
rang nomlari `journals-ui` ga **ko'chirilmaydi** — aks holda brend rangi
`globals.css` ga qotib qoladi va `ThemeColorPicker` bu ekranlarga ta'sir
qilmaydi.

Mapping jadvali:

| `slib-ui` klassi                                                     | Hex                  | `journals-ui` klassi                              | Izoh                                                         |
| -------------------------------------------------------------------- | -------------------- | ------------------------------------------------- | ------------------------------------------------------------ |
| `text-blue`                                                          | `#0C57A6`            | `text-primary`                                    | brend                                                        |
| `bg-blue`                                                            | `#0C57A6`            | `bg-primary`                                      | brend                                                        |
| `bg-blue/10`, `bg-blue/20`                                           | —                    | `bg-primary/10`, `bg-primary/20`                  | ikonka / badge foni                                          |
| `bg-blue-light`, `hover:bg-blue-light`                               | `#1A62F8`            | `bg-primary`, `hover:bg-primary/90`               | **to'ldirilgan tugma foni**, matni `text-primary-foreground` |
| `text-primary-blue`                                                  | `#537590`            | `text-muted-foreground`                           | **jadval matni** — o'chirilgan ko'k-kulrang, brend emas      |
| `text-blue-light-7`, `border-blue-light-7`, `bg-blue-light-7/10`     | `#008DFF`            | `text-primary`, `border-primary`, `bg-primary/10` | brend                                                        |
| `text-gray-light-6`                                                  | `#2F343A`            | `text-foreground`                                 | asosiy matn                                                  |
| `text-dark-gray`, `text-dark-gray-2`                                 | `#595B66`, `#191C1F` | `text-muted-foreground`                           | ikkilamchi matn                                              |
| `text-gray-light-10`                                                 | `#64748B`            | `text-muted-foreground`                           | ikkilamchi matn                                              |
| `border-gray-light-5`                                                | `#DCDCDC`            | `border-border`                                   | chegara                                                      |
| `border-gray-input`                                                  | `#98A4AE`            | `border-input`                                    | input chegarasi                                              |
| `bg-gray-light`                                                      | `#EDF2F7`            | `bg-muted`                                        | neytral fon                                                  |
| `text-red`, `text-red-light`                                         | `#FE5B5B`, `#D92D20` | `text-destructive`                                | xato / majburiy                                              |
| `bg-red`, `hover:bg-red/50`                                          | `#FE5B5B`            | `bg-destructive`, `hover:bg-destructive/50`       | xato                                                         |
| `bg-green`, `text-green`, `hover:bg-green/50`                        | `#00A706`            | literal `bg-[#00A706]` saqlanadi                  | status rangi, brendga bog'liq emas                           |
| `bg-yellow-light`                                                    | `#FFF9DF`            | literal `bg-[#FFF9DF]` saqlanadi                  | status rangi                                                 |
| `text-black`, `text-white`, `bg-white`                               | —                    | o'zgarmaydi                                       | ikkalasida bir xil                                           |
| standart Tailwind (`text-gray-600`, `bg-red-50`, `text-blue-600`, …) | —                    | o'zgarmaydi                                       | ikkalasida bir xil ishlaydi                                  |

Status ranglari (yashil = qabul qilindi, sariq = kutilmoqda, qizil = rad etildi)
brend rangiga bog'lanmaydi — ular ma'noni bildiradi, brendni emas.

#### Yo'l-yo'lakay tuzatiladigan nuqson

Shu 18 faylda `slib-ui` dan qolib ketgan uchta rang klassi bor, lekin
`journals-ui` ularni token sifatida **aniqlamagan** (`globals.css` da faqat
`--blue` bor):

| Klass               | Nechta | Hozirgi holati                                        |
| ------------------- | ------ | ----------------------------------------------------- |
| `text-gray-light-6` | 3      | Tailwind CSS generatsiya qilmaydi — rang berilmayapti |
| `text-primary-blue` | 1      | shu holat                                             |
| `bg-blue-light-2`   | 1      | shu holat                                             |

Ular yuqoridagi mapping bo'yicha haqiqiy tokenlarga o'giriladi — ya'ni bu ish
mavjud jimgina nuqsonni ham yopadi.

#### Qorong'i mavzu (dark mode)

`journals-ui` da qorong'i mavzu bor (`globals.css` da tokenlarning `dark`
variantlari), `slib-ui` da yo'q. Yangi markup literal ranglar emas, semantik
tokenlar ishlatishi shart — aks holda qorong'i mavzuda shu ekranlar buziladi.
Bu ham B yondashuvi foydasiga qo'shimcha dalil.

### 2. Taqriz bosqichidagi ortiqcha bloklar o'chiriladi

`journals-ui` da `ReviewPending`, `ReviewSuccess`, `ReviewRejected` bloklari bor;
`slib-ui` da ular yo'q (kodda kommentga olingan). `ReviewAlert` allaqachon shu
uchta holatni ko'rsatadi, ya'ni bloklar takrorlash.

**Qaror:** uchala blok `ReviewStage` dan olib tashlanadi va fayllari o'chiriladi.
`ReviewersTable` `slib-ui` dagidek `ReviewAlert` bilan bitta `space-y-4`
konteyner ichiga kiritiladi.

### 3. Alert'lar: shu ikki faylda antd `Alert` ga o'tiladi

`slib-ui` alert'lar uchun antd `<Alert>` ishlatadi; `journals-ui` esa o'zining
`AlertBox` komponentini (chapdan 4px aksent chizig'i, `rounded-r-lg`). Bu
shunchaki rang farqi emas — boshqa komponent.

`AlertBox` ning 8 ta ishlatuvchisi bor va 6 tasi kelishilgan doiradan tashqarida
(`DashboardInfoBox`, `ApplicationStatusAlert`, `FinalStageAlert`, `PaymentAlert`,
`AiDetectResults`, `PlagiarismResults`).

**Qaror:** faqat `TechnicalReviewAlert.tsx` va `ReviewAlert.tsx` antd `<Alert>`
ga o'tkaziladi. `AlertBox` ning o'zi va qolgan 6 ta ishlatuvchisi tegilmaydi.

Asoslar:

- Doiradan chiqmaydi — kelishuv 4 ta ekran edi.
- `journals-ui` allaqachon antd `Alert` ni 4 joyda ishlatadi, jumladan
  `src/components/review-stage/StatusAlert.tsx` da — ya'ni aynan shu bosqich
  papkasida. Yangi naqsh kiritilmayapti.
- Qorong'i mavzu bahona bo'lolmaydi: `journals-ui` da antd uchun
  `ConfigProvider`/`theme.algorithm` umuman sozlanmagan, shuning uchun antd
  komponentlari baribir qorong'i mavzuga bo'ysunmaydi.

Natijada bu ikki faylda `GradientButton` o'rniga `slib-ui` dagidek oddiy
`<button>` ishlatiladi, lekin rangi mapping bo'yicha `bg-primary
text-primary-foreground` bo'ladi.

## Arxitektura

### Yangi umumiy komponent: `SectionCard`

Manzil: `src/components/shared/SectionCard.tsx`, `src/components/shared/index.ts`
dan eksport qilinadi.

Interfeys `slib-ui` dagi bilan bir xil:

```ts
interface SectionCardProps {
  icon?: React.ElementType; // lucide ikonka, brend fonli nishon ichida
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  action?: React.ReactNode; // sarlavha qatorining o'ng tomoni
  children?: React.ReactNode;
  className?: string;
  headerClassName?: string;
}
```

Ko'rinishi: `rounded-2xl border border-border bg-card p-5 shadow-sm md:p-6`;
sarlavha qatori `mb-5 flex flex-col gap-3 sm:flex-row sm:items-center
sm:justify-between`; ikonka `h-9 w-9 rounded-xl bg-primary/10` ichida
`h-5 w-5 text-primary`; sarlavha `text-base font-bold text-foreground`; izoh
`text-xs text-muted-foreground`.

Bu — yagona yangi komponent. Qolgan hamma ish mavjud fayllarni qayta stillash.

## Ish bosqichlari

Har bir bosqich mustaqil — birini tugatib, ko'rib chiqib, keyingisiga o'tish
mumkin.

### 0-bosqich — `SectionCard`

Yuqoridagi komponent qo'shiladi va barrel'dan eksport qilinadi. Boshqa hech
narsa o'zgarmaydi.

### 1-bosqich — Submit va resubmit formasi

Fayl: `src/components/(profile)/article-create/ArticleSubmissionForm.tsx`
(hozir 419 qator, tekis forma).

`journals-ui` da create va edit allaqachon shu bitta komponentdan foydalanadi
(`ArticleCreate.tsx`, `ArticleEdit.tsx`) — `slib-ui` dagi "one page shell"
refaktori bu yerda bajarilgan, takrorlash shart emas.

Maydonlar oltita `SectionCard` ga bo'linadi (tartib va ikonkalar `slib-ui`
dagidek):

| Karta                     | Ikonka (lucide) | Ichidagi maydonlar                                                     |
| ------------------------- | --------------- | ---------------------------------------------------------------------- |
| Asosiy ma'lumotlar        | `FileText`      | `name.uz/ru/en` (3 ustun), `language_id`, `study_fields_ids` (2 ustun) |
| Kalit so'zlar             | `Tags`          | `tags.uz/ru/en` (ustma-ust) — izohli                                   |
| Mualliflar                | `Users`         | `AuthorWorkplaceSection`, `co_authors_ids`                             |
| Foydalanilgan adabiyotlar | `BookOpen`      | `references`                                                           |
| Annotatsiya               | `AlignLeft`     | `annotation.uz/ru/en`                                                  |
| Fayllar                   | `Paperclip`     | `file`, `expert_conclusion_file`                                       |

Boshqa o'zgarishlar:

- Tashqi konteyner: `py-6 px-4 sm:px-6` + ichida `max-w-container-lg mx-auto`.
  `journals-ui` da `max-w-container-lg` yo'q — mavjud konteyner klassi
  ishlatiladi yoki `globals.css` ga qo'shiladi.
- Sarlavha qatori: `h2` `text-2xl font-semibold text-foreground` (hozir
  `text-3xl font-normal text-primary`), va yonida edit rejimida "Orqaga"
  tugmasi (`ArrowLeft` ikonka bilan, `ghost` variant) — ariza bosqichi
  sahifasiga qaytaradi.
- Kartalar orasi `space-y-5`.
- Submit tugmasi `GradientButton` bo'lib qoladi (bu `journals-ui` ning brend
  elementi), lekin `slib-ui` dagidek `flex justify-start gap-4` qatorida,
  ustidan `pt-6`.
- `ArticleCreate.tsx` va `ArticleEdit.tsx` faqat yangi `title` / `mode` /
  `applicationId` proplarini uzatadi; ularning ichki mantiqi o'zgarmaydi.

`FormLabel` uchun `slib-ui` dagi `FieldLabel` yordamchisi ko'chiriladi
(`text-lg font-medium text-foreground block mb-2`, majburiy bo'lsa
`text-destructive` yulduzcha).

### 2-bosqich — Texnik ekspertiza

`TechnicalExpertStage.tsx` ning tuzilishi allaqachon `slib-ui` bilan bir xil —
u tegilmaydi, faqat hardcode matnlari 5-bosqichda almashtiriladi.

Qayta stillanadigan leaf'lar:

- `src/components/alert-component/TechnicalReviewAlert.tsx` — `AlertBox` dan
  antd `<Alert>` ga (3-qarorga qarang)
- `src/components/(profile)/profile/my-applications/components/ApplicationInfoCard.tsx`
  — bu `ReviewStage` da ham ishlatiladi. `slib-ui` da qo'shimcha:
  `text-sm`, `mb-2`, `font-medium`, `cursor-pointer`, va matn ranglari
  `text-gray-600` / `text-dark-gray-2` / `text-gray-light-10`

**Tegilmaydi:** `src/components/technical-stage/Waiting.tsx`, `Accepted.tsx`,
`Rejected.tsx` — tekshirildi, markup aynan bir xil va uchala SVG bayt-ma-bayt
teng. Yagona farq `<img>` vs Next `<Image>`, bu framework talabi.

### 3-bosqich — Taqriz (review stage)

`src/components/(profile)/profile/my-applications/components/stages/ReviewStage.tsx`:

- `ReviewPending` / `ReviewSuccess` / `ReviewRejected` chaqiruvlari va importlari
  olib tashlanadi; fayllar o'chiriladi
  (`src/components/review-stage/Review{Pending,Success,Rejected}.tsx`) va
  `src/components/review-stage/index.ts` dan eksport olib tashlanadi.
- `ReviewersTable` `ReviewAlert` bilan bitta `<div className="space-y-4">`
  ichiga kiritiladi.

Qayta stillanadigan leaf'lar (har biri uchun aniq farq):

| Fayl                              | Ish hajmi   | Aniq farq                                                                                                                                                                                                                                              |
| --------------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `alert-component/ReviewAlert.tsx` | katta       | `AlertBox` → antd `<Alert>` (3-qaror)                                                                                                                                                                                                                  |
| `review-stage/ReviewResponse.tsx` | o'rtacha    | `journals-ui` da fayl havolasi boyroq bezatilgan (`border border-gray-200 px-3 py-2 rounded truncate hover:underline sm:w-96`); `slib-ui` da sodda, `md:w-96`. Bu yerdagi `text-primary-blue` — **o'lik klass**, `text-muted-foreground` ga o'giriladi |
| `review-stage/ReviewersTable.tsx` | kichik      | `slib-ui` dagi havola stillari yetishmaydi: `font-medium`, `hover:underline`, `transition-colors`, `hover:text-blue-800`, `text-primary-blue` → `text-muted-foreground`                                                                                |
| `review-stage/ReviewerDrawer.tsx` | kichik      | faqat `lg:space-y-10` → `lg:space-y-10.5`                                                                                                                                                                                                              |
| `review-stage/TimerDisplay.tsx`   | juda kichik | faqat `lg:h-6` → `lg:h-5.5`                                                                                                                                                                                                                            |

**Tegilmaydi:** `review-stage/PeerReviewStatus.tsx` va `review-stage/StatusAlert.tsx`
— className farqi yo'q, `StatusAlert` allaqachon antd `Alert` ishlatadi.

### 4-bosqich — Modallar

- `src/components/modals/ArticleSubmissionModal.tsx` — `slib-ui` da tasdiqlash
  tugmalari rangli: `bg-green` / `bg-red` + `hover:bg-green/50` /
  `hover:bg-red/50`, `text-white`, `px-6`, `border-0`. `journals-ui` da bu yo'q.
  Status ranglari brendga bog'lanmagani uchun yashil/qizil literal qoladi.

**Tegilmaydi:** `src/components/modals/ResubmitPeerReviewModal.tsx` —
tekshirildi, u allaqachon to'g'ri tokenlarni ishlatadi (`text-destructive`,
`text-foreground`, `text-muted-foreground`), ya'ni `slib-ui` ning
`text-red` / `text-black` / `text-gray-500` klasslarining B yondashuvi bo'yicha
aynan to'g'ri tarjimasi. Yagona ortiqcha klass `mb-4` — u vizual xato emas.

### 5-bosqich — Tarjimalar

`TechnicalExpertStage.tsx` va `ReviewStage.tsx` da to'rtta hardcode o'zbekcha
satr bor (`"Yuborilgan sana"`, `"Qabul qilingan sana"`, `"Qo'llanma"` ×2) —
CLAUDE.md ning "Do not hardcode user-facing strings" qoidasini buzadi. Ular
tarjima kalitlariga o'tkaziladi.

Yangi kalitlar `journals-ui` ning camelCase uslubida, `articleCreate` ostiga:

| Kalit                 | uz                                             | ru                                                  | en                                          |
| --------------------- | ---------------------------------------------- | --------------------------------------------------- | ------------------------------------------- |
| `sectionMain`         | Asosiy ma'lumotlar                             | Основные сведения                                   | Main details                                |
| `sectionKeywords`     | Kalit so'zlar                                  | Ключевые слова                                      | Keywords                                    |
| `sectionKeywordsHint` | Har bir tilda kamida bitta kalit so'z kiriting | Введите хотя бы одно ключевое слово на каждом языке | Enter at least one keyword in each language |
| `sectionAuthors`      | Mualliflar                                     | Авторы                                              | Authors                                     |
| `sectionReferences`   | Foydalanilgan adabiyotlar                      | Список литературы                                   | References                                  |
| `sectionAnnotation`   | Annotatsiya                                    | Аннотация                                           | Annotation                                  |
| `sectionFiles`        | Fayllar                                        | Файлы                                               | Files                                       |
| `editTitle`           | Maqolani tahrirlash                            | Редактировать статью                                | Edit article                                |

Bosqich sanalari uchun `myApplications` ostiga: `sentDate`, `acceptedDate`,
`guide`. "Orqaga" uchun mavjud `common` kaliti qayta ishlatiladi (bo'lmasa
qo'shiladi).

Uchala fayl ham yangilanadi: `src/locales/uz.json`, `ru.json`, `en.json`.

## Tekshirish

Loyihada avtomatik test yo'q, shuning uchun tekshiruv qo'lda va build orqali:

1. Har bir bosqichdan keyin `npm run lint` va `npm run build` (build butun
   ilovani type-check qiladi va pre-commit hook uni baribir ishga tushiradi).
2. Vizual solishtirish: shu ekranni `slib-ui` da (`npm run dev`) va
   `journals-ui` da yonma-yon ochib ko'rish. Kutilgan farq — faqat brend rangi.
3. Har bir ekranni uchala tilda (uz/ru/en) ochib, tarjima kaliti ochiq qolmaganini
   tekshirish.
4. Mobil kenglikda (`sm` dan past) kartalar va sarlavha qatori to'g'ri
   yig'ilishini tekshirish.

## Xatarlar

- **Qator soni farqi styling hajmini bildirmaydi.** `ReviewerDrawer` ikkala
  tomonda 243 vs 197 qator, lekin klasslar bo'yicha deyarli bir xil — farq
  formatlash va Next.js talablaridan (`"use client"`, `Image`). Ish rejasi
  qator sonidan emas, yuqoridagi aniq klass farqlaridan kelib chiqadi.
- **`lg:space-y-10.5` va `lg:h-5.5`** — Tailwind 4 da bu ixtiyoriy qiymatlar
  ishlaydi, lekin `journals-ui` da butun sonlar ishlatilgan. Ular ko'chirilganda
  build ogohlantirmasligini tekshirish kerak.
- **`max-w-container-lg`** `journals-ui` da mavjud emas — 1-bosqichda uni
  qo'shish yoki mavjud konteyner kengligiga moslash kerak.
- **`antd` versiya farqi** (`journals-ui` 6.x, `slib-ui` 5.x) — modallar va
  drawer'larda default styling farq qilishi mumkin; 3- va 4-bosqichlarda buni
  hisobga olish kerak.
