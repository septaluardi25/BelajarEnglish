# Product Requirements Document (PRD)
# Learn English — Website Belajar Bahasa Inggris dari Dasar

> **Catatan Rebrand:** Nama tampilan produk diperbarui menjadi **Learn English** *(sebelumnya DasarEnglish / Polkadot)* dengan tema **Biru Soft Pastel & Putih Bersih**. Kunci `localStorage` (`dasarenglish-progress-v1`) tetap dipertahankan demi kompatibilitas progres pengguna lama.

| Atribut | Detail |
|---|---|
| **Versi Dokumen** | 1.6 |
| **Target Pembaca** | Junior Frontend/Backend Engineer & AI Coding Assistant |
| **Platform** | Web Desktop & Mobile (Responsive SPA — **tidak ada** aplikasi native) |
| **Bahasa Pengantar** | Bahasa Indonesia (penjelasan & UI), Bahasa Inggris `en-US` (contoh & audio) |
| **Tech Stack** | React (Vite) + TypeScript + Express + Tailwind CSS v4 |
| **Deployment** | Vercel (Static SPA + 1 Express Serverless Function) |
| **Desain UI** | Tata letak berbasis Stitch Project [`10679428808495692988`](https://stitch.google.com/projects/10679428808495692988) dengan tema **Biru Soft Pastel & Putih Bersih** (lihat [DESIGN.md](./DESIGN.md)) |
| **Sumber Materi** | 30 file bab TypeScript di `server/data/chapters/<slug>.ts` (format di [docs/content/_FORMAT.md](./content/_FORMAT.md)) & 85 kata kerja di `server/data/verbs.ts` |

---

## 1. Aturan Keras (Guardrails) — WAJIB DIBACA PERTAMA

Setiap developer atau AI model yang mengerjakan proyek ini **wajib** mematuhi aturan di bawah tanpa pengecualian:

1. **DILARANG menambah library di luar daftar resmi (Bagian 3).** Jika merasa membutuhkan paket baru (misalnya `axios`, `cors`, `lucide-react`, `vitest`, `clsx`, dll.), **BERHENTI** dan tanyakan persetujuan user terlebih dahulu.
2. **TIDAK ADA database.** Semua data materi dan soal disimpan sebagai file TypeScript statis di sisi server (`server/data/chapters/`). Progres belajar pengguna disimpan di `localStorage` browser melalui Zustand `persist`. Tidak ada fitur login/registrasi.
3. **TIDAK ADA kredensial yang di-upload.** Proyek ini tidak memakai API key, token rahasia, atau password apa pun. File `.env` wajib ada di `.gitignore`. Hanya `.env.example` (berisi variabel non-rahasia seperti `PORT=3001`) yang boleh di-commit ke Git.
4. **DILARANG mengarang materi atau kunci jawaban sendiri.** Salin materi, soal, opsi, kunci jawaban, dan penjelasan **apa adanya** dari file `docs/content/bab-01-*.md` sampai `bab-11-*.md`. Jika menemukan keraguan, laporkan ke user.
5. **Kunci jawaban TIDAK BOLEH dikirim ke browser** sebelum pengguna menekan tombol kumpulkan jawaban. Endpoint `GET /api/chapters/:slug` wajib membuang `correctOptionId` dan `acceptedAnswers`.
6. **DILARANG memakai `dangerouslySetInnerHTML`.** Format `**tebal**` pada teks materi wajib dirender menggunakan helper React yang aman (memecah string menjadi elemen `<strong>`).
7. **Tampilan Desktop dan Mobile harus rapi.** Tidak boleh ada horizontal scroll di halaman utama (kecuali wrapper tabel `overflow-x-auto`), semua tombol interaktif minimal `44x44px` di mobile, dan input teks minimal `16px`.

---

## 2. Ringkasan Produk & Kurikulum

### 2.1 Tujuan Produk
Membangun website pembelajaran Bahasa Inggris tingkat dasar hingga menengah awal (CEFR A0 → B1 Bridge) untuk **remaja dan dewasa pemula** penutur Bahasa Indonesia. Pengguna dapat membaca materi terstruktur per bab, mendengarkan pelafalan langsung di browser (tanpa biaya/API key), dan mengerjakan latihan pilihan ganda dengan penilaian otomatis dan pembahasan lengkap.

### 2.2 Alur Pengguna Utama
1. Pengguna membuka **Beranda (`/`)**, melihat pengantar singkat, ringkasan progres (jika sudah pernah belajar), dan tombol **"Mulai Belajar"** atau **"Lanjutkan Bab X"**.
2. Pengguna membuka **Daftar Bab (`/bab`)**, melihat 30 bab berurutan beserta status (`Belum dimulai`, `Sedang dipelajari`, `Lulus` jika nilai kuis ≥ 70%), pencarian topik, dan filter 5 Fase Belajar, lalu memilih bab.
3. Di **Halaman Materi (`/bab/:slug`)**, pengguna membaca sub-materi (misal Materi 4.1, Materi 4.2), memutar suara contoh kalimat/tabel/kosakata dengan pilihan kecepatan `Normal (1.0x)` atau `Pelan (0.75x)`, dan menandai materi selesai.
4. Di **Halaman Latihan (`/bab/:slug/latihan`)**, pengguna menjawab **10 soal Pilihan Ganda** (seluruh 300 soal latihan menggunakan format Pilihan Ganda `A/B/C/D` untuk pengalaman belajar yang cepat & ramah pemula) lalu klik **"Periksa Jawaban"**.
5. Frontend mengirim jawaban ke Express (`POST /api/chapters/:slug/check`). Server menilai dan mengembalikan skor, status lulus/belum, jawaban benar/contoh jawaban, serta pembahasan tiap soal.
6. Frontend menampilkan skor, menyorot benar/salah tiap soal, menyimpan skor terbaik ke `localStorage` (Zustand), dan menampilkan toast notifikasi (`react-hot-toast`).
7. Pengguna juga dapat membuka **Kamus Verb 1, 2, 3 (`/kamus-verb`)** untuk mencari, memfilter (`Irregular` dengan pola `AAA/ABB/ABC/ABA` dan `Regular`), dengan progressive loading (`20` kata kerja awal + `"Tampilkan 20 Berikutnya"` / `"Tampilkan Semua"`), serta mendengarkan pelafalan `en-US` untuk **85 kata kerja dasar** beserta contoh kalimatnya.

### 2.3 Daftar 30 Bab (Kurikulum Versi 1.5 — Urutan Runtut CEFR A0 → A1 → A2 → B1 Bridge)

| No | `id` & `slug` | Judul Bab | Judul Inggris | Estimasi | Fase Belajar |
|---:|---|---|---|---:|---|
| 1 | `alphabet-greetings` | Alfabet & Salam | Alphabet & Greetings | 20 mnt | Fase 1: Fondasi Dasar |
| 2 | `numbers` | Angka | Numbers | 20 mnt | Fase 1: Fondasi Dasar |
| 3 | `time-dates` | Waktu, Hari, Bulan & Tanggal | Telling Time, Days, Months & Dates | 25 mnt | Fase 1: Fondasi Dasar |
| 4 | `pronouns` | Kata Ganti | Pronouns | 25 mnt | Fase 1: Fondasi Dasar |
| 5 | `to-be` | To Be | To Be: am, is, are, was, were | 25 mnt | Fase 2: Kalimat Dasar, Benda & Kepemilikan |
| 6 | `articles` | Kata Sandang | Articles: a, an, the | 25 mnt | Fase 2: Kalimat Dasar, Benda & Kepemilikan |
| 7 | `singular-plural` | Kata Benda Tunggal & Jamak | Singular & Plural Nouns | 25 mnt | Fase 2: Kalimat Dasar, Benda & Kepemilikan |
| 8 | `possessive-imperatives` | Kepemilikan ’s & Kalimat Perintah | Possessive ’s & Imperatives | 20 mnt | Fase 2: Kalimat Dasar, Benda & Kepemilikan |
| 9 | `demonstratives` | Kata Tunjuk | This, That, These, Those | 15 mnt | Fase 2: Kalimat Dasar, Benda & Kepemilikan |
| 10 | `there-is-are` | There is / There are & Some / Any | There is / There are & Some / Any | 20 mnt | Fase 2: Kalimat Dasar, Benda & Kepemilikan |
| 11 | `prepositions` | Kata Depan Waktu & Tempat | Prepositions: in, on, at | 25 mnt | Fase 2: Kalimat Dasar, Benda & Kepemilikan |
| 12 | `simple-present` | Simple Present Tense | Simple Present Tense | 30 mnt | Fase 3: 6 Tenses Inti & Bertanya |
| 13 | `present-continuous` | Present Continuous Tense | Present Continuous Tense | 25 mnt | Fase 3: 6 Tenses Inti & Bertanya |
| 14 | `simple-past` | Simple Past Tense | Simple Past Tense | 30 mnt | Fase 3: 6 Tenses Inti & Bertanya |
| 15 | `past-continuous` | Past Continuous Tense | Past Continuous Tense (was / were + V-ing) | 25 mnt | Fase 3: 6 Tenses Inti & Bertanya |
| 16 | `wh-questions` | Kata Tanya (WH-Questions) | WH-Questions: What, Where, When, Who, Why, How | 25 mnt | Fase 3: 6 Tenses Inti & Bertanya |
| 17 | `simple-future` | Simple Future Tense | Simple Future Tense | 25 mnt | Fase 3: 6 Tenses Inti & Bertanya |
| 18 | `present-perfect` | Present Perfect Tense | Present Perfect Tense (have / has + V3) | 30 mnt | Fase 3: 6 Tenses Inti & Bertanya |
| 19 | `basic-modals` | Kata Kerja Bantu Dasar | Basic Modals: can, must, should | 20 mnt | Fase 4: Modals, Perbandingan, Preferensi & Penghubung |
| 20 | `used-to-modals` | Kebiasaan Lampau & Modal Lanjutan | Used to, may, might, have to & had better | 25 mnt | Fase 4: Modals, Perbandingan, Preferensi & Penghubung |
| 21 | `adjectives-comparatives` | Kata Sifat & Perbandingan | Adjectives, Comparatives & Adverbs of Frequency | 25 mnt | Fase 4: Modals, Perbandingan, Preferensi & Penghubung |
| 22 | `quantifiers-intensifiers` | Jumlah & Tingkat (Quantifiers) | Quantifiers & Intensifiers: a lot of, a few, a little, too, enough | 25 mnt | Fase 4: Modals, Perbandingan, Preferensi & Penghubung |
| 23 | `preferences-rather` | Preferensi & Pilihan (Rather Than) | Preferences: prefer, would rather, rather than & instead of | 25 mnt | Fase 4: Modals, Perbandingan, Preferensi & Penghubung |
| 24 | `conjunctions` | Kata Penghubung Dasar | Conjunctions: and, but, or, because, so | 20 mnt | Fase 4: Modals, Perbandingan, Preferensi & Penghubung |
| 25 | `contrast-conjunctions` | Penghubung Kontras & Waktu | Linking Words: although, however, while, during & unless | 25 mnt | Fase 4: Modals, Perbandingan, Preferensi & Penghubung |
| 26 | `gerund-infinitive` | Gerund & To-Infinitive Dasar | Basic Gerund (V-ing) vs To-Infinitive (to + V1) | 25 mnt | Fase 5: Struktur Menengah (A2+/B1) & Percakapan Nyata |
| 27 | `conditionals-basic` | Kalimat Pengandaian Dasar | Basic Conditionals (Zero & First Conditional) | 25 mnt | Fase 5: Struktur Menengah (A2+/B1) & Percakapan Nyata |
| 28 | `relative-clauses` | Klausa Relatif (who, which, that) | Relative Clauses: who, which, that, where & whose | 25 mnt | Fase 5: Struktur Menengah (A2+/B1) & Percakapan Nyata |
| 29 | `passive-voice` | Kalimat Pasif Dasar (Passive Voice) | Basic Passive Voice (am/is/are + V3 & was/were + V3) | 25 mnt | Fase 5: Struktur Menengah (A2+/B1) & Percakapan Nyata |
| 30 | `daily-expressions` | Percakapan Sehari-hari | Daily Phrases: Shopping, Directions & Polite Requests | 25 mnt | Fase 5: Struktur Menengah (A2+/B1) & Percakapan Nyata |

### 2.4 Catatan Sumber Materi, Hak Cipta & Koreksi Akurasi
Materi mengacu pada cakupan topik *Basic English for Young Learners* (Mujahidah dkk., IAIN Parepare, 2020), namun **tidak disalin kata per kata** karena dua alasan:
1. Halaman hak cipta buku tersebut melarang memperbanyak/mengutip isinya tanpa izin penyusun.
2. Setelah diaudit terhadap *Cambridge Dictionary — English Grammar Today* dan *British Council LearnEnglish*, ditemukan beberapa kesalahan pada PDF sumber yang **sudah dikoreksi** di folder `docs/content/`:
   - PDF menulis `I/You/We/They + were` pada Simple Past → **Diperbaiki:** `I/He/She/It + was`, `You/We/They + were`.
   - PDF menulis contoh negatif `He don't write a letter` → **Diperbaiki:** `He doesn't write a letter`.
   - PDF menerjemahkan `tomorrow = besok lusa` dan menulis `two later days` → **Diperbaiki:** `tomorrow = besok`, `in two days = dalam dua hari lagi`.
   - PDF menulis contoh `an honesty` (honesty adalah uncountable noun, tidak memakai `an`) → **Diperbaiki:** `an honest man`.
   - PDF memakai `I shall` untuk kalimat sehari-hari → **Diperbaiki:** memakai `will` sesuai bahasa Inggris modern (`en-US`), dengan catatan singkat tentang `shall`.

---

## 3. Tech Stack & Daftar Library Resmi (Strict Allowlist)

### 3.1 `dependencies` (Runtime)

| Paket | Versi Disarankan | Fungsi Spesifik |
|---|---|---|
| `react` | `^19.0.0` | Library UI frontend |
| `react-dom` | `^19.0.0` | Renderer DOM React |
| `react-router` | `^7.0.0` | Routing SPA (Data Mode: `createBrowserRouter` & `RouterProvider`) |
| `zod` | `^4.6.7` | Skema validasi bersama (client form + backend request + validasi konten) |
| `dotenv` | `^16.4.7` | Memuat `.env` saat menjalankan Express secara lokal (`server/local.ts`) |
| `react-hook-form` | `^7.54.2` | Manajemen state & submit form kuis latihan |
| `@hookform/resolvers` | `^5.9.2` | Penghubung `zodResolver` ke `react-hook-form` (kompatibel `zod` v4) |
| `@tanstack/react-query` | `^5.66.0` | Fetching, caching, loading/error state, dan mutasi cek jawaban ke Express API |
| `zustand` | `^5.0.0` | State progres belajar & preferensi kecepatan suara + `persist` ke `localStorage` |
| `react-hot-toast` | `^2.5.0` | Notifikasi toast (hasil kuis, audio tidak didukung, error API, reset progres) |
| `tailwindcss` | `^4.0.0` | Utility-first CSS framework |
| `express` | `^4.21.0` atau `^5.0.0` | Backend REST API & Vercel Serverless Function |

> **Catatan kompatibilitas `zod` + `@hookform/resolvers`:** Pastikan versi `@hookform/resolvers` mendukung versi `zod` yang terpasang (jika pakai `zod` v3, `@hookform/resolvers` v3.9+ atau v4/v5 berfungsi baik; jika memakai `zod` v4, pastikan `@hookform/resolvers` >= v5.1). Disarankan mengunci `zod@^3.24.0` dan `@hookform/resolvers@^3.10.0` agar stabil dan bebas masalah tipe.

### 3.2 `devDependencies` (Disetujui User)

| Paket | Fungsi |
|---|---|
| `typescript` | Type checking |
| `vite` | Bundler & dev server frontend |
| `@vitejs/plugin-react` | Plugin React untuk Vite |
| `@tailwindcss/vite` | Plugin resmi Tailwind CSS v4 untuk Vite |
| `@types/react`, `@types/react-dom` | Definisi tipe React |
| `@types/express`, `@types/node` | Definisi tipe Express & Node.js |
| `tsx` | Menjalankan Express TS secara lokal (`tsx watch`) & script validasi konten |
| `concurrently` | Menjalankan frontend Vite + backend Express bersamaan lewat `npm run dev` |
| `eslint`, `@eslint/js`, `globals`, `typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh` | Linter standar template Vite React TS |

### 3.3 Aset Non-NPM (Lewat `<link>` di `index.html`)
- **Google Fonts:** `Plus Jakarta Sans` (heading, 600–800), `Inter` (body, 400–600), `JetBrains Mono` (rumus/pola, 400–500).
- **Ikon:** `Material Symbols Outlined` dari Google Fonts (cocok dengan desain Google Stitch, nol paket npm tambahan).

### 3.4 Mengapa Beberapa Library Umum TIDAK Perlu Ditambah
- **Tanpa `cors`:** Saat lokal, Vite mem-proxy `/api` ke `http://localhost:3001` (same-origin). Di Vercel, frontend dan `/api` berada pada domain yang sama (same-origin).
- **Tanpa `axios`:** Native `fetch` bawaan browser sudah cukup dengan helper kecil di `src/lib/api.ts`.
- **Tanpa `lucide-react`:** Menggunakan `Material Symbols Outlined` via `<link>`.
- **Tanpa `vitest`:** Pengujian fungsi penilaian & validasi konten dijalankan dengan `npx tsx scripts/validate-content.ts` menggunakan `assert` bawaan Node.js (`node:assert/strict`).

---

## 4. Arsitektur Sistem & Struktur Folder

### 4.1 Diagram Arsitektur

```mermaid
flowchart LR
    User["Pengguna (Desktop & Mobile Browser)"]
    UI["React + Vite SPA\n(React Router v7, Tailwind v4)"]
    RQ["TanStack Query\n(Cache & Mutation)"]
    RHF["React Hook Form\n+ Zod Resolver"]
    ZS["Zustand Persist\n(localStorage)"]
    TTS["Web Speech API\n(window.speechSynthesis)"]
    API["Express API\nLokal: server/local.ts\nVercel: api/index.ts"]
    DATA["Data Statis 11 Bab\n(server/data/chapters/*.ts)"]
    GRADE["Grading Engine\n(server/utils/grading.ts)"]

    User --> UI
    UI --> RQ
    UI --> RHF
    UI --> ZS
    UI --> TTS
    RHF --> RQ
    RQ -->|"GET /api/chapters\nGET /api/chapters/:slug\nPOST /api/chapters/:slug/check"| API
    API --> DATA
    API --> GRADE
```

### 4.2 Struktur Folder Proyek

```text
belajar-inggris/
├── api/
│   └── index.ts                    # SATU-SATUNYA file di /api (entry Vercel Serverless)
├── docs/
│   ├── PRD.md                      # Dokumen ini
│   ├── DESIGN.md                   # Panduan desain Google Stitch + token Tailwind
│   ├── prompt.md                   # Prompt awal user
│   └── content/                    # Sumber materi 11 bab (read-only reference)
│       ├── _FORMAT.md
│       └── bab-01-*.md ... bab-11-*.md
├── public/
│   └── favicon.svg                 # Ikon tab browser sederhana (putih & pink)
├── scripts/
│   └── validate-content.ts         # Script uji data 11 bab & unit test grading (via tsx)
├── server/
│   ├── app.ts                      # Inisialisasi Express app (TANPA app.listen)
│   ├── local.ts                    # Entry dev lokal (import 'dotenv/config' + app.listen)
│   ├── routes/
│   │   └── chapters.ts             # Route /api/chapters, /api/chapters/:slug, .../check
│   ├── utils/
│   │   └── grading.ts              # Normalisasi essay, koreksi kuis, strip kunci jawaban
│   └── data/
│       └── chapters/
│           ├── index.ts            # Ekspor array ALL_CHAPTERS (terurut 1..11) + lookup by slug
│           ├── bab-01-alphabet-greetings.ts
│           ├── bab-02-numbers.ts
│           ├── bab-03-pronouns.ts
│           ├── bab-04-to-be.ts
│           ├── bab-05-articles.ts
│           ├── bab-06-singular-plural.ts
│           ├── bab-07-demonstratives.ts
│           ├── bab-08-simple-present.ts
│           ├── bab-09-present-continuous.ts
│           ├── bab-10-simple-past.ts
│           └── bab-11-simple-future.ts
├── shared/
│   └── schemas.ts                  # Skema Zod & TypeScript types bersama (frontend + server)
├── src/
│   ├── main.tsx                    # Entry point: QueryClientProvider + RouterProvider + Toaster
│   ├── router.tsx                  # Definisi route React Router v7 (createBrowserRouter)
│   ├── index.css                   # @import "tailwindcss" + @theme token dari DESIGN.md
│   ├── lib/
│   │   ├── api.ts                  # Helper fetch: getChapters, getChapterBySlug, checkChapterQuiz
│   │   └── renderBoldText.tsx      # Render teks **bold** dengan aman (tanpa innerHTML)
│   ├── store/
│   │   └── progressStore.ts        # Zustand store + persist ke localStorage
│   ├── hooks/
│   │   ├── useSpeech.ts            # Wrapper Web Speech API (en-US, rate, cancel, fallback)
│   │   └── useChapters.ts          # Custom hooks TanStack Query (useChapters, useChapter, useCheckQuiz)
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AppLayout.tsx       # Shell utama: Header, Outlet, Mobile Bottom Nav, Footer
│   │   │   ├── Navbar.tsx          # Header desktop & mobile + kontrol kecepatan suara
│   │   │   └── MobileBottomNav.tsx # Navigasi bawah khusus layar < 768px
│   │   ├── common/
│   │   │   ├── Icon.tsx            # Wrapper <span className="material-symbols-outlined">
│   │   │   ├── AudioButton.tsx     # Tombol putar/stop suara + state aktif
│   │   │   ├── ProgressBar.tsx     # Bilah progres aksesibel (aria-valuenow)
│   │   │   ├── LoadingState.tsx    # Skeleton loading rapi
│   │   │   └── ErrorState.tsx      # Pesan error + tombol "Coba Lagi"
│   │   ├── lesson/
│   │   │   ├── BlockRenderer.tsx   # Switch-case 7 jenis blok materi
│   │   │   ├── ExampleBlock.tsx
│   │   │   ├── FormulaBlock.tsx
│   │   │   ├── TableBlock.tsx      # Bungkus overflow-x-auto + tombol suara per sel
│   │   │   ├── VocabBlock.tsx      # Grid kartu kosakata responsif + tombol suara
│   │   │   └── TipBlock.tsx        # Varian info (blush pink) & warning (amber)
│   │   └── quiz/
│   │       ├── MultipleChoiceItem.tsx
│   │       ├── EssayItem.tsx
│   │       └── QuizResultSummary.tsx
│   └── pages/
│       ├── HomePage.tsx            # /
│       ├── ChaptersPage.tsx        # /bab
│       ├── LessonPage.tsx          # /bab/:slug
│       ├── QuizPage.tsx            # /bab/:slug/latihan
│       └── NotFoundPage.tsx        # *
├── .env.example                    # Template variabel non-rahasia
├── .gitignore                      # Wajib mencakup .env, node_modules, dist
├── index.html                      # Google Fonts + Material Symbols + <title>
├── package.json
├── tsconfig.json
├── vercel.json                     # Konfigurasi rewrite SPA + Express Serverless
└── vite.config.ts                  # React + Tailwind v4 + proxy /api
```

### 4.3 Konfigurasi Wajib & Peringatan Vercel

#### `package.json` (Scripts Wajib)
```json
{
  "type": "module",
  "scripts": {
    "dev": "concurrently -n API,WEB -c blue,green \"npm run dev:server\" \"npm run dev:client\"",
    "dev:client": "vite",
    "dev:server": "tsx watch server/local.ts",
    "build": "tsc --noEmit && vite build",
    "preview": "vite preview",
    "lint": "eslint .",
    "validate:content": "tsx scripts/validate-content.ts"
  }
}
```

#### `vite.config.ts`
```ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
});
```

#### `vercel.json`
```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "rewrites": [
    {
      "source": "/api/(.*)",
      "destination": "/api"
    },
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

#### `api/index.ts` (Vercel Entry Point)
```ts
import app from '../server/app.js';

export default app;
```

#### `server/local.ts` (Local Development Entry Point)
```ts
import 'dotenv/config';
import app from './app.js';

const PORT = Number(process.env.PORT ?? 3001);

app.listen(PORT, () => {
  console.log(`[API] Server berjalan di http://localhost:${PORT}`);
});
```

#### `.env.example`
```env
# Port backend Express saat development lokal (bukan rahasia)
PORT=3001

# Base URL API untuk frontend (default /api agar cocok dengan proxy Vite & Vercel)
VITE_API_BASE_URL=/api
```

> **Peringatan Penting untuk Junior Dev / AI Model:**
> 1. **Jangan menaruh file tambahan di folder `api/`.** Vercel menjadikan setiap file `.ts` di dalam `api/` sebagai Serverless Function terpisah (paket Vercel Hobby dibatasi 12 fungsi). Simpan semua route dan data di `server/`, dan biarkan hanya `api/index.ts` di folder `api/`.
> 2. **Jangan panggil `app.listen()` di `server/app.ts` atau `api/index.ts`.**
> 3. **Untuk 404 fallback Express**, gunakan `app.use('/api', (_req, res) => ...)` — **JANGAN** gunakan `app.get('/api/*', ...)` karena sintaks wildcard `*` melempar error di Express v5.
> 4. **Import React Router v7:** `createBrowserRouter`, `Link`, `NavLink`, `Outlet`, `useParams`, `useNavigate` diimpor dari `"react-router"`; khusus `RouterProvider` diimpor dari `"react-router/dom"`.
> 5. **Ekstensi `.js` pada import relatif server:** Jika `tsconfig.json` memakai `moduleResolution: "bundler"` (Vite), impor tanpa ekstensi tetap jalan di `vite` & `tsx`; namun untuk kompatibilitas ESM Node di Vercel, verifikasi deploy preview di Vercel dan gunakan ekstensi `.js` pada import lokal di `api/` dan `server/` apabila Vercel meminta ESM strict resolution.

---

## 5. Model Data & Skema Zod (`shared/schemas.ts`)

Seluruh tipe data dan validasi diletakkan di `shared/schemas.ts` agar frontend dan backend selalu sinkron.

### 5.1 Skema Blok Materi (`ContentBlock`)

Pemetaan 1-ke-1 dari sintaks `docs/content/_FORMAT.md`:

```ts
import { z } from 'zod';

export const HeadingBlockSchema = z.object({
  type: z.literal('heading'),
  text: z.string().min(1),
});

export const ParagraphBlockSchema = z.object({
  type: z.literal('paragraph'),
  text: z.string().min(1), // Boleh mengandung **tebal**
});

export const ExampleBlockSchema = z.object({
  type: z.literal('example'),
  en: z.string().min(1),
  id: z.string().min(1),
  note: z.string().optional(),
  audioText: z.string().optional(), // Jika ada, ini yang dibacakan TTS menggantikan `en`
});

export const FormulaBlockSchema = z.object({
  type: z.literal('formula'),
  label: z.string().min(1),
  pattern: z.string().min(1),
  examples: z.array(
    z.object({
      en: z.string().min(1),
      id: z.string().min(1),
      audioText: z.string().optional(),
    })
  ).min(1),
});

export const TableBlockSchema = z.object({
  type: z.literal('table'),
  caption: z.string().optional(),
  headers: z.array(z.string().min(1)).min(2),
  rows: z.array(z.array(z.string())).min(1),
  audioColumns: z.array(z.number().int().nonnegative()).default([]),
});

export const VocabBlockSchema = z.object({
  type: z.literal('vocab'),
  items: z.array(
    z.object({
      en: z.string().min(1),
      id: z.string().min(1),
      audioText: z.string().optional(),
    })
  ).min(1),
});

export const TipBlockSchema = z.object({
  type: z.literal('tip'),
  variant: z.enum(['info', 'warning']),
  text: z.string().min(1), // Boleh mengandung **tebal**
});

export const ContentBlockSchema = z.discriminatedUnion('type', [
  HeadingBlockSchema,
  ParagraphBlockSchema,
  ExampleBlockSchema,
  FormulaBlockSchema,
  TableBlockSchema,
  VocabBlockSchema,
  TipBlockSchema,
]);
```

### 5.2 Skema Materi, Soal (Server vs Publik), & Bab

```ts
export const LessonSchema = z.object({
  id: z.string().min(1),      // contoh: "pronouns-m1"
  title: z.string().min(1),   // contoh: "Kata Ganti Subjek (Subject Pronouns)"
  blocks: z.array(ContentBlockSchema).min(1),
});

export const OptionIdSchema = z.enum(['A', 'B', 'C', 'D']);

// --- Versi PUBLIK (dikirim ke frontend; TANPA kunci jawaban) ---
export const PublicMultipleChoiceQuestionSchema = z.object({
  id: z.string().min(1),
  type: z.literal('multiple_choice'),
  prompt: z.string().min(1),
  options: z.array(
    z.object({
      id: OptionIdSchema,
      text: z.string().min(1),
    })
  ).length(4),
});

export const PublicEssayQuestionSchema = z.object({
  id: z.string().min(1),
  type: z.literal('essay'),
  prompt: z.string().min(1),
});

export const PublicQuestionSchema = z.discriminatedUnion('type', [
  PublicMultipleChoiceQuestionSchema,
  PublicEssayQuestionSchema,
]);

// --- Versi SERVER (menyimpan kunci jawaban & pembahasan; HANYA di server/) ---
export const ServerMultipleChoiceQuestionSchema = PublicMultipleChoiceQuestionSchema.extend({
  correctOptionId: OptionIdSchema,
  explanation: z.string().min(1),
});

export const ServerEssayQuestionSchema = PublicEssayQuestionSchema.extend({
  acceptedAnswers: z.array(z.string().min(1)).min(1),
  sampleAnswer: z.string().min(1),
  explanation: z.string().min(1),
});

export const ServerQuestionSchema = z.discriminatedUnion('type', [
  ServerMultipleChoiceQuestionSchema,
  ServerEssayQuestionSchema,
]);

// --- Bab ---
export const ChapterSummarySchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  order: z.number().int().positive(),
  title: z.string().min(1),
  titleEn: z.string().min(1),
  description: z.string().min(1),
  estimatedMinutes: z.number().int().positive(),
  lessonCount: z.number().int().positive(),
  questionCount: z.number().int().positive(),
});

