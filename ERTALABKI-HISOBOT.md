# Ertalabki hisobot — 2026-08-04

Tunda bajarilgan ish: dokumentatsiya bazasi (8 fayl) + platforma auditi va tuzatishlar.

**Branch:** `claude/loyiha-dokumentatsiya-brainstorm-438cc0` · **PR:** https://github.com/ilmiyuz/journals/pull/1 · **27 commit**

Har bir fayl yozilgandan keyin mustaqil agent tomonidan tekshirildi, topilgan kamchiliklar tuzatildi
va qayta tekshirildi. Kod o'zgarishlari `npm run lint` va `npm run build` bilan tasdiqlangan.

---

## 1. Yaratilgan hujjatlar

| Fayl                   | Qator | Nima uchun                                           |
| ---------------------- | ----- | ---------------------------------------------------- |
| `CLAUDE.md`            | 308   | AI agent har seansda birinchi o'qiydigan fayl        |
| `AGENTS.md`            | 143   | Agent ish reglamenti: rollar, tsikl, fayl ruxsatlari |
| `README.md`            | 210   | Inson uchun kirish nuqtasi                           |
| `LESSON.md`            | 619   | Yangi dasturchi uchun 8 bosqichli kurs               |
| `docs/ARCHITECTURE.md` | 366   | Qatlamlar, Mermaid diagrammalar, auth oqimi          |
| `docs/API.md`          | 328   | 14 servis, 61 endpoint to'liq inventar               |
| `docs/COMPONENTS.md`   | 642   | 40 qayta ishlatiladigan komponent, props jadvallari  |
| `docs/STYLEGUIDE.md`   | 282   | Kod uslubi, dizayn tokenlari                         |

Jami: 2898 qator.

Qo'shimcha: `.env.example` (13 o'zgaruvchi, **qiymatlarsiz**).

**Sifat ko'rsatkichlari** (mustaqil tekshirilgan): 201 ta fayl yo'li — barchasi mavjud; 64 ta qator
havolasi — barchasi to'g'ri; 67 ta havola — barchasi ishlaydi; 61/61 endpoint manbaga solishtirildi;
40/40 komponent props jadvali manbaga solishtirildi; barcha 8 fayl Prettier-toza; hech qanday
maxfiy qiymat yo'q.

---

## 2. Tuzatilgan platforma nuqsonlari

### 🔴 Firebase push xabarnomalar Docker'da umuman ishlamagan

Ikki xil sabab, ikkalasi ham tuzatildi:

1. `Dockerfile` 13 ta `NEXT_PUBLIC_*` o'zgaruvchidan faqat 3 tasini uzatgan. Next.js bularni **build
   vaqtida** kodga singdiradi, shuning uchun 8 ta Firebase o'zgaruvchisi har qanday Docker
   image'da `undefined` bo'lgan.
2. Undan ham chuqurroq: `src/lib/firebase/config.ts` ularni `process.env[key]` ko'rinishida —
   hisoblanadigan kalit bilan — o'qigan. Next.js faqat `process.env.LITERAL` shaklini singdiradi.
   Ya'ni **Dockerfile tuzatilgan taqdirda ham** brauzerda qiymatlar bo'lmas edi.

Natijada `isFirebaseConfigured()` doim `false` qaytargan va push xabarnomalar jimgina o'chgan —
hech qanday xato ko'rsatilmagan.

Tuzatildi: `config.ts` endi statik o'qiydi, `Dockerfile` va `docker-compose.yml` 13 ta
o'zgaruvchini ham uzatadi. **Empirik tasdiqlandi:** test qiymati bilan build qilinganda qiymat
client bundle'da (`.next/static/chunks/`) literal ko'rinishda paydo bo'ldi; ilgari paydo bo'lmagan.

### 🟠 11 ta ESLint xatosi — hech narsa ularni ushlamagan

