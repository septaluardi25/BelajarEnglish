# Rencana Pengembangan Bertahap (Step-by-Step by Criteria)
# Learn English (sebelumnya Polkadot / DasarEnglish) — Website Belajar Bahasa Inggris dari Dasar

| Atribut | Detail |
|---|---|
| **Versi Dokumen** | 2.2 (Tema Biru Soft + Judul Learn English + Kurikulum 30 Bab Live) |
| **Dokumen Acuan** | [PRD.md](./PRD.md), [DESIGN.md](./DESIGN.md), [DATABASE_DESIGN.md](./DATABASE_DESIGN.md), [API_DOCUMENTATION.md](./API_DOCUMENTATION.md), [content/_FORMAT.md](./content/_FORMAT.md) |
| **Google Stitch** | Project [`10679428808495692988`](https://stitch.google.com/projects/10679428808495692988) · Layout diadaptasi ke tema **Biru Soft Pastel & Putih** |
| **Target Pelaksana** | Junior Engineer & AI Coding Assistant |
| **Pola Eksekusi** | **Ketat Berurutan (`Step 01` → `Step 18`)** dibagi menjadi **6 Kriteria Tahap (Stage Gates)** |
| **Aturan Emas** | **DILARANG melompat ke `Step N+1` sebelum 100% Exit Criteria pada `Step N` lulus.** |
| **Status Saat Ini** | **100% Rilis Produksi Live (`Step 01`–`Step 18` Lulus)** — **Learn English** (tema Biru Soft Pastel & Putih), kurikulum **30 bab · 60 materi · 300 soal PG · 85 Kamus Verb**, terverifikasi live di `https://plkdtenglish.vercel.app/` (`npm audit --omit=dev` = 0 vulnerabilities). |

---

## 1. Peta Urutan Eksekusi & Master Checklist (`Step 01` – `Step 18`)

Gunakan tabel ini sebagai pelacak progres utama. Kerjakan **persis dari atas ke bawah**.

| Tahap & Kriteria Gerbang | Step | Nama Task | Prasyarat Lulus | Verifikasi Kunci | Status |
|---|---|---|---|---|---|
| **Tahap 1: Fondasi Proyek & Tema Siap Build** | `Step 01` | Setup Proyek, Allowlist Dependensi & Config Vercel | — | `npx tsc --noEmit` + cek allowlist | [x] |
| | `Step 02` | Setup HTML, Fonts, Material Symbols, Favicon & Tema Putih-Pink | `Step 01` | Token `@theme` cocok `DESIGN.md` | [x] |
| **Tahap 2: Data 11 Bab & Grading Tervalidasi 100%** | `Step 03` | Implementasi Shared Zod Schemas (`shared/schemas.ts`) | `Step 02` | `npx tsc --noEmit` | [x] |
| | `Step 04` | Transkripsi Materi & Soal Bab 1 – Bab 6 | `Step 03` | `npx tsc --noEmit` | [x] |
| | `Step 05` | Transkripsi Materi & Soal Bab 7 – Bab 11 + Repository Index | `Step 04` | `npx tsc --noEmit` | [x] |
| | `Step 06` | Implementasi Grading Engine, Normalisasi Essay & Public Serializer | `Step 05` | `npx tsc --noEmit` | [x] |
| | `Step 07` | Buat & Jalankan Script Validasi 10 Invariant & Unit Test Grading | `Step 06` | `npm run validate:content` (exit 0) | [x] |
| **Tahap 3: Backend API Lulus 8 Smoke Test** | `Step 08` | Implementasi Express API, Error Middleware, Local Dev & Vercel Entry | `Step 07` | 8 smoke test API (`200`/`400`/`404`) | [x] |
| **Tahap 4: Fondasi Frontend Aktif & Responsif** | `Step 09` | Implementasi Zustand Progress Store & Progress Helpers | `Step 08` | `npx tsc --noEmit` | [x] |
| | `Step 10` | Implementasi Web Speech API Hook, `Icon` & `AudioButton` | `Step 09` | `npx tsc --noEmit` | [x] |
| | `Step 11` | Implementasi API Client, TanStack Query Hooks & Safe Bold Parser | `Step 10` | `npx tsc --noEmit` + nol `innerHTML` | [x] |
| | `Step 12` | Implementasi Layout Shell (Desktop & Mobile), Common UI & Router v7 | `Step 11` | `npm run dev` + navigasi 5 rute | [x] |
| **Tahap 5: Seluruh Halaman Berfungsi End-to-End** | `Step 13` | Implementasi Halaman Beranda (`/`) | `Step 12` | Uji visual `375px` & `1440px` | [x] |
| | `Step 14` | Implementasi Halaman Daftar Bab (`/bab`) + Filter & Reset Progres | `Step 13` | Uji 11 bab, filter & reset progres | [x] |
| | `Step 15` | Implementasi 7 Komponen Blok Materi (`src/components/lesson/*`) | `Step 14` | `npx tsc --noEmit` | [x] |
| | `Step 16` | Implementasi Halaman Materi Bab (`/bab/:slug`) + Audio & Navigasi | `Step 15` | Uji semua 11 bab, tabel & suara | [x] |
| | `Step 17` | Implementasi Halaman Latihan Kuis (`/bab/:slug/latihan`) + Review | `Step 16` | Uji RHF+Zod, grading server & toast | [x] |
| **Tahap 6: Lulus QA, Audit Keamanan & Live Vercel** | `Step 18` | QA Responsif, Audit Nol Kredensial, Build & Deploy Vercel | `Step 17` | `validate` + `lint` + `build` + Vercel live (`https://plkdtenglish.vercel.app/`) | [x] |

```mermaid
flowchart LR
    G1["Tahap 1\nStep 01 → 02\nFondasi & Tema"]
    G2["Tahap 2\nStep 03 → 07\nData 11 Bab & Grading"]
    G3["Tahap 3\nStep 08\nExpress API"]
    G4["Tahap 4\nStep 09 → 12\nFondasi Frontend"]
    G5["Tahap 5\nStep 13 → 17\n5 Halaman Utama"]
    G6["Tahap 6\nStep 18\nQA & Deploy Vercel"]

    G1 -->|"Gate 1: Config & Tema siap"| G2
    G2 -->|"Gate 2: validate:content 100%"| G3
    G3 -->|"Gate 3: 8 Smoke Test API lulus"| G4
    G4 -->|"Gate 4: Shell, Audio & Router jalan"| G5
    G5 -->|"Gate 5: E2E 11 Bab & Kuis jalan"| G6
```

---

## 2. Identifikasi Kebutuhan Fitur & Teknis

### 2.1 Fitur Fungsional (`F1` – `F7`)

| ID | Fitur | Ringkasan Teknis | Step Terkait |
|---|---|---|---|
| **F1** | Kurikulum 11 Bab Terstruktur | 11 bab berurutan (`order: 1..11`), masing-masing 2 sub-materi & 10 soal, disalin persis dari `docs/content/bab-01..11.md` | `Step 04`, `05`, `14` |
| **F2** | Pembaca Materi 7 Jenis Blok | Merender `heading`, `paragraph`, `example`, `formula`, `table` (scroll horizontal aman), `vocab`, dan `tip` (`info` blush pink & `warning` amber) + bold parser aman tanpa `innerHTML` | `Step 11`, `15`, `16` |
| **F3** | Pelafalan Suara (Web Speech API) | Suara `en-US` bawaan browser (gratis, nol API key), kecepatan `1.0x` / `0.75x`, anti tumpang tindih (`cancel()`), toggle play/stop, sanitasi `/` → koma, `audioText` override, fallback toast | `Step 10`, `12`, `15`, `16` |
| **F4** | Latihan Pilihan Ganda & Essay | 6 PG + 4 Essay per bab. Form `react-hook-form` + `zodResolver`. Dinilai 100% di Express (`POST /api/chapters/:slug/check`) dengan normalisasi essay deterministik; kunci jawaban tidak pernah bocor di `GET` | `Step 06`, `07`, `08`, `17` |
| **F5** | Progres Belajar Lokal (Tanpa Login) | Simpan `completedLessonIds`, skor terbaik & status lulus (`>= 70%`), kecepatan suara, dan `lastVisitedSlug` di `localStorage` via Zustand `persist`. Filter status & `Reset Progres` berkonfirmasi | `Step 09`, `13`, `14`, `16`, `17` |
| **F6** | Navigasi Responsif Desktop & Mobile | Desktop (`>= 1024px`): sticky top navbar putih bersih + sidebar sub-materi sticky. Mobile (`< 768px`): compact top bar putih + fixed bottom navigation bar (`Beranda`, `Bab`, `Lanjut`) + pill horizontal sub-materi | `Step 12`, `16`, `18` |
| **F7** | Sistem Desain Putih & Pink (Stitch) | Token `@theme` Tailwind CSS v4 disinkronkan dari Stitch Project `10679428808495692988` (`node_7532509022675231269`: `#FFF5F8`, `#FFFFFF`, `#FBCFE8`, `#FCE7F3`, `#FDF2F8`, `#DB2777`, `#BE185D`, `#9D174D`, `#831843`, `#500724`), Google Fonts, dan `Material Symbols Outlined` via `<link>` | `Step 02`, `12`–`17` |

### 2.2 Kebutuhan Teknis & Non-Fungsional (`NF1` – `NF5`)

| ID | Kebutuhan | Kriteria Terukur |
|---|---|---|
| **NF1** | Strict Library Allowlist | Hanya memasang 12 runtime dependencies + 16 devDependencies pada Bagian 5. **Nol** paket tambahan tanpa persetujuan user. |
| **NF2** | Zero-Database & Zero-Credential | Tanpa database/ORM, tanpa API key/secret, `.env` masuk `.gitignore`, `express.json({ limit: '50kb' })`, tanpa `dangerouslySetInnerHTML`. |
| **NF3** | Responsivitas & Aksesibilitas | Rapi di `375x812`, `768x1024`, dan `1440x900` tanpa horizontal overflow halaman; tap target minimal `44x44px`; font input essay `16px`; error merah selalu disertai ikon & label teks agar tak tertukar dengan pink brand. |
| **NF4** | Validitas Materi & Kunci Jawaban | `npm run validate:content` memverifikasi 10 invariant data & unit test grading (`node:assert/strict`) dengan exit code `0`. |
| **NF5** | Siap Deploy Vercel | Single repo Vite SPA + tepat **1** Vercel Serverless Function (`api/index.ts`), rewrite SPA + `/api/*` di `vercel.json`, hard-refresh pada `/bab/pronouns` tidak 404. |

---

## 3. Audit Kebutuhan: Kontradiksi, Celah & Keputusan Final

Hasil pemeriksaan silang `PRD.md`, `DESIGN.md`, `content/_FORMAT.md`, dan `bab-01..11.md` menemukan **8 poin** yang sudah diputuskan final agar pelaksana tidak ragu:

| No | Temuan / Potensi Konflik | Keputusan Final (Wajib Diikuti) |
|---:|---|---|
| **1** | Permintaan `DATABASE_DESIGN.md` vs Guardrail PRD "TIDAK ADA database" | **Tetap Zero-DB.** `DATABASE_DESIGN.md` menetapkan penyimpanan 2 lapis: modul TypeScript statis di `server/data/chapters/` + `localStorage` via Zustand `persist`. Dilarang pasang DB/ORM. |
| **2** | `ChapterSummarySchema` di PRD belum memuat `lessonIds` | **Tambahkan `lessonIds: string[]`** pada `ChapterSummarySchema` dan `GET /api/chapters` agar halaman `/bab` bisa menghitung status `Sedang dipelajari` secara akurat tanpa fetch ulang 11 bab. |
| **3** | Halaman `/bab/:slug` & `/bab/:slug/latihan` butuh tombol Bab Sebelumnya/Berikutnya saat hard-refresh | **Tambahkan `navigation: { previous, next }`** pada response `GET /api/chapters/:slug` (lihat `API_DOCUMENTATION.md`). |
| **4** | Ambiguitas field `correctAnswer` untuk Pilihan Ganda di PRD | **Dikunci:** Untuk `multiple_choice`, `correctOptionId` = huruf (`"A".."D"`), dan `correctAnswer` = **teks opsi benar** (misal `"He"`). Untuk `essay`, `correctOptionId` tidak ada dan `correctAnswer` = `sampleAnswer`. |
| **5** | Format `**tebal**` juga muncul pada sel tabel non-audio, catatan contoh, dan pembahasan soal | **Terapkan `renderBoldText()`** pada 5 tempat: `ParagraphBlock`, `TipBlock`, sel non-audio `TableBlock`, `ExampleBlock.note`, dan `explanation` pada review kuis. |
| **6** | Rentang versi ambigu (`express` v4 vs v5, `@hookform/resolvers` v3 vs v5) | **Kunci kombinasi stabil:** `express@^4.21.2`, `@types/express@^4.17.21`, `zod@^3.24.2`, `@hookform/resolvers@^3.10.0`. Tetap pakai `app.use('/api', ...)` agar aman untuk Express v4 & v5. |
| **7** | Target tombol `Lanjut` (Mobile Bottom Nav & Hero) + perpindahan sub-materi belum dirinci | Definisikan `getRecommendedChapterSlug()` di `src/lib/progress.ts`: (a) baru pertama datang → `alphabet-greetings`; (b) `lastVisitedSlug` belum lulus → `lastVisitedSlug`; (c) sudah lulus → bab belum lulus pertama sesuai `order`; (d) semua 11 bab lulus → `/bab`. Ganti sub-materi wajib menghentikan audio & scroll ke atas. |
| **8** | Kompatibilitas ESM Node di Vercel (`"type": "module"`) | **Aturan import wajib:** Di `api/`, `server/`, `shared/`, dan `scripts/`, semua import relatif **wajib memakai ekstensi `.js`** (contoh: `import app from '../server/app.js'`). |

---

## 4. Struktur Folder Profesional (Skala Kecil)

Struktur ringan satu `package.json` tanpa over-engineering (tanpa Turborepo, Docker, atau microservices), namun terpisah bersih antar-lapisan:

```text
belajar-inggris/
├── api/                            # KHUSUS Vercel Serverless (WAJIB hanya 1 file!)
│   └── index.ts                    # Export default Express app dari ../server/app.js
├── docs/                           # Seluruh dokumentasi proyek
│   ├── PRD.md
│   ├── DESIGN.md                   # Sistem desain Stitch (Putih & Pink) + token Tailwind
│   ├── DEVELOPMENT_PLAN.md         # Dokumen ini
│   ├── DATABASE_DESIGN.md          # Arsitektur penyimpanan data (Zero-DB) & ERD
│   ├── API_DOCUMENTATION.md        # Kontrak REST API, error codes & smoke tests
│   └── content/                    # Sumber materi 11 bab (read-only)
├── public/
│   └── favicon.svg                 # Favicon vektor (putih & pink)
├── scripts/
│   └── validate-content.ts         # Cek 10 invariant data + unit test grading (tsx)
├── server/                         # Backend Express (routes -> utils -> data)
│   ├── app.ts                      # Express app + middleware + error handler (TANPA listen)
│   ├── local.ts                    # Entry dev lokal (dotenv/config + app.listen)
│   ├── routes/
│   │   └── chapters.ts             # GET /chapters, GET /chapters/:slug, POST /chapters/:slug/check
│   ├── utils/
│   │   └── grading.ts              # normalizeEssayAnswer, toPublicChapter, gradeChapterQuiz
│   └── data/
│       └── chapters/
│           ├── index.ts            # Repository: ALL_CHAPTERS, Map O(1), summary & navigation
│           └── bab-01-*.ts ... bab-11-*.ts
├── shared/
│   └── schemas.ts                  # Single Source of Truth: Skema Zod & TS types
├── src/                            # Frontend React + Vite SPA
│   ├── main.tsx                    # QueryClientProvider + RouterProvider + Toaster
│   ├── router.tsx                  # React Router v7 Data Mode (createBrowserRouter)
│   ├── index.css                   # Tailwind v4 (@import "tailwindcss" + @theme DESIGN.md)
│   ├── lib/
│   │   ├── api.ts                  # Native fetch wrapper + ApiError class
│   │   ├── progress.ts             # Pure helpers: status bab & rekomendasi bab
│   │   └── renderBoldText.tsx      # Parser aman **tebal** -> <strong> (tanpa innerHTML)
│   ├── store/
│   │   └── progressStore.ts        # Zustand store + persist localStorage (safe storage)
│   ├── hooks/
│   │   ├── useChapters.ts          # TanStack Query hooks (useChapters, useChapter, useCheckQuiz)
│   │   └── useSpeech.ts            # Web Speech API hook (en-US, rate, cancel, sanitasi /)
│   ├── components/
│   │   ├── layout/                 # AppLayout.tsx, Navbar.tsx, MobileBottomNav.tsx
│   │   ├── common/                 # Icon.tsx, AudioButton.tsx, ProgressBar.tsx, LoadingState.tsx, ErrorState.tsx
│   │   ├── lesson/                 # BlockRenderer.tsx, ExampleBlock.tsx, FormulaBlock.tsx, TableBlock.tsx, VocabBlock.tsx, TipBlock.tsx
│   │   └── quiz/                   # MultipleChoiceItem.tsx, EssayItem.tsx, QuizResultSummary.tsx
│   └── pages/                      # HomePage.tsx, ChaptersPage.tsx, LessonPage.tsx, QuizPage.tsx, NotFoundPage.tsx
├── .env.example
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

**Batas Ketergantungan Lapisan:**
- `src/` boleh mengimpor `shared/schemas.ts`, **DILARANG** mengimpor apa pun dari `server/` atau `api/`.
- `server/` boleh mengimpor `shared/schemas.ts`, **DILARANG** mengimpor dari `src/`.
- `api/index.ts` hanya mengimpor `../server/app.js`.

---

## 5. Allowlist Dependensi Terkunci (Versi Stabil)

> **DILARANG** memasang paket npm di luar daftar berikut tanpa persetujuan tertulis dari user.

- **Runtime `dependencies` (12 paket):**
  `react@^19.0.0`, `react-dom@^19.0.0`, `react-router@^7.1.5`, `zod@^4.6.7`, `dotenv@^16.4.7`, `react-hook-form@^7.54.2`, `@hookform/resolvers@^5.9.2`, `@tanstack/react-query@^5.66.0`, `zustand@^5.0.3`, `react-hot-toast@^2.5.2`, `tailwindcss@^4.0.0`, `express@^4.21.2`
- **`devDependencies` (16 paket):**
  `typescript@^5.7.2`, `vite@^6.1.0`, `@vitejs/plugin-react@^4.3.4`, `@tailwindcss/vite@^4.0.0`, `@types/react@^19.0.0`, `@types/react-dom@^19.0.0`, `@types/express@^4.17.21`, `@types/node@^22.10.0`, `tsx@^4.19.2`, `concurrently@^9.1.2`, `eslint@^9.19.0`, `@eslint/js@^9.19.0`, `globals@^15.14.0`, `typescript-eslint@^8.22.0`, `eslint-plugin-react-hooks@^5.1.0`, `eslint-plugin-react-refresh@^0.4.18`

---

## 6. Panduan Pengerjaan Step-by-Step by Criteria (`Step 01` – `Step 18`)

---

### TAHAP 1 — Kriteria Gerbang: Fondasi Proyek & Tema Siap Build (`Step 01` – `Step 02`)

#### `Step 01` — Setup Proyek, Allowlist Dependensi & Konfigurasi Vercel
- **Syarat Mulai (Entry Criteria):** Seluruh dokumen perencanaan di `docs/` sudah disetujui user; workspace bersih dari file kredensial.
- **File Output:** `package.json`, `tsconfig.json`, `vite.config.ts`, `eslint.config.js`, `vercel.json`, `.gitignore`, `.env.example`
- **Langkah Berurutan:**
  1. Buat `package.json` dengan `"type": "module"`, 7 scripts persis dari `PRD.md` Bagian 4.3 (`dev`, `dev:client`, `dev:server`, `build`, `preview`, `lint`, `validate:content`), serta tepat 12 `dependencies` dan 16 `devDependencies` dari Bagian 5.
  2. Jalankan `npm install`.
  3. Buat `tsconfig.json` dengan `"strict": true`, `"moduleResolution": "bundler"`, `"noEmit": true`, `"jsx": "react-jsx"`, include `["src", "server", "api", "shared", "scripts", "vite.config.ts"]`.
  4. Buat `vite.config.ts` dengan plugin `react()` + `tailwindcss()`, port `5173`, dan proxy `/api` → `http://localhost:3001`.
  5. Buat `eslint.config.js` (flat config standar Vite React TypeScript).
  6. Buat `vercel.json` dengan `buildCommand: "npm run build"`, `outputDirectory: "dist"`, dan 2 rewrites (`/api/(.*)` → `/api`, `/(.*)` → `/index.html`).
  7. Buat `.gitignore` (`node_modules`, `dist`, `.env`, `.env.*`, `!.env.example`, `.vercel`, `*.log`) dan `.env.example` (`PORT=3001`, `VITE_API_BASE_URL=/api`).
- **Kriteria Lulus (Exit Criteria):**
  - [x] `node_modules` terpasang bersih dan tidak ada satu pun paket di luar allowlist Bagian 5.
  - [x] `.gitignore` mengabaikan `.env`; tidak ada file `.env` atau secret yang dibuat/terlacak Git.
  - [x] `vercel.json` dan `vite.config.ts` sudah sesuai persis.
  - [x] `npx tsc --noEmit` berjalan tanpa error konfigurasi.
- **Verifikasi:** Jalankan `npx tsc --noEmit` dan periksa `package.json`.
- **Gate:** Jangan lanjut ke `Step 02` sebelum semua Exit Criteria `Step 01` tercentang.

---

#### `Step 02` — Setup HTML, Google Fonts, Material Symbols, Favicon & Tema Putih-Pink
- **Syarat Mulai (Entry Criteria):** `Step 01` lulus 100%.
- **File Output:** `index.html`, `public/favicon.svg`, `src/index.css`
- **Langkah Berurutan:**
  1. Buat `index.html` dengan `<html lang="id">`, viewport meta, judul `DasarEnglish — Belajar Bahasa Inggris dari Dasar`, `<link rel="icon" type="image/svg+xml" href="/favicon.svg">`, Google Fonts (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`), dan `Material Symbols Outlined`.
  2. Buat `public/favicon.svg` vektor minimalis bertema putih (`#FFFFFF`) dan pink (`#DB2777` / `#FDF2F8`).
  3. Buat `src/index.css` dengan `@import "tailwindcss";` dan blok `@theme { ... }` persis dari `docs/DESIGN.md` Bagian 8 (disinkronkan dengan Stitch Design System `node_7532509022675231269`), ditambah base styling `body` (`bg-canvas text-ink-900 font-sans antialiased`) dan class `.material-symbols-outlined`.
- **Kriteria Lulus (Exit Criteria):**
  - [x] Seluruh token warna All-Pink & White (`--color-rose-950` `#500724`, `--color-rose-900` `#831843`, `--color-pink-800` `#9D174D`, `--color-pink-600` `#DB2777`, `--color-pink-200` `#FBCFE8`, `--color-pink-100` `#FCE7F3`, `--color-pink-50` `#FDF2F8`, `--color-canvas` `#FFF5F8`, `--color-surface` `#FFFFFF`, semantic colors) persis sama dengan `docs/DESIGN.md` Bagian 8.
  - [x] Nol token warna gelap/hitam/biru lama di `src/index.css`.
  - [x] Ikon dimuat lewat `<link>` Material Symbols (nol paket ikon npm).
- **Verifikasi:** Cek kesesuaian `src/index.css` baris-per-baris dengan `docs/DESIGN.md` Bagian 8.
- **Gate Tahap 1:** Fondasi proyek dan tema siap. Lanjut ke `Step 03`.

---

### TAHAP 2 — Kriteria Gerbang: Data 11 Bab & Grading Engine Tervalidasi 100% (`Step 03` – `Step 07`)

#### `Step 03` — Implementasi Shared Zod Schemas & TypeScript Types
- **Syarat Mulai (Entry Criteria):** Tahap 1 (`Step 01`–`Step 02`) lulus 100%.
- **File Output:** `shared/schemas.ts`
- **Langkah Berurutan:**
  1. Definisikan 7 skema `ContentBlock` (`Heading`, `Paragraph`, `Example`, `Formula`, `Table`, `Vocab`, `Tip`) dan gabungkan dalam `ContentBlockSchema = z.discriminatedUnion('type', [...])`.
  2. Definisikan `LessonSchema` dan `OptionIdSchema` (`A | B | C | D`).
  3. Definisikan skema soal publik (`PublicMultipleChoiceQuestionSchema`, `PublicEssayQuestionSchema`, `PublicQuestionSchema` — **tanpa** `correctOptionId`, `acceptedAnswers`, `sampleAnswer`, `explanation`) dan skema soal server (`ServerMultipleChoiceQuestionSchema`, `ServerEssayQuestionSchema`, `ServerQuestionSchema`).
  4. Definisikan `ChapterSummarySchema` (**WAJIB mencakup `lessonIds: z.array(z.string().min(1)).min(1)`**), `ChapterNavRefSchema`, `ChapterNavigationSchema`, `PublicChapterDetailSchema`, `ChaptersListResponseSchema`, `ChapterDetailResponseSchema`, dan `ServerChapterSchema`.
  5. Definisikan `CheckQuizRequestSchema`, `GradedQuestionResultSchema`, `CheckQuizResponseSchema`, dan `ApiErrorResponseSchema`.
  6. Ekspor semua `type ... = z.infer<typeof ...Schema>`.
- **Kriteria Lulus (Exit Criteria):**
  - [x] Seluruh skema sinkron dengan `docs/DATABASE_DESIGN.md` & `docs/API_DOCUMENTATION.md`.
  - [x] `PublicQuestionSchema` tidak memiliki field sensitif kunci jawaban.
  - [x] `npx tsc --noEmit` lulus dengan 0 error.
- **Verifikasi:** Jalankan `npx tsc --noEmit`.
- **Gate:** Jangan lanjut ke `Step 04` sebelum `shared/schemas.ts` lulus type-check.

---

#### `Step 04` — Transkripsi Materi & Soal Bab 1 – Bab 6
- **Syarat Mulai (Entry Criteria):** `Step 03` lulus 100%.
- **File Output:**
  - `server/data/chapters/bab-01-alphabet-greetings.ts`
  - `server/data/chapters/bab-02-numbers.ts`
  - `server/data/chapters/bab-03-pronouns.ts`
  - `server/data/chapters/bab-04-to-be.ts`
  - `server/data/chapters/bab-05-articles.ts`
  - `server/data/chapters/bab-06-singular-plural.ts`
- **Langkah Berurutan:**
  1. Baca `docs/content/bab-01-alphabet-greetings.md` s.d. `bab-06-singular-plural.md`.
  2. Transkripsikan **apa adanya** (tanpa mengubah kalimat, opsi, atau kunci jawaban) ke masing-masing file `.ts` bertipe `: ServerChapter` (impor tipe dari `../../../shared/schemas.js`).
  3. Pastikan seluruh `audioText` khusus pada Bab 1 (`"letter A"`..`"letter Z"`, `"R, I, N, A. Rina."`) serta `audioColumns` pada tiap tabel tersalin persis.
- **Kriteria Lulus (Exit Criteria):**
  - [x] 6 file bab bertipe `ServerChapter` dengan `order` `1` sampai `6`.
  - [x] Masing-masing bab memiliki 2 `lessons`, 6 soal `multiple_choice` (`q1`–`q6`), 4 soal `essay` (`q7`–`q10`), dan minimal 1 `sources`.
  - [x] `npx tsc --noEmit` lulus dengan 0 error.
- **Verifikasi:** Jalankan `npx tsc --noEmit`.
- **Gate:** Jangan lanjut ke `Step 05` sebelum Bab 1–6 bebas error tipe.

---

#### `Step 05` — Transkripsi Materi & Soal Bab 7 – Bab 11 + Repository Index
- **Syarat Mulai (Entry Criteria):** `Step 04` lulus 100%.
- **File Output:**
  - `server/data/chapters/bab-07-demonstratives.ts`
  - `server/data/chapters/bab-08-simple-present.ts`
  - `server/data/chapters/bab-09-present-continuous.ts`
  - `server/data/chapters/bab-10-simple-past.ts`
  - `server/data/chapters/bab-11-simple-future.ts`
  - `server/data/chapters/index.ts`
- **Langkah Berurutan:**
  1. Transkripsikan `docs/content/bab-07-demonstratives.md` s.d. `bab-11-simple-future.md` apa adanya ke 5 file `.ts` bertipe `: ServerChapter` (import pakai ekstensi `.js`).
  2. Pastikan pada Bab 10, contoh `"I read that book yesterday."` menyertakan `audioText: "I red that book yesterday."`.
  3. Buat `server/data/chapters/index.ts` yang mengekspor:
     - `ALL_CHAPTERS: readonly ServerChapter[]` (terurut `order: 1..11`).
     - `CHAPTER_BY_SLUG: ReadonlyMap<string, ServerChapter>` untuk lookup $O(1)$.
     - `getAllChapterSummaries()` (menyertakan `lessonCount`, `lessonIds`, `questionCount`).
     - `getServerChapterBySlug(slug)`.
     - `getChapterNavigation(slug)` (`{ previous, next }`).
- **Kriteria Lulus (Exit Criteria):**
  - [x] `ALL_CHAPTERS` memuat tepat 11 bab (`order: 1..11`).
  - [x] Semua import relatif di folder `server/data/chapters/` menggunakan ekstensi `.js`.
  - [x] `npx tsc --noEmit` lulus dengan 0 error.
- **Verifikasi:** Jalankan `npx tsc --noEmit`.
- **Gate:** Jangan lanjut ke `Step 06` sebelum seluruh 11 bab & repository terindeks bersih.

---

#### `Step 06` — Implementasi Grading Engine, Normalisasi Essay & Public Serializer
- **Syarat Mulai (Entry Criteria):** `Step 05` lulus 100%.
- **File Output:** `server/utils/grading.ts`
- **Langkah Berurutan:**
  1. Tulis `normalizeEssayAnswer(raw: string): string` persis sesuai `PRD.md` Bagian 7 (pertahankan apostrof `'` dan tanda hubung `-`, ubah `‘’\`´` ke `'`, hapus `[.,!?;:"()]`, lower-case, rapikan spasi).
  2. Tulis `toPublicChapter(chapter: ServerChapter): PublicChapterDetail` yang memproyeksikan field publik dan membuang `correctOptionId`, `acceptedAnswers`, `sampleAnswer`, dan `explanation` dari seluruh `exercises`.
  3. Tulis `gradeChapterQuiz(chapter: ServerChapter, answers: Record<string, string>): CheckQuizResponse` sesuai aturan `API_DOCUMENTATION.md` Bagian 4.4 (`correctOptionId` + teks opsi untuk PG; `sampleAnswer` untuk Essay; `passed = percentage >= 70`; soal kosong dianggap salah).
- **Kriteria Lulus (Exit Criteria):**
  - [x] Seluruh fungsi pure (tanpa side-effect / I/O), bertipe ketat, dan import memakai `.js`.
  - [x] `npx tsc --noEmit` lulus dengan 0 error.
- **Verifikasi:** Jalankan `npx tsc --noEmit`.
- **Gate:** Jangan lanjut ke `Step 07` sebelum `grading.ts` lulus type-check.

---

#### `Step 07` — Buat & Jalankan Script Validasi 10 Invariant & Unit Test Grading
- **Syarat Mulai (Entry Criteria):** `Step 06` lulus 100%.
- **File Output:** `scripts/validate-content.ts`
- **Langkah Berurutan:**
  1. Implementasikan pemeriksaan seluruh **10 invariant** dari `docs/DATABASE_DESIGN.md` Bagian 6 menggunakan `node:assert/strict`.
  2. Tambahkan minimal 10 unit test `normalizeEssayAnswer` & `gradeChapterQuiz` (termasuk `"it's"` ≠ `"its"`, `"They’re teachers!"`, skor 10/10 lulus, 7/10 lulus batas bawah, 6/10 tidak lulus, jawaban kosong, key soal asing, PG huruf kecil `"c"`).
  3. Jalankan `npm run validate:content`.
- **Kriteria Lulus (Exit Criteria):**
  - [x] `npm run validate:content` lulus dengan **exit code `0`** tanpa satu pun assertion gagal.
  - [x] Audit anti-kebocoran kunci jawaban mengonfirmasi output `toPublicChapter()` bebas `correctOptionId`, `acceptedAnswers`, `sampleAnswer`, dan `explanation`.
- **Verifikasi:** `npm run validate:content` → keluar pesan sukses dan exit code 0.
- **Gate Tahap 2:** Data 11 bab & grading engine tervalidasi 100%. Lanjut ke `Step 08`.

---

### TAHAP 3 — Kriteria Gerbang: Backend REST API Lulus 8 Smoke Test (`Step 08`)

#### `Step 08` — Implementasi Express API, Error Middleware, Local Dev & Vercel Entry
- **Syarat Mulai (Entry Criteria):** Tahap 2 (`Step 07`) lulus 100%.
- **File Output:** `server/routes/chapters.ts`, `server/app.ts`, `server/local.ts`, `api/index.ts`
- **Langkah Berurutan:**
  1. Buat `server/routes/chapters.ts` untuk `GET /` (`getAllChapterSummaries`), `GET /:slug` (`toPublicChapter` + `getChapterNavigation`), dan `POST /:slug/check` (`CheckQuizRequestSchema.safeParse` + `gradeChapterQuiz`), lengkap dengan header `Cache-Control` sesuai `docs/API_DOCUMENTATION.md` Bagian 1.
  2. Buat `server/app.ts`: `app.disable('x-powered-by')`, `app.use(express.json({ limit: '50kb' }))`, `GET /api/health`, mount `/api/chapters`, 404 fallback `app.use('/api', ...)` (**bukan** `'/api/*'`), dan error middleware 4-argumen (`INVALID_JSON`, `PAYLOAD_TOO_LARGE`, `INTERNAL_SERVER_ERROR` tanpa stack trace). **Jangan** panggil `app.listen()`.
  3. Buat `server/local.ts` (`import 'dotenv/config';` + `app.listen(PORT)`).
  4. Buat `api/index.ts` sebagai **satu-satunya** file di folder `api/` (`import app from '../server/app.js'; export default app;`).
  5. Jalankan `npm run dev:server` dan uji seluruh 8 smoke test di `docs/API_DOCUMENTATION.md` Bagian 6.
- **Kriteria Lulus (Exit Criteria):**
  - [x] Folder `api/` hanya berisi tepat 1 file (`api/index.ts`).
  - [x] Seluruh 8 checklist smoke test pada `docs/API_DOCUMENTATION.md` Bagian 6 lulus (`200`, `400 VALIDATION_ERROR`, `400 INVALID_JSON`, `404 CHAPTER_NOT_FOUND`, `404 NOT_FOUND`, nol kebocoran kunci jawaban).
  - [x] `npx tsc --noEmit` lulus dengan 0 error.
- **Verifikasi:** Jalankan `npm run dev:server` lalu eksekusi perintah uji PowerShell/`curl` dari `docs/API_DOCUMENTATION.md`.
- **Gate Tahap 3:** Backend API stabil dan terverifikasi. Lanjut ke `Step 09`.

---

### TAHAP 4 — Kriteria Gerbang: Fondasi Frontend Aktif & Responsif (`Step 09` – `Step 12`)

#### `Step 09` — Implementasi Zustand Progress Store & Pure Progress Helpers
- **Syarat Mulai (Entry Criteria):** Tahap 3 (`Step 08`) lulus 100%.
- **File Output:** `src/store/progressStore.ts`, `src/lib/progress.ts`
- **Langkah Berurutan:**
  1. Buat `src/store/progressStore.ts` dengan Zustand `persist` (`name: 'dasarenglish-progress-v1'`, `version: 1`, `partialize` hanya 4 field data, wrapper `localStorage` ber-`try/catch` agar tidak crash saat private browsing/storage diblokir, dan fungsi `migrate`).
  2. Implementasikan aksi `markLessonComplete` (deduplikasi), `recordQuizResult` (`attempts + 1`, `bestScore` hanya naik, `passed` monotonic `prev.passed || newPercentage >= 70`), `setSpeechRate`, `setLastVisitedSlug`, dan `resetProgress`.
  3. Buat `src/lib/progress.ts` dengan fungsi murni: `getChapterStatus`, `getCompletedLessonCount`, `getOverallProgress`, dan `getRecommendedChapterSlug` (sesuai aturan Bagian 3 Temuan #7).
- **Kriteria Lulus (Exit Criteria):**
  - [x] State dan seluruh helper bertipe ketat tanpa `any`.
  - [x] `npx tsc --noEmit` lulus dengan 0 error.
- **Verifikasi:** Jalankan `npx tsc --noEmit`.
- **Gate:** Jangan lanjut ke `Step 10` sebelum store & helpers lulus type-check.

---

#### `Step 10` — Implementasi Web Speech API Hook, `Icon` & `AudioButton`
- **Syarat Mulai (Entry Criteria):** `Step 09` lulus 100%.
- **File Output:** `src/hooks/useSpeech.ts`, `src/components/common/Icon.tsx`, `src/components/common/AudioButton.tsx`
- **Langkah Berurutan:**
  1. Buat `src/hooks/useSpeech.ts`: baca `speechRate` dari Zustand, pilih voice `en-US` (termasuk listener `voiceschanged`), panggil `speechSynthesis.cancel()` sebelum memutar, sanitasi `/` menjadi `, `, kelola `speakingId` bersama agar hanya satu tombol aktif dalam satu waktu, cleanup `cancel()` saat unmount, dan fallback `toast.error` bila browser tidak mendukung.
  2. Buat `src/components/common/Icon.tsx` wrapper `<span className="material-symbols-outlined ...">` dengan `aria-hidden="true"`.
  3. Buat `src/components/common/AudioButton.tsx` bergaya Putih & Pink sesuai `DESIGN.md` Bagian 7 (idle `#FDF2F8` + `#DB2777` border `#FBCFE8`; aktif solid rose pink `#DB2777` + `#FFFFFF` + ikon `stop_circle`; ukuran default `min-h-[44px] min-w-[44px]` dan compact untuk sel tabel `min-h-[36px] min-w-[36px]`).
- **Kriteria Lulus (Exit Criteria):**
  - [x] Semua komponen & hook lulus `npx tsc --noEmit`.
  - [x] Sanitasi `/` dan `speechSynthesis.cancel()` terpasang jelas di `useSpeech.ts`.
  - [x] Tombol memiliki `type="button"` (tidak memicu submit form) dan `aria-label` deskriptif.
- **Verifikasi:** Jalankan `npx tsc --noEmit`.
- **Gate:** Jangan lanjut ke `Step 11` sebelum modul suara siap.

---

#### `Step 11` — Implementasi API Client, TanStack Query Hooks & Safe Bold Parser
- **Syarat Mulai (Entry Criteria):** `Step 10` lulus 100%.
- **File Output:** `src/lib/api.ts`, `src/hooks/useChapters.ts`, `src/lib/renderBoldText.tsx`
- **Langkah Berurutan:**
  1. Buat `src/lib/api.ts` dengan kelas `ApiError(status, code, message)` dan 3 fungsi native `fetch`: `getChapters()`, `getChapterBySlug(slug)`, `checkChapterQuiz(slug, answers)` mengarah ke `import.meta.env.VITE_API_BASE_URL || '/api'`.
  2. Buat `src/hooks/useChapters.ts` berisi `useChapters()`, `useChapter(slug)`, dan `useCheckQuiz(slug)` (otomatis memanggil `recordQuizResult` dan `toast` pada `onSuccess`/`onError`) sesuai `API_DOCUMENTATION.md` Bagian 5.2.
  3. Buat `src/lib/renderBoldText.tsx` yang memecah pola `**teks**` menjadi array elemen React `<strong>` tanpa `dangerouslySetInnerHTML`.
- **Kriteria Lulus (Exit Criteria):**
  - [x] Nol import dari `server/` atau `api/` di seluruh folder `src/`.
  - [x] Nol penggunaan `dangerouslySetInnerHTML`.
  - [x] `npx tsc --noEmit` lulus dengan 0 error.
- **Verifikasi:** Jalankan `npx tsc --noEmit`.
- **Gate:** Jangan lanjut ke `Step 12` sebelum lapisan data frontend lulus type-check.

---

#### `Step 12` — Implementasi Global Layout Shell, Common UI & React Router v7
- **Syarat Mulai (Entry Criteria):** `Step 11` lulus 100%.
- **File Output:**
  - `src/components/layout/Navbar.tsx`
  - `src/components/layout/MobileBottomNav.tsx`
  - `src/components/layout/AppLayout.tsx`
  - `src/components/common/ProgressBar.tsx`
  - `src/components/common/LoadingState.tsx`
  - `src/components/common/ErrorState.tsx`
  - `src/pages/NotFoundPage.tsx`
  - `src/router.tsx`, `src/main.tsx`
  - *(Placeholder ringan sementara di `HomePage`, `ChaptersPage`, `LessonPage`, `QuizPage` agar app langsung bisa di-run & diuji sebelum diisi penuh pada `Step 13`–`17`)*
- **Langkah Berurutan:**
  1. Bangun `ProgressBar`, `LoadingState`, `ErrorState`, dan `NotFoundPage` (mengacu Stitch 404 Desktop `node_7259636928166051430` & Mobile `node_14259091120737470702`) dengan tema Putih & Pink.
  2. Bangun `Navbar`: sticky top pastel-pink/putih (`border-b border-border`), logo `DasarEnglish` (`#500724` + aksen `#DB2777`), link desktop `Beranda` & `Daftar Bab`, dan toggle pill kecepatan suara `1.0x | 0.75x`.
  3. Bangun `MobileBottomNav` (`md:hidden`, fixed bottom putih `#FFFFFF`, 3 tab: `Beranda`, `Bab`, `Lanjut` menuju `getRecommendedChapterSlug`).
  4. Bangun `AppLayout`: `Navbar` + `<main className="pb-20 md:pb-0">` + `<Outlet />` + footer ringan + `MobileBottomNav`. Hentikan suara (`speechSynthesis?.cancel()`) & scroll ke atas setiap `pathname` berubah.
  5. Bangun `src/router.tsx` (React Router v7: `createBrowserRouter` dari `"react-router"`) dengan 5 rute (`/`, `/bab`, `/bab/:slug`, `/bab/:slug/latihan`, `*`).
  6. Bangun `src/main.tsx` (`RouterProvider` dari `"react-router/dom"` di dalam `<QueryClientProvider>` + `<Toaster position="top-center" />`).
- **Kriteria Lulus (Exit Criteria):**
  - [x] `npm run dev` menjalankan API (port 3001) + WEB (port 5173) bersamaan tanpa error.
  - [x] Semua 5 rute dapat dinavigasi tanpa reload; rute tak dikenal merender `NotFoundPage`.
  - [x] Toggle `1.0x | 0.75x` di Navbar tersimpan di `localStorage` saat halaman di-refresh.
  - [x] Di viewport `375px` tampil Mobile Bottom Nav; di `1440px` tampil link desktop di Navbar.
- **Verifikasi:** Jalankan `npm run dev` dan uji di browser pada `375px` & `1440px`.
- **Gate Tahap 4:** Shell aplikasi, navigasi, audio, dan API terhubung aktif. Lanjut ke `Step 13`.

---

### TAHAP 5 — Kriteria Gerbang: Seluruh Halaman Berfungsi End-to-End (`Step 13` – `Step 17`)

#### `Step 13` — Implementasi Halaman Beranda (`/`)
- **Syarat Mulai (Entry Criteria):** Tahap 4 (`Step 12`) lulus 100%.
- **Referensi Stitch:** Desktop `node_5992300751186502452` · Mobile `node_7936424308535325881`
- **File Output:** `src/pages/HomePage.tsx`
- **Langkah Berurutan:**
  1. Implementasikan Hero soft-blush putih (`#FDF2F8` → `#FFFFFF`), headline tegas dengan highlight rose pink `#DB2777`, tombol CTA utama `Mulai Belajar Sekarang` / `Lanjutkan Bab X`, dan kartu progres putih (`X dari 11 Bab Lulus` + `ProgressBar`).
  2. Implementasikan 3 kartu keunggulan (11 Bab Terstruktur, Contoh Suara `en-US`, Latihan PG & Essay).
  3. Implementasikan pratinjau 3 bab pertama dari `useChapters()` beserta tautan `"Lihat Semua 11 Bab"` ke `/bab`.
  4. Tangani state `isLoading` (`LoadingState`) dan `isError` (`ErrorState` + tombol `refetch`).
- **Kriteria Lulus (Exit Criteria):**
  - [x] Beranda tampil rapi tanpa overflow di `375px`, `768px`, dan `1440px`.
  - [x] Saat progres kosong, tombol CTA mengarah ke `/bab/alphabet-greetings`.
  - [x] `npx tsc --noEmit` lulus dengan 0 error.
- **Verifikasi:** Buka `http://localhost:5173/` pada viewport mobile & desktop.
- **Gate:** Jangan lanjut ke `Step 14` sebelum Beranda lolos uji responsif.

---

#### `Step 14` — Implementasi Halaman Daftar Bab (`/bab`) + Filter & Reset Progres
- **Syarat Mulai (Entry Criteria):** `Step 13` lulus 100%.
- **Referensi Stitch:** Desktop `node_11121505793559181829` · Mobile `node_2658862908573601839`
- **File Output:** `src/pages/ChaptersPage.tsx`
- **Langkah Berurutan:**
  1. Tampilkan kartu progres keseluruhan (`X / 11 Bab Lulus`, persentase, `ProgressBar` rose pink) + tombol `Reset Progres` yang meminta konfirmasi sebelum memanggil `resetProgress()` + `toast.success(...)`.
  2. Tambahkan 3 filter pill (`Semua (11)`, `Belum Selesai`, `Lulus`) dengan pill aktif rose pink `#DB2777` teks putih.
  3. Render grid responsif 11 kartu bab (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`) lengkap dengan badge `Bab 01..11`, status (`Lulus XX%`, `Sedang dipelajari`, `Belum dimulai`), judul Indonesia, subjudul Inggris pink, deskripsi, dan metadata (`X/Y materi · 10 soal · ZZ mnt`).
  4. Tambahkan empty state ramah jika hasil filter kosong (misal tab `Lulus` saat belum ada bab lulus).
- **Kriteria Lulus (Exit Criteria):**
  - [x] Semua 11 bab tampil berurutan `01` s.d. `11` dan dapat diklik menuju `/bab/:slug`.
  - [x] Ketiga filter bekerja akurat; tombol `Reset Progres` meminta konfirmasi dan tidak menghapus data bila dibatalkan.
  - [x] Nol horizontal overflow pada `375px` dan `1440px`.
- **Verifikasi:** Uji seluruh filter dan tombol reset di `http://localhost:5173/bab`.
- **Gate:** Jangan lanjut ke `Step 15` sebelum halaman Daftar Bab lulus uji.

---

#### `Step 15` — Implementasi 7 Komponen Blok Materi (`src/components/lesson/*`)
- **Syarat Mulai (Entry Criteria):** `Step 14` lulus 100%.
- **File Output:**
  - `src/components/lesson/ExampleBlock.tsx`
  - `src/components/lesson/FormulaBlock.tsx`
  - `src/components/lesson/TableBlock.tsx`
  - `src/components/lesson/VocabBlock.tsx`
  - `src/components/lesson/TipBlock.tsx`
  - `src/components/lesson/BlockRenderer.tsx`
- **Langkah Berurutan:**
  1. Bangun `ExampleBlock` (kartu putih, garis kiri pink `4px`, `AudioButton`, EN, ID, `note` dengan `renderBoldText`).
  2. Bangun `FormulaBlock` (kartu soft-blush `#FDF2F8` border `#FBCFE8`, badge rose pink, box pola monospace putih, daftar contoh putih dengan `AudioButton`).
  3. Bangun `TableBlock` (`overflow-x-auto`, header `#FCE7F3` teks `#9D174D`, tombol suara compact di kolom `audioColumns` kecuali `""` / `"-"`, sel non-audio memakai `renderBoldText`).
  4. Bangun `VocabBlock` (grid responsif otomatis 4 kolom untuk alfabet/angka >= 20 item, 3 kolom untuk lainnya + `AudioButton`).
  5. Bangun `TipBlock` (varian `info` blush pink `#FDF2F8` & `warning` amber `#FFFBEB` + `renderBoldText`).
  6. Bangun `BlockRenderer` yang merender `heading`, `paragraph` (dengan `renderBoldText`), dan men-dispatch 5 komponen di atas dengan `speechId` unik per blok.
- **Kriteria Lulus (Exit Criteria):**
  - [x] Semua 7 tipe blok ditangani exhaustive oleh TypeScript (tidak ada blok yang terlewat).
  - [x] Sel `"-"` di tabel tidak merender tombol suara.
  - [x] `npx tsc --noEmit` lulus dengan 0 error.
- **Verifikasi:** Jalankan `npx tsc --noEmit`.
- **Gate:** Jangan lanjut ke `Step 16` sebelum semua blok materi bebas error tipe.

---

#### `Step 16` — Implementasi Halaman Materi Bab (`/bab/:slug`)
- **Syarat Mulai (Entry Criteria):** `Step 15` lulus 100%.
- **Referensi Stitch:** Desktop `node_256663266932731085` · Mobile `node_17747507881100922012`
- **File Output:** `src/pages/LessonPage.tsx`
- **Langkah Berurutan:**
  1. Fetch detail bab dengan `useChapter(slug)`; catat `setLastVisitedSlug(slug)` via `useEffect`; tampilkan `NotFoundPage` bila API mengembalikan `404`.
  2. Sinkronkan sub-materi aktif dengan search param `?materi=<lessonId>` (default `lessons[0].id`). Setiap pindah sub-materi: hentikan suara (`speechSynthesis?.cancel()`) dan scroll ke atas.
  3. Terapkan layout 2 kolom di desktop (`>= 1024px`: sidebar kiri sticky `w-72` + konten kanan `max-w-3xl`) dan pill horizontal scrollable di mobile (`< 1024px`).
  4. Render seluruh blok materi via `BlockRenderer`, tombol `"Tandai Materi Selesai"`, tombol `"Lanjut ke Materi Berikutnya"` (otomatis menandai selesai) atau CTA rose pink `"Mulai Latihan Bab X"`, daftar sumber referensi (`sources`), dan tombol `Bab Sebelumnya` / `Bab Berikutnya` dari `data.navigation`.
- **Kriteria Lulus (Exit Criteria):**
  - [x] Seluruh 11 bab dapat dibuka tanpa error dan tanpa karakter `**` mentah yang bocor di layar.
  - [x] Tombol suara bekerja pada contoh kalimat, rumus, tabel berbahasa Inggris, dan kosakata (termasuk alfabet Bab 1 `"letter A"` dan Bab 10 `"I read that book yesterday."`).
  - [x] Tabel lebar di layar `375px` hanya scroll di dalam kotaknya sendiri (nol overflow halaman).
  - [x] Menandai materi selesai memperbarui status `Sedang dipelajari` pada `/bab` dan bertahan saat refresh.
- **Verifikasi:** Buka Bab 1, Bab 3, Bab 4, Bab 6, Bab 10, dan Bab 11 di browser (`375px` & `1440px`) dan uji tombol suara.
- **Gate:** Jangan lanjut ke `Step 17` sebelum seluruh pengalaman membaca materi terverifikasi.

---

#### `Step 17` — Implementasi Halaman Latihan Kuis (`/bab/:slug/latihan`)
- **Syarat Mulai (Entry Criteria):** `Step 16` lulus 100%.
- **Referensi Stitch:** Desktop `node_13695289765074137559` · Mobile `node_4075378763126374829`
- **File Output:**
  - `src/components/quiz/MultipleChoiceItem.tsx`
  - `src/components/quiz/EssayItem.tsx`
  - `src/components/quiz/QuizResultSummary.tsx`
  - `src/pages/QuizPage.tsx`
- **Langkah Berurutan:**
  1. Bangun `MultipleChoiceItem` (4 kartu radio `min-h-[48px]`, terpilih border `#DB2777` + fill `#FDF2F8`; setelah dinilai menampilkan badge `check_circle` + `"Benar"` hijau atau `cancel` + `"Salah"` merah + pembahasan `renderBoldText`).
  2. Bangun `EssayItem` (`<input type="text">` font `text-base` `16px`, tinggi `h-12`, pesan error validasi merah berikon; setelah dinilai menampilkan status benar/salah + contoh jawaban + pembahasan `renderBoldText`).
  3. Bangun `QuizResultSummary` (banner skor `X / 10 (XX%)`, status `Lulus!` / `Perlu Latihan Lagi`, tombol `Coba Lagi`, `Kembali ke Materi`, dan `Lanjut ke Bab Berikutnya` bila `navigation.next` ada).
  4. Bangun `QuizPage`: buat skema Zod dinamis dari `chapter.exercises`, hubungkan `react-hook-form` + `zodResolver`, tangani `onInvalid` (`toast.error` + auto-scroll ke soal kosong pertama), submit via `useCheckQuiz(slug)`, kunci input saat hasil tampil, dan reset penuh saat `"Coba Lagi"` diklik.
- **Kriteria Lulus (Exit Criteria):**
  - [x] Submit dengan soal kosong memunculkan pesan error tepat di bawah soal kosong, scroll otomatis, dan toast tanpa mengirim request API.
  - [x] Submit 10 jawaban memanggil `POST /api/chapters/:slug/check`, menampilkan skor & pembahasan, menyimpan skor terbaik ke `localStorage`, dan memperbarui status bab di `/bab` & `/`.
  - [x] Essay menerima variasi kapitalisasi, tanda baca, dan apostrof miring `’` (misal `"They’re teachers!"`), tetapi tetap menolak jawaban salah (`its` vs `it's`).
  - [x] Cek Network DevTools: `GET /api/chapters/:slug` bebas kunci jawaban; kunci jawaban hanya muncul pada response `POST .../check`.
- **Verifikasi:** Uji lengkap kuis Bab 3 (`pronouns`) dan Bab 10 (`simple-past`) dengan skenario kosong, < 70%, >= 70%, dan Coba Lagi.
- **Gate Tahap 5:** Seluruh fitur utama end-to-end berfungsi penuh. Lanjut ke `Step 18`.

---

### TAHAP 6 — Kriteria Gerbang: Lulus QA Responsif, Audit Keamanan & Live Vercel (`Step 18`)

#### `Step 18` — QA Responsif, Audit Keamanan/Kredensial, Build & Deploy Vercel
- **Syarat Mulai (Entry Criteria):** Tahap 5 (`Step 13`–`Step 17`) lulus 100%.
- **File Output:** Perbaikan kecil (bugfix/polish) bila ditemukan saat QA; tidak ada fitur atau library baru.
- **Langkah Berurutan:**
  1. Jalankan gerbang kualitas otomatis berurutan:
     - `npm run validate:content`
     - `npm run lint`
     - `npm run build`
  2. Uji seluruh rute (`/`, `/bab`, `/bab/alphabet-greetings`, `/bab/to-be`, `/bab/pronouns/latihan`, `/rute-salah`) pada 3 viewport (`375x812`, `768x1024`, `1440x900`) dan pastikan `document.documentElement.scrollWidth <= window.innerWidth` di setiap halaman.
  3. Audit keamanan & kredensial: cek `git status` (nol `.env`), grep codebase untuk `API_KEY`, `SECRET`, `PASSWORD`, `TOKEN`, `dangerouslySetInnerHTML`, dan pastikan `package.json` cocok 100% dengan allowlist Bagian 5.
  4. Deploy ke Vercel dan uji langsung di URL produksi: `GET /api/health`, `GET /api/chapters`, hard-refresh di `/bab/pronouns` dan `/bab/pronouns/latihan`, submit kuis, serta pemutaran suara.
- **Kriteria Lulus (Exit Criteria / Definition of Done Proyek):**
  - [x] `npm run validate:content`, `npm run lint`, dan `npm run build` semuanya exit code `0`.
  - [x] Nol horizontal overflow di mobile (`375px`), tablet (`768px`), dan desktop (`1440px`); nol error di console browser.
  - [x] Nol kredensial/secret atau file `.env` yang ter-commit.
  - [ ] Website live di Vercel; seluruh endpoint `/api/*` dan hard-refresh rute SPA bekerja tanpa 404.
  - [ ] Seluruh checklist penerimaan akhir di `docs/PRD.md` Bagian 13 tercentang.
- **Verifikasi:** Jalankan ketiga script npm + smoke test langsung di URL Vercel produksi.

---

## 7. Aturan Kerja untuk Programmer Junior & AI Model

1. **Satu Step Selesai Penuh → Verifikasi → Centang Tabel Bagian 1 → Baru Lanjut:** Jangan pernah mengerjakan dua step sekaligus atau melompat ke step berikutnya jika ada satu pun Exit Criteria yang belum hijau.
2. **Hentikan & Tanya User Jika:**
   - Merasa membutuhkan library npm di luar Bagian 5.
   - Menemukan kejanggalan materi/kunci jawaban di `docs/content/`.
   - User mengunggah desain final dari Google Stitch yang mengubah struktur/warna di luar `docs/DESIGN.md`.
3. **Commit per Tahap (Stage Gate):** Lakukan `git status` lalu commit bersih setiap selesai satu Tahap (`Tahap 1` s.d. `Tahap 6`) agar mudah di-review dan di-rollback bila perlu.
