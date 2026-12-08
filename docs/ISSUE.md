# ISSUE.md — Audit Putaran 5–6: Code Review, Debugging, Keamanan & Rebrand Tema (Learn English — 30 Bab)

**Tanggal Audit & Update:** 2026-12-08 (Pasca Commit `a057810`, 30 Bab · 60 Sub-Materi · 300 Soal PG · 85 Verb)  
**Auditor:** Senior Engineering Review  
**Acuan Dokumen:** `docs/PRD.md`, `docs/DESIGN.md`, `docs/DATABASE_DESIGN.md`, `docs/API_DOCUMENTATION.md`, `docs/DEVELOPMENT_PLAN.md`  
**Target Eksekutor:** Programmer Junior / AI Model Hemat  
**Status Eksekusi:** **100% SELESAI** (`ISS-33`–`ISS-43`, upgrade `zod@4.6.7` + `@hookform/resolvers@5.9.2`, rebrand **Learn English** + tema **Biru Soft**, serta code-splitting & API `no-store` error headers selesai diterapkan)

---

## 0. Aturan Keras untuk Eksekutor (Wajib Dibaca Sebelum Mengerjakan)

Sebelum menyentuh kode apa pun, patuhi 6 guardrail proyek ini:
1. **DILARANG menambah npm package baru** (tetap 12 `dependencies` + 16 `devDependencies` di `package.json`). Jangan jalankan `npm audit fix --force` tanpa persetujuan user.
2. **Zero-DB & Zero-Credential:** Tidak ada database, tidak ada login, tidak ada file `.env` yang di-commit.
3. **Pertahankan kunci `localStorage` (`dasarenglish-progress-v1`), semua `slug`, dan `lesson.id`** agar progres pengguna lama tidak hilang.
4. **DILARANG memakai `dangerouslySetInnerHTML`** — seluruh formatting teks wajib berupa elemen React aman.
5. **Satu Serverless Function saja (`api/index.ts`)** dan semua import relatif di `api/`, `server/`, `shared/`, `scripts/` wajib berakhiran `.js`.
6. **Gerbang wajib sebelum selesai:** `npm run validate:content`, `npm run lint`, dan `npm run build` semuanya wajib lulus dengan **exit code `0`** (0 error, 0 warning).

---

## 1. Ringkasan Eksekutif Audit

| Dimensi Audit | Status | Temuan Kunci |
|---|---|---|
| **Fungsional & Data (30 Bab)** | **Lulus Validasi** | `30 bab`, `60 materi`, `300 soal PG`, `85 verb`, seluruh 4 rujukan silang (`Bab 2`, `Bab 5`, `Bab 19`, `Bab 24`) akurat, `0` kebocoran kunci jawaban, `0` error build/lint. |
| **Debugging / UI Rendering** | **1 Bug P0 Ditemukan** | **58 potongan teks `*italic*` mentah bocor di layar** pada **19 dari 30 bab** karena `renderBoldText.tsx` hanya mem-parsing `**bold**` dan mengabaikan `*italic*`. |
| **Keamanan (Security)** | **Perlu Hardening (P0)** | (1) Header drift `vercel.json` vs `server/app.ts` (HSTS, CORP, API CSP); (2) `sanitizePersistedProgress()` di `progressStore.ts` lupa memfilter `completedLessonIds` dengan `isSafeLessonId` & tanpa batas panjang array; (3) `CheckQuizRequestSchema` menerima key `__proto__`/`constructor`; (4) `npm audit` melaporkan 1 High CVE pada `zod < 4.6.6` (`GHSA-mrhx-c7xc-m3w5`). |
| **Arsitektur & Performa** | **3 Peningkatan P1** | `MobileBottomNav` men-trigger `GET /api/chapters` sia-sia di Desktop; shortcut Kamus Verb hilang di Bab 29 (`passive-voice`) & di layar mobile; grid 30 bab di `/bab` belum punya pencarian/pengelompokan fase. |
| **Code Hygiene & Docs** | **2 Cleanup P1** | Dead code (`EssayItem.tsx`, fungsi `useSpeech()` tidak terpakai) & beberapa bagian `docs/` masih menyebut `11 bab` / `24 bab` / `DasarEnglish` / `6 PG & 4 Essay`. |

---

## 2. Daftar Prioritas Issue (`ISS-33` – `ISS-40`)