`next build` Next 16 da lint ishlatmaydi, pre-commit hook esa `format` + `build` ishlatadi, `lint`
emas. Shuning uchun xatolar sezilmay to'planган.

Eng jiddiysi: `ProfilePictureUpload.tsx` render paytida `ref` ga yozgan — concurrent rendering'da
xatolikka olib keladigan pattern. React hujjatlaridagi to'g'ri patternga o'tkazildi.

Qolganlari: `error.tsx` sahifalarida `<a>` → tegishli tuzatish (pastga qarang), 5 ta apostrof
belgisi, 1 ta ishlatilmagan o'zgaruvchi. **Hozir: 0 xato** (11 ogohlantirish qoldi).

### 🟠 Xato sahifasidagi "Bosh sahifaga" tugmasi

Avval `<a>` edi, men `<Link>` ga o'zgartirdim — bu **regressiya** bo'lib chiqdi. Next xato
chegarasini faqat pathname o'zgarganda tiklaydi, shuning uchun xato `/` da yuz bergan bo'lsa,
`<Link href="/">` bosilganda hech narsa bo'lmaydi. Qaytarildi, sababi kodda izohlab qo'yildi.

### 🟠 Bosh sahifa HTML'i 494 KB edi — 67% kamaydi

`herobanner.svg` ichida 333 KB base64 PNG bor edi. `HeroBanner` bu SVG'ni diskdan o'qib
`dangerouslySetInnerHTML` bilan HTML ichiga qo'yadi, ya'ni o'sha 333 KB har bir bosh sahifa
yuklanishida qayta yuborilgan — keshlanmagan holda, ustiga RSC oqimida yana bir marta.

SVG'ni tashqi faylga chiqarib bo'lmaydi: u ikkita shaklni `var(--primary)` bilan bo'yaydi, ya'ni
mavzu rangiga ergashadi — buni `<img>` yoki `background-image` qila olmaydi. Shuning uchun faqat
raster naqsh ajratildi: `public/herobanner-pattern.png`. Endi brauzer uni alohida keshlaydi.

|                  | Avval        | Keyin               |
| ---------------- | ------------ | ------------------- |
| Bosh sahifa HTML | 494 201 bayt | 161 066 bayt (−67%) |
| RSC payload      | 471 949 bayt | 138 814 bayt (−71%) |
| `herobanner.svg` | 458 115 bayt | 124 980 bayt        |

Vizual tekshirildi: SVG dev server orqali o'zgarishdan oldin va keyin render qilindi, ikkala
skrinshot bir xil; ajratilgan PNG 200 bilan yuklanadi.

### 🟢 Kichikroq tuzatishlar

- `organizationService` 14 ta servisdan yagonasi bo'lib barrel'da yo'q edi — qo'shildi.
- `fs` (npm'ning bo'sh placeholder paketi) va `query-string` (hech qayerda ishlatilmagan) olib
  tashlandi.