export const PublicChapterDetailSchema = ChapterSummarySchema.extend({
  lessons: z.array(LessonSchema).min(1),
  exercises: z.array(PublicQuestionSchema).length(10),
  sources: z.array(z.string().min(1)).min(1),
});

export const ServerChapterSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  order: z.number().int().positive(),
  title: z.string().min(1),
  titleEn: z.string().min(1),
  description: z.string().min(1),
  estimatedMinutes: z.number().int().positive(),
  lessons: z.array(LessonSchema).min(1),
  exercises: z.array(ServerQuestionSchema).length(10),
  sources: z.array(z.string().min(1)).min(1),
});
```

### 5.3 Skema Request & Response Cek Jawaban

```ts
export const CheckQuizRequestSchema = z.object({
  answers: z.record(z.string().min(1), z.string().max(300)),
  // key = questionId (misal "pronouns-q1"), value = "A".."D" atau teks essay
});

export const GradedQuestionResultSchema = z.object({
  questionId: z.string(),
  type: z.enum(['multiple_choice', 'essay']),
  isCorrect: z.boolean(),
  userAnswer: z.string(),
  correctAnswer: z.string(), // Untuk PG: "C" (atau teks opsi benar); untuk Essay: sampleAnswer
  correctOptionId: OptionIdSchema.optional(), // Hanya untuk multiple_choice
  explanation: z.string(),
});