| ID | Prioritas | Kategori | Ringkasan Issue | File Utama | Status |
|---|---|---|---|---|---|
| `ISS-33` | **P0 — High** | Bug / UI Rendering | **58 teks `*italic*` mentah bocor** (tanda `*` terlihat di layar) pada **19 bab** karena `renderBoldText.tsx` hanya mendukung `**bold**` | `src/lib/renderBoldText.tsx`, `scripts/validate-content.ts` | [x] |
| `ISS-34` | **P0 — High** | Security Hardening | Sinkronisasi security headers (`HSTS`, `CORP`, `API CSP`), sanitasi ketat `completedLessonIds` saat hidrasi `localStorage`, validasi ketat key `answers` di Zod, serta dokumentasi mitigasi CVE `zod` | `vercel.json`, `server/app.ts`, `src/store/progressStore.ts`, `shared/schemas.ts`, `server/routes/chapters.ts` | [x] |
| `ISS-35` | **P1 — Medium** | Bug / UX | Shortcut `"Buka Kamus Verb 1–2–3"` di `LessonPage` tidak muncul untuk **Bab 29 (`passive-voice`)** dan tidak tampil sama sekali di **mobile (`< 1024px`)** | `src/pages/LessonPage.tsx` | [x] |
| `ISS-36` | **P1 — Medium** | Performance / Debugging | `MobileBottomNav` tetap memanggil `useChapters()` di Desktop (`>= 768px`) padahal disembunyikan CSS; duplikasi `stopAllSpeech()`/`scrollTo` di `LessonPage` vs `AppLayout` | `src/components/layout/MobileBottomNav.tsx`, `src/hooks/useMediaQuery.ts`, `src/pages/LessonPage.tsx` | [x] |
| `ISS-37` | **P1 — Medium** | UX / Skalabilitas | Halaman `/bab` menampilkan **30 kartu datar** tanpa kolom pencarian & tanpa pengelompokan/filter 5 Fase Belajar (A0 → B1 Bridge) | `src/pages/ChaptersPage.tsx` | [x] |
| `ISS-38` | **P1 — Medium** | Code Hygiene | Hapus dead code yatim: `src/components/quiz/EssayItem.tsx` (0 import) & hook `useSpeech()` (0 import) yang digantikan `useSpeechButton()` | `src/components/quiz/EssayItem.tsx`, `src/hooks/useSpeech.ts` | [x] |
| `ISS-39` | **P1 — Medium** | Dokumentasi | Sinkronisasi sisa teks usang (`11 bab`, `24 bab`, `DasarEnglish`, `6 PG & 4 Essay`) di `PRD.md`, `DESIGN.md`, `DEVELOPMENT_PLAN.md`, `API_DOCUMENTATION.md`, & komentar kode | `docs/*.md`, `src/lib/progress.ts`, `src/pages/ChaptersPage.tsx` | [x] |
| `ISS-40` *(carry-over `ISS-10`)* | **P2 — Low** | Ops / Deployment | Verifikasi smoke test pada URL produksi live Vercel (`https://plkdtenglish.vercel.app/` — `chapterCount: 30`, hard-refresh SPA, header keamanan) dan centang `Step 18` | `docs/DEVELOPMENT_PLAN.md`, `docs/PRD.md` | [x] |

---

## 3. Detail Panduan Implementasi (High-Level untuk Eksekutor)

### `ISS-33` [P0 — Bug UI] Parser Teks `renderBoldText.tsx` Tidak Merender `*italic*` (58 Kebocoran di 19 Bab)
- **Bukti Audit:** Pemindaian otomatis terhadap seluruh 30 bab menemukan **58 penggunaan format `*italic*`** di 19 bab (contoh: `*ordinal numbers*` di `time-dates`, `*"the book of Rina"*` di `possessive-imperatives`, `*I am at the hospital*` di `prepositions`, `*"Where you live?"*` di `wh-questions`, `*for 2 days*` di `present-perfect`, `*because + so*` di `contrast-conjunctions`, dan lainnya pada `paragraph`, `tip`, `example.note`, serta `explanation`). Saat ini karakter `*` tampil mentah di layar pengguna.
- **File Terdampak:**
  - `src/lib/renderBoldText.tsx`
  - `scripts/validate-content.ts`