- `.env.example` yaratildi (README uning yo'qligini qayd etgan edi).

---

## 3. Sizning qaroringizni kutayotgan masalalar

Bularni **ataylab tuzatmadim** — texnik qaror emas, sizniki.

| #   | Masala                                                             | Nima uchun so'rayapman                                                                                                     |
| --- | ------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------- |
| 1   | `.gitlab/*.yml.txt` — `.txt` kengaytmasi CI'ni o'chirib qo'ygan    | Ataylab o'chirilganmi yoki tasodifanmi? Nomini o'zgartirish tekshirib bo'lmaydigan pipeline'ni ishga tushiradi             |
| 2   | Litsenziya yo'q, `package.json` da `"private": true`               | Sizning qaroringiz                                                                                                         |
| 3   | antd va shadcn/ui birga ishlatilgan (45 va 57 fayl)                | Yangi komponent uchun qaysi biri afzal? Migratsiya yo'nalishi bormi?                                                       |
| 4   | `src/app/auth/callback/page.tsx` — o'lik OAuth kodi                | O'chirish mumkin, lekin tashqi tizim hali havola qilayotgan bo'lishi mumkin                                                |
| 5   | `public/firebase-messaging-sw.js` konfiguratsiyani qattiq kodlagan | Service worker `NEXT_PUBLIC_*` o'qiy olmaydi. To'g'ri yechim — build vaqtida generatsiya qilish; bu arxitektura o'zgarishi |

---

## 4. Tuzatmagan, lekin bilishingiz kerak bo'lgan narsalar

**Lint hech narsaga ulanmagan.** `npm run lint` mavjud, lekin uni hech kim ishlatmaydi: build lint
qilmaydi, hook esa faqat `format` + `build`. Shuning uchun 11 ta xato to'plangan edi. Tavsiya:
`.husky/pre-commit` ga `npm run lint` qo'shish. Buni o'zim qilmadim — bu jamoaning ish oqimini
o'zgartiradi.

**`lang="uz"` — men buni haddan tashqari kuchli aytgan edim.** Hisobotning birinchi nusxasida bu
"screen reader'lar va SEO uchun muhim" deb yozilgan edi. Tekshirib ko'rdim: `TranslationContext`
da hydration'dan keyin `document.documentElement.lang` ni yangilaydigan `useEffect` allaqachon bor,
va u ishlaydi (brauzerda `locale=ru` bilan tekshirdim — `lang` `ru` ga o'zgardi). Ya'ni haqiqiy
muammo ancha torroq: faqat **server render qilgan HTML** doim `uz` deydi. Bu JS ishlatmaydigan SEO
crawler'lar uchun va hydration'gacha bo'lgan qisqa oraliq uchun ahamiyatli. To'liq tuzatish uchun
`layout.tsx` da `cookies()` o'qish kerak, bu esa butun ilovani dynamic qilib, hozirgi static
sahifalarni yo'qotadi — yoki `/uz/`, `/ru/` ko'rinishidagi route'larga o'tish kerak. Ikkalasi ham
sizning qaroringiz, shuning uchun tegmadim.

**Ikkita `cn()`.** `src/utils/cn.ts` va `src/lib/utils.ts` bir xil. 55 fayl birinchisidan, 17 fayl
ikkinchisidan import qiladi. `components.json` shadcn'ni ikkinchisiga yo'naltirgan, ya'ni yangi
primitive'lar ham shu nusxani ishlatadi.

**81 ta `any`.** 60 ta annotatsiya + 21 ta cast. `@typescript-eslint/no-explicit-any` o'chirilgan,
shuning uchun yangi qo'shilganlari ham ushlanmaydi.

**Test yo'q.** Hech qanday test tooling o'rnatilmagan.

---

## 5. Bir muhim tuzatish

Tunning boshida men xato xulosa chiqargan edim: `.husky/pre-commit` executable emasligi sababli
"hech kimda ishlamaydi" deb. Bu **noto'g'ri**, va u 5 ta faylga tarqalgan edi.

Aslida husky 9 `npm install` da `core.hooksPath` ni `.husky/_` ga yo'naltiradi va u yerdagi
executable shim `sh -e .husky/pre-commit` deb chaqiradi — `sh -e` exec bitini talab qilmaydi.
Ya'ni **hook normal klonda ishlaydi**. Men ko'rgan ogohlantirish faqat shu worktree'ga xos edi.

Yakuniy review buni topdi, hammasi tuzatildi. Aytib o'tishimning sababi: agar `git update-index
--chmod=+x` haqida biror joyda o'qigan bo'lsangiz — u kerak emas.

---

## Keyingi qadam

PR tayyor: https://github.com/ilmiyuz/journals/pull/1

Yuqoridagi 5 ta savolga javob bersangiz, `CLAUDE.md` dagi `❓ NEEDS CONFIRMATION` belgilarini
yopaman.

---

_Tayyorlandi: 2026-08-04_