export const CheckQuizResponseSchema = z.object({
  chapterSlug: z.string(),
  score: z.number().int().nonnegative(),       // Jumlah jawaban benar (0..10)
  totalQuestions: z.number().int().positive(), // 10
  percentage: z.number().int().min(0).max(100),
  passed: z.boolean(),                         // true jika percentage >= 70
  results: z.array(GradedQuestionResultSchema),
});
```

---

## 6. Kontrak REST API (Express)

Semua endpoint berada di bawah prefix `/api` dan mengembalikan `Content-Type: application/json`.

### 6.1 `GET /api/health`
Cek status backend.
- **Response `200 OK`:**
  ```json
  { "status": "ok", "chapterCount": 30 }
  ```

### 6.2 `GET /api/chapters`
Mengambil daftar ringkasan seluruh 30 bab (terurut dari `order: 1` sampai `order: 30`).
- **Response `200 OK`:**
  ```json
  {
    "chapters": [
      {
        "id": "alphabet-greetings",
        "slug": "alphabet-greetings",
        "order": 1,
        "title": "Alfabet & Salam",
        "titleEn": "Alphabet & Greetings",
        "description": "Mengenal 26 huruf bahasa Inggris dan cara menyapa serta memperkenalkan diri.",
        "estimatedMinutes": 20,
        "lessonCount": 2,
        "questionCount": 10
      }
    ]
  }
  ```

### 6.3 `GET /api/chapters/:slug`
Mengambil detail satu bab beserta seluruh materi dan 10 soal **tanpa kunci jawaban**.
- **Response `200 OK`:** `{ "chapter": PublicChapterDetail }`
- **Response `404 Not Found`:**
  ```json
  {
    "error": {
      "code": "CHAPTER_NOT_FOUND",
      "message": "Bab yang kamu cari tidak ditemukan."
    }
  }
  ```

### 6.4 `POST /api/chapters/:slug/check`
Menilai jawaban kuis (pilihan ganda & essay) di sisi server.
- **Request Body:**
  ```json
  {
    "answers": {
      "pronouns-q1": "C",
      "pronouns-q2": "A",
      "pronouns-q3": "B",
      "pronouns-q4": "D",
      "pronouns-q5": "A",
      "pronouns-q6": "C",
      "pronouns-q7": "We.",
      "pronouns-q8": "her",
      "pronouns-q9": "mine",
      "pronouns-q10": "They're teachers!"
    }
  }
  ```
- **Validasi:**
  - Body divalidasi dengan `CheckQuizRequestSchema.safeParse(req.body)`.
  - Jika gagal validasi → `400 Bad Request` dengan `{ error: { code: "VALIDATION_ERROR", message: "Format jawaban tidak valid.", details: ... } }`.
  - Jika `slug` tidak ada → `404 Not Found`.
  - Jika ada `questionId` yang kosong/tidak diisi di `answers`, dianggap jawaban kosong `""` → dinilai salah (`isCorrect: false`). (Di frontend, form mewajibkan semua 10 soal diisi sebelum submit.)
- **Response `200 OK`:** `CheckQuizResponse`
  ```json
  {
    "chapterSlug": "pronouns",
    "score": 10,
    "totalQuestions": 10,
    "percentage": 100,
    "passed": true,
    "results": [
      {
        "questionId": "pronouns-q1",
        "type": "multiple_choice",
        "isCorrect": true,
        "userAnswer": "C",
        "correctOptionId": "C",
        "correctAnswer": "He",
        "explanation": "\"brother\" dan \"His\" menunjukkan satu orang laki-laki, jadi subjeknya **He**."
      },
      {
        "questionId": "pronouns-q7",
        "type": "essay",
        "isCorrect": true,
        "userAnswer": "We.",
        "correctAnswer": "We are friends.",
        "explanation": "\"Rina and I\" = kami, dalam bahasa Inggris **we**."
      }
    ]
  }
  ```

### 6.5 Format Error Standar
Semua error (400, 404, 500) wajib menggunakan bentuk JSON yang seragam:
```json
{
  "error": {
    "code": "STRING_KODE_ERROR",
    "message": "Pesan ramah dalam Bahasa Indonesia untuk pengguna."
  }
}
```
> Jangan pernah mengirim `stack` error ke respons produksi.

---

## 7. Algoritma Penilaian & Normalisasi Essay (`server/utils/grading.ts`)

Karena soal essay dinilai otomatis tanpa AI, aturan normalisasi harus **deterministik dan persis** seperti berikut:

```ts
export function normalizeEssayAnswer(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    // Ubah tanda petik tunggal miring / backtick menjadi apostrof lurus (')
    .replace(/[‘’`´]/g, "'")
    // Hapus tanda baca umum KECUALI apostrof (') dan tanda hubung (-)
    .replace(/[.,!?;:"()]/g, '')
    // Gabungkan spasi berlebih menjadi satu spasi
    .replace(/\s+/g, ' ')
    .trim();
}
```

### Tabel Uji Wajib `normalizeEssayAnswer`

| Input User | Hasil Normalisasi | Harus Cocok dengan |
|---|---|---|
| `"  They’re teachers! "` | `"they're teachers"` | `"they're teachers"` (Cocok) |
| `"I'm happy."` | `"i'm happy"` | `"i'm happy"` (Cocok) |
| `"  He   does not  go  "` | `"he does not go"` | `"he does not go"` (Cocok) |
| `"Were they late?"` | `"were they late"` | `"were they late"` (Cocok) |
| `"won’t"` | `"won't"` | `"won't"` (Cocok) |
| `"it's"` vs `"its"` | `"it's"` ≠ `"its"` | **TIDAK cocok** (apostrof dipertahankan!) |
| `"twenty-one"` | `"twenty-one"` | `"twenty-one"` (Cocok; `"twenty one"` juga terdaftar di `acceptedAnswers`) |

### Aturan Penilaian
1. **Pilihan ganda:** `userAnswer.trim().toUpperCase() === question.correctOptionId`.
2. **Essay:** `normalizedUser !== '' && question.acceptedAnswers.some((acc) => normalizeEssayAnswer(acc) === normalizedUser)`.
3. **Skor & Kelulusan:**
   - `percentage = Math.round((score / totalQuestions) * 100)`
   - `passed = percentage >= 70` (minimal 7 dari 10 soal benar).

---

## 8. Spesifikasi Fitur Suara / Pelafalan (`src/hooks/useSpeech.ts`)

Menggunakan **Web Speech API** bawaan browser (`window.speechSynthesis`) — gratis, tanpa library, tanpa API key.

### 8.1 Perilaku Wajib
1. **Bahasa:** `utterance.lang = 'en-US'`.
2. **Pemilihan Voice:** Saat inisialisasi dan pada event `voiceschanged`, cari voice dengan `voice.lang === 'en-US'` (prioritaskan yang namanya mengandung `"Google US English"`, `"Samantha"`, `"Aria"`, atau `"Natural"`, lalu fallback ke voice `en-US` pertama, lalu voice `en-*` pertama).
3. **Kecepatan Bicara (`speechRate`):** Membaca dari Zustand (`1` = Normal, `0.75` = Pelan). Pengguna bisa mengubah kecepatan dari Navbar atau halaman materi kapan saja.
4. **Anti Tumpang Tindih:** Sebelum memutar teks baru, **wajib** panggil `window.speechSynthesis.cancel()`.
5. **Toggle Play / Stop:** Setiap tombol suara membawa `speechId` unik (misal `example-pronouns-m1-0`). Jika tombol yang sedang aktif diklik lagi, hentikan suara (`cancel()`) dan reset `speakingId = null`.
6. **Override Audio (`audioText`) & Sanitasi Teks:** Jika blok data memiliki `audioText` (seperti `"letter A"` pada Bab 1), bacakan `audioText`; jika tidak, bacakan `en`. Sebelum dimasukkan ke `SpeechSynthesisUtterance`, ganti garis miring (`/` seperti pada `he / she / it` atau `Yes, I do. / No, she doesn't.`) dengan jeda koma (`.replace(/\s*\/\s*/g, ', ')`) agar browser tidak membacanya sebagai kata "slash".
7. **Sel Tabel Kosong/`"-"`:** Pada `TableBlock`, jangan tampilkan tombol suara jika isi sel kosong atau `"-"`.
8. **Fallback Browser Tidak Mendukung:** Jika `typeof window === 'undefined' || !('speechSynthesis' in window)`, kembalikan `isSupported: false`. Tombol suara tetap terlihat dalam gaya muted/disabled dengan tooltip dan jika diklik menampilkan `toast.error('Browser kamu belum mendukung fitur suara.')`.
9. **Cleanup:** Saat pengguna pindah halaman (unmount komponen/route), panggil `window.speechSynthesis.cancel()` agar suara tidak terus berbunyi di halaman berikutnya.

---

## 9. State Management & Progres Belajar (`src/store/progressStore.ts`)

Menggunakan **Zustand** dengan middleware `persist` ke `localStorage` (`key: "dasarenglish-progress-v1"`).

```ts
export interface ChapterQuizProgress {
  bestScore: number;        // 0..10
  totalQuestions: number;   // 10
  bestPercentage: number;   // 0..100
  passed: boolean;          // true jika pernah mencapai >= 70%
  attempts: number;         // jumlah percobaan
  lastAttemptAt: string;    // ISO timestamp
}

export interface ProgressState {
  completedLessonIds: string[];                        // misal ["pronouns-m1", "pronouns-m2"]
  quizResults: Record<string, ChapterQuizProgress>;    // key = chapterSlug
  speechRate: 0.75 | 1;                                // default: 1
  lastVisitedSlug: string | null;                      // untuk tombol "Lanjutkan Belajar"

  markLessonComplete: (lessonId: string) => void;
  recordQuizResult: (slug: string, score: number, totalQuestions: number) => void;
  setSpeechRate: (rate: 0.75 | 1) => void;
  setLastVisitedSlug: (slug: string) => void;
  resetProgress: () => void;
}
```

### Aturan Bisnis Progres
- **Status Bab:**
  - **Lulus (`completed`):** `quizResults[slug]?.passed === true`
  - **Sedang Dipelajari (`in_progress`):** Minimal 1 `lessonId` bab tersebut ada di `completedLessonIds` ATAU pernah mengerjakan kuis (`attempts > 0`), namun belum lulus.
  - **Belum Dimulai (`not_started`):** Belum ada materi selesai dan belum ada percobaan kuis.
- **`recordQuizResult`:** `attempts` selalu bertambah `+1`. `bestScore` & `bestPercentage` hanya diperbarui jika skor baru lebih tinggi dari sebelumnya. `passed` menjadi `true` jika `previous.passed || newPercentage >= 70`.
- **Reset Progres:** Tersedia tombol "Reset Progres" (misalnya di halaman Daftar Bab) yang menampilkan konfirmasi terlebih dahulu (`window.confirm` atau modal konfirmasi ringan) sebelum memanggil `resetProgress()` dan menampilkan `toast.success('Progres belajar telah direset.')`.

---

## 10. Halaman, Routing & Struktur Responsif (Desktop & Mobile)

### 10.1 Peta Route (React Router v7 Data Mode) & Referensi Screen Stitch

Project Stitch resmi: [`https://stitch.google.com/projects/10679428808495692988`](https://stitch.google.com/projects/10679428808495692988) (Design System `node_7532509022675231269`).

| Path | Halaman | Komponen | Stitch Screen (Desktop / Mobile) | Deskripsi Singkat |
|---|---|---|---|---|
| `/` | Beranda | `HomePage` | `node_5992300751186502452` / `node_7936424308535325881` | Hero biru soft pastel & putih yang tenang dan modern, progres belajar ringkas, tombol Mulai/Lanjutkan, pratinjau bab & keunggulan (suara, latihan, terstruktur) |
| `/bab` | Daftar Bab | `ChaptersPage` | `node_11121505793559181829` / `node_2658862908573601839` | Progress bar keseluruhan (X dari 30 bab lulus), pencarian topik, tab filter status (`Semua`, `Belum Selesai`, `Lulus`), filter 5 Fase Belajar, grid 30 kartu bab |
| `/bab/:slug` | Materi Bab | `LessonPage` | `node_256663266932731085` / `node_17747507881100922012` | Breadcrumb, daftar sub-materi (sidebar di desktop / tab horizontal di mobile), kontrol kecepatan suara, isi blok materi + tombol suara, tombol "Tandai Materi Selesai", shortcut Kamus Verb (untuk bab V2/V3), tombol "Mulai Latihan Bab Ini", navigasi Bab Sebelumnya/Berikutnya |
| `/bab/:slug/latihan` | Latihan Kuis | `QuizPage` | `node_13695289765074137559` / `node_4075378763126374829` | Form `react-hook-form` + `zodResolver`. 10 soal Pilihan Ganda (kartu radio besar mudah diklik). Tombol "Periksa Jawaban". Setelah dinilai: banner skor, pembahasan per soal, tombol "Coba Lagi" dan "Lanjut ke Bab Berikutnya" |
| `/kamus-verb` | Kamus Verb | `VerbDictionaryPage` | — | Referensi 85 kata kerja dasar (V1–V2–V3, Regular & Irregular), pencarian, filter pola `AAA/ABB/ABC/ABA`, progressive loading (20 item awal), dan tombol suara `en-US` |
| `*` | 404 | `NotFoundPage` | `node_7259636928166051430` / `node_14259091120737470702` | Pesan ramah + tombol kembali ke Beranda dan Daftar Bab |

### 10.2 Integrasi `react-hook-form` + `zodResolver` di `QuizPage`
- Skema validasi form dibuat dinamis berdasarkan `chapter.exercises`: setiap `question.id` wajib memiliki string non-kosong (`z.string().trim().min(1, 'Soal ini wajib dijawab.')`).
- Jika user menekan "Periksa Jawaban" padahal ada soal belum dijawab:
  1. Pesan error merah muncul tepat di bawah soal yang belum terisi.
  2. Tampilkan `toast.error('Masih ada soal yang belum dijawab.')`.
  3. Scroll otomatis ke soal pertama yang kosong.
- Selama request `POST /api/chapters/:slug/check` berjalan (`mutation.isPending`), tombol submit dalam kondisi `disabled` dengan teks `"Memeriksa..."`.
- Setelah hasil keluar, input form dikunci (`disabled`) agar user fokus membaca pembahasan, sampai user menekan **"Coba Lagi"** (yang me-reset form & state hasil).

### 10.3 Aturan Responsivitas Desktop & Mobile
Detail token warna, font, radius, dan contoh prompt Google Stitch tersedia lengkap di **[docs/DESIGN.md](./DESIGN.md)**. Aturan layout wajib:

| Aspek | Mobile (`360px – 767px`) | Tablet (`768px – 1023px`) | Desktop (`≥ 1024px`) |
|---|---|---|---|
| **Navigasi** | Top header ringkas (logo + toggle kecepatan suara) + **Bottom Navigation Bar** fixed (Beranda, Daftar Bab, Lanjutkan) | Top navbar penuh | Top navbar penuh (`max-w-6xl mx-auto`) |
| **Grid Kartu Bab** | 1 kolom (`grid-cols-1`) | 2 kolom (`md:grid-cols-2`) | 3 kolom (`lg:grid-cols-3`) |
| **Layout Materi (`/bab/:slug`)** | 1 kolom penuh; daftar sub-materi berupa pill/tab horizontal di atas | 1 kolom dengan container nyaman | 2 kolom: Sidebar sub-materi sticky (`w-72`) di kiri + konten bacaan (`max-w-3xl`) di kanan |
| **Tabel Materi** | Dibungkus `overflow-x-auto` agar tabel bisa digeser tanpa merusak lebar halaman | Sama | Lebar penuh dalam container bacaan |
| **Kartu Kosakata (`vocab`)** | `grid-cols-1 sm:grid-cols-2` | `grid-cols-2` | `grid-cols-3` (untuk alfabet: `grid-cols-2 sm:grid-cols-3 lg:grid-cols-4`) |
| **Tap Target & Input** | Semua tombol minimal `min-h-[44px] min-w-[44px]`; input essay `text-base` (`16px`) | Sama | Nyaman untuk pointer & keyboard (`focus-visible:ring-2`) |

---

## 11. Keamanan & Kebijakan Nol Kredensial

1. **`.gitignore` wajib berisi:**
   ```gitignore
   node_modules
   dist
   .env
   .env.*
   !.env.example
   .vercel
   *.log
   ```
2. **Tanpa secret di kode atau Git:** Sebelum commit/deploy, pastikan tidak ada string `API_KEY`, `SECRET`, `TOKEN`, atau password di seluruh repo.
3. **Batas payload Express:** Gunakan `app.use(express.json({ limit: '50kb' }))` untuk mencegah payload raksasa.
4. **Render teks aman:** Gunakan fungsi `renderBoldText(text)` yang hanya mengubah `**kata**` menjadi `<strong>kata</strong>` memakai array React node, **bukan** `dangerouslySetInnerHTML`.
5. **Proteksi kunci jawaban:** Fungsi `toPublicChapter(serverChapter)` di `server/utils/grading.ts` menjadi satu-satunya serializer untuk `GET /api/chapters/:slug` dan diuji di `scripts/validate-content.ts` untuk memastikan properti `correctOptionId` dan `acceptedAnswers` tidak ada pada output publik.

---

## 12. Rencana Implementasi Bertahap (Roadmap)

Kerjakan fase secara berurutan. Jangan melompat ke fase berikutnya sebelum **Definition of Done (DoD)** fase saat ini terpenuhi.

### Fase 1 — Setup Proyek & Konfigurasi Vercel
- **Tugas:**
  - Inisialisasi proyek Vite React + TypeScript (`npm create vite@latest` atau manual) dengan daftar paket tepat seperti Bagian 3.
  - Siapkan `index.html` (Google Fonts + Material Symbols Outlined + `lang="id"`), `src/index.css` (`@import "tailwindcss";` + `@theme` dari `docs/DESIGN.md`).
  - Buat `vite.config.ts`, `vercel.json`, `.gitignore`, `.env.example`, `tsconfig.json`.
- **DoD:** `npm run build` sukses tanpa error; `.env` tidak dilacak Git.

### Fase 2 — Shared Schema, Data 11 Bab & Grading Engine
- **Tugas:**
  - Implementasikan `shared/schemas.ts`.
  - Transkripsikan `docs/content/bab-01-*.md` s.d. `bab-11-*.md` ke `server/data/chapters/bab-01-*.ts` s.d. `bab-11-*.ts` dan ekspor di `server/data/chapters/index.ts`.
  - Implementasikan `server/utils/grading.ts` (`normalizeEssayAnswer`, `toPublicChapter`, `gradeChapterQuiz`).
  - Buat `scripts/validate-content.ts` untuk:
    1. Memvalidasi seluruh 11 bab dengan `ServerChapterSchema.parse(...)`.
    2. Memastikan urutan `order` 1..11 unik, `slug` unik, setiap bab punya tepat 6 `multiple_choice` + 4 `essay`, tidak ada `audioColumns` out-of-bounds.
    3. Memastikan `toPublicChapter()` tidak membocorkan `correctOptionId` atau `acceptedAnswers`.
    4. Menjalankan minimal 10 test case `normalizeEssayAnswer` & `gradeChapterQuiz` dengan `node:assert/strict`.
- **DoD:** `npm run validate:content` lulus 100% (exit code 0).

### Fase 3 — Backend Express API
- **Tugas:**
  - Implementasikan `server/routes/chapters.ts`, `server/app.ts`, `server/local.ts`, dan `api/index.ts`.
- **DoD:** Jalankan `npm run dev:server`, lalu uji:
  - `GET http://localhost:3001/api/health` → `200`, `chapterCount: 11`.
  - `GET http://localhost:3001/api/chapters` → `200`, 11 bab berurutan.
  - `GET http://localhost:3001/api/chapters/pronouns` → `200`, tidak ada `correctOptionId` / `acceptedAnswers` di JSON response.
  - `GET http://localhost:3001/api/chapters/tidak-ada` → `404`.
  - `POST http://localhost:3001/api/chapters/pronouns/check` dengan body valid → `200` + skor akurat; dengan body rusak → `400`.

### Fase 4 — Fondasi Frontend (Desain, Store, Audio, Query, Router)
- **Tugas:**
  - Terapkan token warna & tipografi dari `docs/DESIGN.md` (dan hasil referensi visual Stitch dari user jika sudah tersedia) ke `src/index.css`.
  - Implementasikan `src/store/progressStore.ts`, `src/hooks/useSpeech.ts`, `src/lib/api.ts`, `src/hooks/useChapters.ts`, `src/lib/renderBoldText.tsx`.
  - Bangun `AppLayout`, `Navbar`, `MobileBottomNav`, `Icon`, `AudioButton`, `ProgressBar`, `LoadingState`, `ErrorState`.
  - Pasang `QueryClientProvider`, `RouterProvider`, dan `<Toaster position="top-center" />` di `src/main.tsx`.
- **DoD:** `npm run dev` berjalan bersih; navigasi antar halaman berfungsi tanpa reload; tombol suara memutar kalimat percobaan dalam `en-US`.

### Fase 5 — Implementasi Semua Halaman & Komponen Materi/Kuis
- **Tugas:**
  - Bangun `HomePage`, `ChaptersPage`, `LessonPage` (+ 7 komponen blok konten di `src/components/lesson/`), `QuizPage` (`react-hook-form` + `zodResolver` + review hasil), dan `NotFoundPage`.
- **DoD:**
  - Semua 11 bab bisa dibuka dan seluruh blok materi dirender rapi (termasuk tabel responsif & tombol suara).
  - Menyelesaikan kuis menampilkan skor, pembahasan, toast notifikasi, dan progres tetap tersimpan setelah browser di-refresh.

### Fase 6 — QA Responsif, Audit Keamanan & Deploy Vercel
- **Tugas:**
  - Uji tampilan di viewport Mobile (`375x812`), Tablet (`768x1024`), dan Desktop (`1440x900`) — pastikan nol overflow horizontal dan tombol mudah ditekan.
  - Jalankan `npm run validate:content`, `npm run lint`, dan `npm run build`.
  - Audit `git status` & grep repo untuk memastikan nol credential/file `.env`.
  - Hubungkan repo ke Vercel dan deploy; uji ulang seluruh route (`/`, `/bab`, `/bab/pronouns`, `/bab/pronouns/latihan`, refresh langsung di URL dalam, serta endpoint `/api/health` dan `/api/chapters`).
- **DoD:** Website live di URL Vercel tanpa error console maupun 404 saat hard-refresh.

---

## 13. Kriteria Penerimaan Akhir (Acceptance Checklist)

- [x] Seluruh 30 bab tersedia, berurutan (`order: 1..30`), lengkap dengan 60 sub-materi, 300 soal Pilihan Ganda, dan 85 Kamus Verb 1–2–3.
- [x] Hanya menggunakan library dari daftar resmi (Bagian 3); tidak ada paket tambahan tanpa izin user (`npm audit` = 0 vulnerabilities).
- [x] Tidak ada database; progres belajar tersimpan rapi di `localStorage` lewat Zustand dan bertahan saat refresh.
- [x] Fitur suara Web Speech API berjalan di contoh kalimat, rumus, tabel berbahasa Inggris, dan kosakata, dengan opsi kecepatan Normal (1.0x) dan Pelan (0.75x) serta fallback aman.
- [x] Setiap bab punya 10 soal Pilihan Ganda (`A/B/C/D`) yang divalidasi `react-hook-form` + `zodResolver` dan dinilai oleh Express API.
- [x] Kunci jawaban tidak pernah muncul di response `GET /api/chapters/:slug` (verifikasi lewat tab Network DevTools & live smoke test).
- [x] Tema modern **Biru Soft Pastel & Putih Bersih** konsisten dengan `docs/DESIGN.md` (kontras tinggi, nol latar hitam).
- [x] Tampilan rapi di layar HP (`375px`) dan komputer (`1440px`) tanpa overflow horizontal.
- [x] `npm run validate:content`, `npm run lint`, `npm run build`, serta smoke test live produksi (`https://plkdtenglish.vercel.app/`) semuanya lulus tanpa error.
- [ ] Nol credential yang ter-commit; deploy Vercel berhasil baik untuk SPA routing maupun Express `/api/*`.