- **Arah Perbaikan (High-Level):**
  1. Perbarui `renderBoldText()` (nama fungsi boleh tetap dipertahankan agar tidak perlu mengubah semua pemanggil) untuk memecah string dengan pola gabungan yang mendahulukan `**bold**` lalu `*italic*`, misalnya `/(\*\*[^*]+\*\*|\*[^*\n]+\*)/g`.
  2. Render `**...**` sebagai `<strong className="font-semibold">...</strong>` dan `*...*` sebagai `<em className="italic">...</em>` secara aman tanpa `dangerouslySetInnerHTML`.
  3. Tambahkan pemeriksaan ringan di `scripts/validate-content.ts` untuk mendeteksi jika ada simbol `**` yang tidak berpasangan (ganjil) pada teks materi/pembahasan.
- **Kriteria Lulus:**
  - Tidak ada lagi karakter `*` mentah yang tampak pada halaman materi maupun pembahasan kuis di seluruh 30 bab.
  - Tidak menggunakan `dangerouslySetInnerHTML`.

---

### `ISS-34` [P0 — Security] Hardening Security Headers, Sanitasi `localStorage`, Validasi Key Zod & Mitigasi CVE `zod`
- **Bukti Audit:**
  1. **Security Headers tidak sinkron:** `vercel.json` belum memasang `Strict-Transport-Security` (HSTS) dan `Cross-Origin-Resource-Policy: same-origin` (yang sudah dipasang di `server/app.ts`). Sebaliknya, `server/app.ts` belum memasang `Content-Security-Policy: default-src 'none'; frame-ancestors 'none'` pada respons JSON API.
  2. **Hidrasi `localStorage` (`src/store/progressStore.ts`):** Fungsi `sanitizePersistedProgress()` pada `completedLessonIds` hanya mengecek `typeof id === 'string' && id.length > 0` — **tidak** memanggil `isSafeLessonId(id)` dan tidak memberi batas maksimum entri (`completedLessonIds` & `quizResults`).
  3. **Key payload kuis (`shared/schemas.ts`):** `CheckQuizRequestSchema` meloloskan key seperti `"__proto__"` atau `"constructor"` (meski `gradeChapterQuiz` sudah aman memakai `Object.hasOwn`, sebaiknya ditolak sejak lapisan validasi). Selain itu, pastikan di `server/routes/chapters.ts` bahwa `req.body` adalah plain object (bukan `null`/array/primitif) sebelum masuk `CheckQuizRequestSchema.safeParse()`.
  4. **Temuan `npm audit`:** `zod < 4.6.6` memiliki 1 celah High (`GHSA-mrhx-c7xc-m3w5`: *memory exhaustion on oversized constrained collections*). Upgrade ke `zod@4` merupakan **breaking change** (butuh `@hookform/resolvers@^5.1` dan persetujuan user sesuai Guardrail #1).
- **File Terdampak:**
  - `vercel.json`
  - `server/app.ts`
  - `server/routes/chapters.ts`
  - `shared/schemas.ts`
  - `src/store/progressStore.ts`
- **Arah Perbaikan (High-Level):**
  1. Di `vercel.json`: tambahkan header `Strict-Transport-Security: max-age=31536000; includeSubDomains` dan `Cross-Origin-Resource-Policy: same-origin`.
  2. Di `server/app.ts`: tambahkan `res.setHeader('Content-Security-Policy', "default-src 'none'; frame-ancestors 'none'")` di middleware global API.
  3. Di `src/store/progressStore.ts`: gunakan `isSafeLessonId(id)` saat menyaring `completedLessonIds` di `sanitizePersistedProgress()`, serta batasi ukuran maksimum (mis. `.slice(0, 200)` untuk `completedLessonIds` dan maksimal `100` entri untuk `quizResults`).
  4. Di `shared/schemas.ts`: perketat key `answers` pada `CheckQuizRequestSchema` menggunakan regex `/^[a-z0-9-]+-q\d+$/` (atau tolak explicit forbidden keys `__proto__`, `constructor`, `prototype`), dan di `server/routes/chapters.ts` tolak langsung jika `!req.body || typeof req.body !== 'object' || Array.isArray(req.body)` sebelum memanggil Zod (mitigasi pertahanan lapis ganda untuk `GHSA-mrhx-c7xc-m3w5` tanpa mengubah allowlist paket).
  5. *(Keputusan untuk User)* Catat opsi upgrade `zod@4` + `@hookform/resolvers@5` bila user ingin `npm audit` menunjukkan 0 vulnerabilities (membutuhkan persetujuan perubahan allowlist di `PRD.md`).
- **Kriteria Lulus:**
  - Payload `{"answers":{"__proto__":"A"}}` ditolak `400 VALIDATION_ERROR`.
  - Data `localStorage` rusak/disuntik string acak pada `completedLessonIds` otomatis dibersihkan saat hidrasi.
  - Header `HSTS`, `CORP`, dan `CSP` hadir konsisten di `vercel.json` dan `server/app.ts`.

---

### `ISS-35` [P1 — Bug UX] Shortcut Kamus Verb Hilang di Bab 29 (`passive-voice`) & Mobile Lesson View
- **Bukti Audit:** Pada `src/pages/LessonPage.tsx`, tombol `"Buka Kamus Verb 1–2–3"` hanya muncul jika `chapter.slug === 'simple-past' || chapter.slug === 'present-perfect'` dan hanya di sidebar desktop (`hidden ... lg:block`). Padahal Bab 29 (`passive-voice`) secara eksplisit mengarahkan siswa membuka Kamus Verb 1–2–3 untuk mengecek bentuk **V3**, dan pengguna mobile tidak melihat tombol tersebut sama sekali.
- **File Terdampak:** `src/pages/LessonPage.tsx`
- **Arah Perbaikan (High-Level):**
  1. Definisikan set slug terkait verb (`['simple-past', 'present-perfect', 'passive-voice']`) sebagai konstanta.
  2. Tampilkan tombol shortcut `"Kamus Verb"` baik di sidebar desktop maupun di baris aksi atas pada tampilan mobile (`< 1024px`) untuk ketiga bab tersebut.
- **Kriteria Lulus:**
  - Shortcut Kamus Verb tampil rapi di desktop & mobile pada Bab 14 (`simple-past`), Bab 18 (`present-perfect`), dan Bab 29 (`passive-voice`).

---

### `ISS-36` [P1 — Performance / Debugging] Fetch `useChapters()` Sia-Sia di `MobileBottomNav` (Desktop) & Duplikasi Scroll/Speech
- **Bukti Audit:**
  1. `AppLayout.tsx` selalu me-mount `<MobileBottomNav />` di semua ukuran layar (disembunyikan lewat `md:hidden`). Akibatnya, ketika pengguna desktop langsung membuka `/bab/pronouns` atau `/kamus-verb`, `MobileBottomNav` tetap menjalankan `useChapters()` dan menembak `GET /api/chapters` tanpa kebutuhan visual.
  2. `LessonPage.tsx` memanggil `stopAllSpeech()` dan `window.scrollTo(0, 0)` pada pergantian `?materi=...`, sementara `AppLayout.tsx` juga sudah menjalankannya setiap `[pathname, search, key]` berubah.
- **File Terdampak:**
  - `src/hooks/useMediaQuery.ts` *(baru — pindahkan logika `useIsDesktop` dari `VerbDictionaryPage.tsx` agar bisa dipakai bersama)*
  - `src/pages/VerbDictionaryPage.tsx`
  - `src/components/layout/AppLayout.tsx` atau `src/components/layout/MobileBottomNav.tsx`
  - `src/pages/LessonPage.tsx`
- **Arah Perbaikan (High-Level):**
  1. Ekstrak hook bersama `useIsDesktop()` (`(min-width: 768px)`) ke `src/hooks/useMediaQuery.ts` dan pakai ulang di `VerbDictionaryPage.tsx` serta `AppLayout.tsx`.
  2. Hanya render `<MobileBottomNav />` ketika `!isDesktop` (sehingga 0 request `GET /api/chapters` ekstra pada desktop).
  3. Hapus efek/panggilan `stopAllSpeech()` dan `window.scrollTo` yang redundan di `LessonPage.tsx` karena sudah terpusat di `AppLayout.tsx`.
- **Kriteria Lulus:**
  - Di Desktop (`1440px`), membuka langsung `/kamus-verb` tidak memicu request `GET /api/chapters`.
  - Di Mobile (`375px`), `MobileBottomNav` tetap tampil penuh dengan tombol `Lanjut` akurat.

---

### `ISS-37` [P1 — UX / Skalabilitas] Pencarian & Filter Fase Belajar di `/bab` (30 Bab)
- **Bukti Audit:** Setelah kurikulum berkembang menjadi **30 bab (5 Fase: A0 → A1 → A2 → B1 Bridge)**, `src/pages/ChaptersPage.tsx` menampilkan seluruh 30 kartu dalam satu grid datar. Pengguna yang mencari topik spesifik (mis. `"rather than"`, `"passive"`, `"tenses"`) harus memindai 30 kartu secara manual.
- **File Terdampak:** `src/pages/ChaptersPage.tsx`
- **Arah Perbaikan (High-Level):**
  1. Tambahkan input pencarian ringan (`maxLength={100}`, font minimal `16px` sesuai aturan iOS Safari) untuk menyaring bab berdasarkan `title`, `titleEn`, atau `description`.
  2. Tambahkan pengelompokan atau filter Fase Belajar yang konsisten dengan `PRD.md` Bagian 2.3 (`Fase 1: 01–04`, `Fase 2: 05–11`, `Fase 3: 12–18`, `Fase 4: 19–25`, `Fase 5: 26–30`), tetap menggunakan palet All-Pink Pastel & Crisp White (`DESIGN.md`).
  3. Pastikan tetap ada empty state ramah + tombol `"Reset Pencarian/Filter"` bila hasil filter kosong.
- **Kriteria Lulus:**
  - Mengetik `"rather"` langsung menampilkan Bab 23 (*Preferensi & Pilihan (Rather Than)*).
  - Rapi tanpa horizontal overflow di `375px`, `768px`, dan `1440px`.

---

### `ISS-38` [P1 — Code Hygiene] Pembersihan Dead Code (`EssayItem.tsx` & `useSpeech()`)
- **Bukti Audit:**
  - `src/components/quiz/EssayItem.tsx` memiliki **0 pemanggil** sejak seluruh 300 soal menjadi 100% Pilihan Ganda dan `QuizPage.tsx` dibersihkan (`ISS-32`).
  - Fungsi `export function useSpeech()` dan `UseSpeechResult` di `src/hooks/useSpeech.ts` memiliki **0 pemanggil** karena seluruh tombol audio sudah menggunakan `useSpeechButton()`.
- **File Terdampak:**
  - `src/components/quiz/EssayItem.tsx`
  - `src/hooks/useSpeech.ts`
- **Arah Perbaikan (High-Level):**
  1. Hapus `src/components/quiz/EssayItem.tsx`.
  2. Hapus fungsi `useSpeech` & interface `UseSpeechResult` yang tidak terpakai di `src/hooks/useSpeech.ts` (pertahankan `useSpeechButton`, `stopAllSpeech`, `isSpeechSynthesisSupported`, dan `sanitizeSpeechText`).
  3. *(Catatan)* Tetap pertahankan `normalizeEssayAnswer` & skema essay di `shared/schemas.ts` / `server/utils/grading.ts` selama unit test di `scripts/validate-content.ts` masih mengujinya untuk backward-compatibility kontrak API.
- **Kriteria Lulus:**
  - `npm run lint`, `npm run build`, dan `npm run validate:content` lulus dengan 0 error.

---

### `ISS-39` [P1 — Dokumentasi] Sinkronisasi Teks Usang di `docs/` & Komentar Kode
- **Bukti Audit:**
  - `docs/PRD.md`: masih memuat beberapa rujukan lama (`24 bab`/`240 soal` pada Bagian 2.2, `11 bab` pada diagram & Bagian 4.2/10.1, serta `6 Pilihan Ganda & 4 Essay` pada Bagian 2.1/10.1).
  - `docs/API_DOCUMENTATION.md`: Bagian 6 (Checklist Smoke Test) masih menyebut `24 bab` dan `chapterCount: 24`.
  - `docs/DESIGN.md`: beberapa baris masih memakai nama lama `DasarEnglish` dan `11 structured chapters`.
  - `docs/DEVELOPMENT_PLAN.md`: judul & header masih `DasarEnglish`, `"Status Saat Ini: Tahap Perencanaan — belum ada kode yang ditulis"`, dan rujukan `11 bab`.
  - `src/lib/progress.ts:61` & `src/pages/ChaptersPage.tsx:146`: komentar kode masih menyebut `11 bab`.
- **Arah Perbaikan (High-Level):**
  - Perbarui seluruh angka dan penamaan yang tertinggal agar konsisten 100% menjadi **Polkadot**, **30 bab · 60 materi · 300 soal Pilihan Ganda · 85 kata kerja**, tanpa mengubah riwayat langkah `Step 01`–`Step 18` yang memang dokumentasi historis fase awal (cukup tambahkan catatan ringkas status terkini di bagian atas `DEVELOPMENT_PLAN.md`).
- **Kriteria Lulus:**
  - Tidak ada lagi angka `11 bab` atau `24 bab` yang kontradiktif pada bagian aktif di `PRD.md` dan `API_DOCUMENTATION.md`.

---

### `ISS-40` [P2 — Ops / Carry-Over `ISS-10`] Smoke Test Produksi Live Vercel
- **Arah Perbaikan (High-Level):**
  1. Setelah deploy ke Vercel, verifikasi:
     - `GET <LIVE_URL>/api/health` → `200 OK` dengan `{"status":"ok","chapterCount":30}`.
     - Hard-refresh `<LIVE_URL>/bab/preferences-rather` → tidak 404.
     - Periksa header respons (`Content-Security-Policy`, `Strict-Transport-Security`, `X-Frame-Options`, `Cross-Origin-Resource-Policy`).
  2. Centang `Step 18` di `docs/DEVELOPMENT_PLAN.md` dan checklist rilis di `docs/PRD.md`.

---

## 4. Checklist Eksekusi Putaran 5 (Selesai)

- [x] `ISS-33` — Dukung `*italic*` di `src/lib/renderBoldText.tsx` (tutup 58 kebocoran tanda `*` di 19 bab) + cek validasi di `scripts/validate-content.ts`.
- [x] `ISS-34` — Hardening keamanan (`vercel.json` HSTS/CORP, `server/app.ts` API CSP, `progressStore.ts` `isSafeLessonId` + batas ukuran saat hidrasi, `CheckQuizRequestSchema` regex key & plain-object guard).
- [x] `ISS-35` — Tambah shortcut Kamus Verb untuk Bab 29 (`passive-voice`) dan tampilkan di mobile `LessonPage`.
- [x] `ISS-36` — Ekstrak `useIsDesktop()` bersama agar `MobileBottomNav` tidak fetch `GET /api/chapters` di Desktop + rapikan duplikasi scroll/speech di `LessonPage`.
- [x] `ISS-37` — Tambah pencarian & pengelompokan/filter Fase 1–5 pada `/bab` (30 bab).
- [x] `ISS-38` — Hapus dead code `src/components/quiz/EssayItem.tsx` dan `useSpeech()` yang tidak terpakai.
- [x] `ISS-39` — Sinkronisasi sisa teks usang di `docs/` dan komentar kode ke **Polkadot (30 Bab · 300 Soal PG)**.
- [x] `ISS-40` — Smoke test live Vercel pasca deploy (`https://plkdtenglish.vercel.app/` — 9/9 uji produksi lulus: `chapterCount: 30`, `verbs: 85`, SPA hard-refresh `200`, `CSP`/`HSTS`/`CORP` aktif, `400 VALIDATION_ERROR` untuk key `__proto__`, grading `10/10`).
- [x] *(Disetujui User)* Upgrade `zod` ke `^4.6.7` + `@hookform/resolvers` ke `^5.9.2` untuk menutup `GHSA-mrhx-c7xc-m3w5` (`npm audit --omit=dev` = **0 vulnerabilities**).
- [x] `ISS-41` — Rebrand judul & identitas UI menjadi **Learn English** (`index.html`, `Navbar`, `HomePage`, `AppLayout`, SVG monogram `LE` di `public/favicon.svg`) dengan tetap mempertahankan key `localStorage` (`dasarenglish-progress-v1`).
- [x] `ISS-42` — Ubah seluruh sistem warna & komponen dari Pink/Rose menjadi **Biru Soft Pastel & Putih Bersih** (`#F5F9FF` canvas, `#FFFFFF` surface, `#BFDBFE` soft blue anchor, `#DBEAFE`/`#EFF6FF`, `#2563EB` primary cobalt blue, `#0F294A`/`#1E3A5F`/`#3B5B84` deep navy ink) + sinkronisasi `docs/DESIGN.md`.
- [x] `ISS-43` — Code review & debugging tambahan: tambah `manualChunks` di `vite.config.ts` (hapus warning chunk >500 kB), pasang `Cache-Control: no-store` pada respons error `400`/`404` API (`server/app.ts` & `server/routes/chapters.ts`), perluas validasi `validate-content.ts` (cek balanced `**`/`*` pada tabel & soal + keunikan 4 opsi PG), dan sinkronkan sisa angka lama di `docs/DATABASE_DESIGN.md`.
