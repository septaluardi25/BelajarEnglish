# ISSUE.md — Laporan Code Review, Debugging & Audit Keamanan (DasarEnglish)

**Tanggal Audit:** 2026-12-01  
**Auditor:** Senior Engineering Review  
**Acuan Dokumen:** `docs/PRD.md`, `docs/DESIGN.md`, `docs/DATABASE_DESIGN.md`, `docs/API_DOCUMENTATION.md`, `docs/DEVELOPMENT_PLAN.md`  
**Target Pembaca:** Programmer Junior / AI Model Hemat (Eksekusi Bertahap per Issue)

---

## 1. Ringkasan Eksekutif

Aplikasi **DasarEnglish** (11 bab, 22 sub-materi, 110 soal, React 19 + Vite + Express + Vercel Serverless) secara fungsional **berjalan baik dan lulus seluruh gerbang dasar**:
- `npm run validate:content`, `npm run lint`, dan `npm run build`: **Exit code `0`**.
- QA responsif Headless Edge (7 rute × 3 viewport `375px`, `768px`, `1440px`): **0 horizontal overflow**, **0 console error**, **0 kebocoran `**` mentah**.
- Audit privasi & struktur: **0 kredensial/file `.env`**, **0 `dangerouslySetInnerHTML`**, **0 kebocoran kunci jawaban** pada `GET /api/chapters/:slug`, **100% sesuai allowlist** (`12` dependencies + `16` devDependencies), dan tepat **1** serverless function (`api/index.ts`).

Namun, hasil **code review mendalam, active debugging, dan security audit** menemukan **10 issue terverifikasi** (`4 High`, `3 Medium`, `3 Low`) yang perlu diperbaiki untuk menaikkan standar ke **production-ready**.

---

## 2. Guardrail Wajib Sebelum Mengerjakan Issue

> **BACA DULU sebelum mengubah satu baris kode pun.**

1. **Strict Library Allowlist:** **DILARANG** menambah paket npm baru atau menaikkan major version di luar daftar resmi `docs/DEVELOPMENT_PLAN.md` Bagian 5 (12 `dependencies` + 16 `devDependencies`) tanpa persetujuan tertulis user. **DILARANG menjalankan `npm audit fix --force`.**
2. **Zero-DB & Zero-Credential:** Jangan pernah membuat file `.env` berisi secret, jangan menambah database/ORM, dan jangan memakai `dangerouslySetInnerHTML`.
3. **Batas Lapisan & ESM:**
   - `src/` dilarang mengimpor apa pun dari `server/` atau `api/`.
   - Semua import relatif di `api/`, `server/`, `shared/`, dan `scripts/` **wajib berekstensi `.js`**.
4. **Tema Desain:** Pertahankan tema **All-Pink Pastel & Rose + Crisp White** (`docs/DESIGN.md`) — nol latar belakang hitam/gelap.
5. **Verifikasi Wajib Setelah Setiap Issue:** Jalankan berurutan dan pastikan semuanya exit code `0`:
   ```powershell
   npm run validate:content
   npm run lint
   npm run build
   ```

---

## 3. Matriks Prioritas & Urutan Eksekusi

Kerjakan issue secara berurutan dari atas ke bawah (**P0 → P1 → P2**):

| ID | Prioritas | Kategori | Ringkasan Issue | File Utama | Status |
|---|---|---|---|---|---|
| `ISS-01` | **P0 — High** | Bug / Stability | Data `localStorage` rusak (`version: 1`) melewati `migrate()` → crash layar putih | `src/store/progressStore.ts` | [x] |
| `ISS-02` | **P0 — High** | Security | Tidak ada HTTP Security Headers di Express API & `vercel.json` | `server/app.ts`, `vercel.json` | [x] |
| `ISS-03` | **P0 — High** | Security / Deps | Jumlah key `answers` tidak dibatasi (`2000` key lolos `200`) + mitigasi `zod` (`GHSA-mrhx-c7xc-m3w5`) | `shared/schemas.ts`, `server/utils/grading.ts` | [x] |
| `ISS-04` | **P0 — High** | Bug / UX | Tidak ada `errorElement` di Router + raw `ZodError` JSON bocor ke `ErrorState` + `AbortSignal` | `src/router.tsx`, `src/lib/api.ts`, `src/hooks/useChapters.ts` | [x] |
| `ISS-05` | **P1 — Medium** | Bug / Perf | `useSpeech()` mendaftarkan 28–39 listener `voiceschanged` per halaman + bug GC Chromium pada `utterance` | `src/hooks/useSpeech.ts` | [x] |
| `ISS-06` | **P1 — Medium** | Performance | Bundle JS awal `535.64 kB` (> 500 kB Vite limit) karena semua rute dimuat eager | `src/router.tsx`, `vite.config.ts` | [x] |
| `ISS-07` | **P1 — Medium** | Bug / UX | Tab `Bab` dan `Lanjut` di `MobileBottomNav` aktif bersamaan saat 11 bab sudah lulus | `src/components/layout/MobileBottomNav.tsx` | [x] |
| `ISS-08` | **P2 — Low** | Bug / UX | `QuizPage` tidak memperbarui `lastVisitedSlug` saat dibuka langsung lewat URL | `src/pages/QuizPage.tsx` | [x] |
| `ISS-09` | **P2 — Low** | Bug / Config | Parsing `PORT` di `server/local.ts` menghasilkan `0` / `NaN` bila env tidak valid | `server/local.ts` | [x] |
| `ISS-10` | **P2 — Low** | UX / Ops | Tombol `Reset Progres` tetap aktif saat progres kosong (selesai) + sisa deploy Vercel (`Step 18`) | `src/pages/ChaptersPage.tsx`, `docs/DEVELOPMENT_PLAN.md` | [ ] *(UI done; sisa deploy Vercel)* |

---

## 4. Detail Issue (High-Level Actionable Spec)

---

### `ISS-01` — Crash Layar Putih Saat Data `localStorage` (`version: 1`) Rusak

- **Prioritas:** `P0 — High` | **Kategori:** Bug / Stability / Defensive Security
- **Lokasi:** `src/store/progressStore.ts` (baris 85–141, 196–208)
- **Akar Masalah:**
  Pada middleware `persist` Zustand, fungsi `migrate()` **hanya dipanggil jika nomor versi berbeda** (`persistedVersion !== 1`). Jika pengguna memiliki data `dasarenglish-progress-v1` dengan `version: 1` yang bentuknya rusak (misalnya `quizResults: null` atau `completedLessonIds: "abc"` akibat korupsi storage/ekstensi browser), Zustand langsung menggabungkannya tanpa sanitasi.
  - **Bukti Reproduksi:** Menyimpan `{"state":{"completedLessonIds":"CORRUPTED","quizResults":null,"speechRate":999},"version":1}` menyebabkan crash `TypeError: Cannot read properties of null (reading 'pronouns')`.
  - Selain itu, `sanitizePersistedProgress()` belum menolak key berbahaya (`__proto__`, `constructor`, `prototype`) dan belum memvalidasi angka `Number.isFinite(...)` / rentang nilai (`bestPercentage` `0..100`, `attempts >= 0`).
- **Langkah Perbaikan (High-Level):**
  1. Tambahkan opsi `merge` pada konfigurasi `persist` di `src/store/progressStore.ts`:
     - Panggil `sanitizePersistedProgress(persistedState)` lalu gabungkan dengan `currentState` (mempertahankan seluruh action functions dari `currentState`).
  2. Perketat `sanitizePersistedProgress()`:
     - Abaikan key `slug` yang bernilai `'__proto__'`, `'constructor'`, atau `'prototype'`, atau yang tidak cocok regex `/^[a-z0-9-]+$/`.
     - Pastikan semua field numerik lulus `Number.isFinite(...)`, `totalQuestions > 0`, `bestScore` di-clamp `0..totalQuestions`, `bestPercentage` di-clamp `0..100`, dan `attempts >= 0`.
- **Kriteria Lulus (Acceptance Criteria):**
  - [ ] Memuat app dengan data rusak ber-`version: 1` (`quizResults: null`, `completedLessonIds: "bad"`, `speechRate: 999`) tidak menyebabkan crash dan otomatis jatuh ke state aman (`[]`, `{}`, `1`, `null`).
  - [ ] Progres valid yang sudah tersimpan sebelumnya tetap terbaca normal setelah refresh.

---

### `ISS-02` — Tidak Ada HTTP Security Headers pada API dan Static SPA

- **Prioritas:** `P0 — High` | **Kategori:** Security
- **Lokasi:** `server/app.ts` (baris 14–18), `vercel.json` (baris 1–15)
- **Akar Masalah:**
  Hasil inspeksi response `GET /api/health` menunjukkan seluruh header proteksi dasar bernilai `null`:
  `x-content-type-options: null`, `x-frame-options: null`, `referrer-policy: null`, `content-security-policy: null`.
  Tanpa header ini, aplikasi lebih rentan terhadap clickjacking, MIME-sniffing, dan injeksi skrip pihak ketiga.
- **Langkah Perbaikan (High-Level):**
  1. Di `server/app.ts` (tanpa menambah paket `helmet` agar allowlist terjaga), tambahkan middleware ringan sebelum definisi route yang menetapkan:
     - `X-Content-Type-Options: nosniff`
     - `X-Frame-Options: DENY`
     - `Referrer-Policy: strict-origin-when-cross-origin`
     - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
  2. Di `vercel.json`, tambahkan blok `"headers"` untuk `source: "/(.*)"` dengan header yang sama ditambah `Content-Security-Policy` yang tetap mengizinkan Google Fonts & Material Symbols:
     - `default-src 'self'`
     - `script-src 'self'`
     - `style-src 'self' 'unsafe-inline' https://fonts.googleapis.com`
     - `font-src 'self' https://fonts.gstatic.com`
     - `img-src 'self' data:`
     - `connect-src 'self'`
     - `frame-ancestors 'none'`
- **Kriteria Lulus (Acceptance Criteria):**
  - [ ] `GET /api/health` dan `GET /api/chapters` mengembalikan `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, dan `Referrer-Policy: strict-origin-when-cross-origin`.
  - [ ] Google Fonts (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`), `Material Symbols Outlined`, Toast, dan Web Speech API tetap berjalan normal tanpa error CSP di console browser.

---

### `ISS-03` — Batas Jumlah Key `answers` Tidak Terbatas & Mitigasi Advisory `zod` (`GHSA-mrhx-c7xc-m3w5`)

- **Prioritas:** `P0 — High` | **Kategori:** Security / Input Validation / Dependency Audit
- **Lokasi:** `shared/schemas.ts` (baris 193–195), `server/routes/chapters.ts` (baris 42–75), `server/utils/grading.ts` (baris 58–64), `package.json` (baris 26)
- **Akar Masalah:**
  1. `CheckQuizRequestSchema` (`z.record(z.string().min(1), z.string().max(300))`) tidak membatasi jumlah key maupun panjang key. Uji probe membuktikan payload berisi **2.000 key acak** (`22.9 KB`) tetap lolos HTTP `200`.
  2. `npm audit` melaporkan 1 vulnerability `high` pada `zod <4.6.6` (`GHSA-mrhx-c7xc-m3w5`: konsumsi memori berlebih saat memvalidasi koleksi besar).
     - **PENTING:** **JANGAN** menjalankan `npm audit fix --force`, karena itu menaikkan `zod` ke `v4` (breaking change terhadap `@hookform/resolvers@^3.10.0` dan melanggar Allowlist `DEVELOPMENT_PLAN.md` Bagian 5).
  3. Di `server/utils/grading.ts`, pembacaan `answers[question.id]` lebih aman memakai `Object.hasOwn(answers, question.id)`.
- **Langkah Perbaikan (High-Level):**
  1. Di `server/routes/chapters.ts` (sebelum memanggil `CheckQuizRequestSchema.safeParse(req.body)`), lakukan pre-check ringan: pastikan `req.body?.answers` adalah plain object dengan `Object.keys(req.body.answers).length <= 20`. Jika melebihi 20 key, langsung kembalikan `400 VALIDATION_ERROR` sebelum masuk ke Zod (memitigasi `GHSA-mrhx-c7xc-m3w5` sebelum parser Zod berjalan).
  2. Di `shared/schemas.ts`, perketat `CheckQuizRequestSchema` menjadi key `z.string().min(1).max(64)` dan tambahkan `.refine((obj) => Object.keys(obj).length <= 20, 'Jumlah jawaban melebihi batas.')`.
  3. Di `server/utils/grading.ts`, ganti `const rawAnswer = answers[question.id] ?? '';` menjadi `const rawAnswer = Object.hasOwn(answers, question.id) ? answers[question.id] : '';`.
  4. *(Opsional, butuh persetujuan user)*: Catat rencana upgrade terkoordinasi `zod@^4.6.7` + `@hookform/resolvers@^5.x` untuk rilis V2 setelah disetujui user.
- **Kriteria Lulus (Acceptance Criteria):**
  - [ ] `POST /api/chapters/pronouns/check` dengan `21` atau `2000` key ditolak dengan HTTP `400` (`code: "VALIDATION_ERROR"`).
  - [ ] `POST /api/chapters/pronouns/check` dengan `10` jawaban valid maupun jawaban parsial (`0..10` key) tetap mengembalikan HTTP `200` dengan skor akurat.
  - [ ] `package.json` tetap 100% cocok dengan allowlist (tidak ada paket tambahan/upgrade tanpa izin).

---

### `ISS-04` — Tidak Ada Error Boundary di Router, Raw `ZodError` Bocor ke UI, dan `fetch` Tanpa `AbortSignal`

- **Prioritas:** `P0 — High` | **Kategori:** Bug / Resilience / UX
- **Lokasi:** `src/router.tsx` (baris 9–21), `src/lib/api.ts` (baris 29–104), `src/hooks/useChapters.ts` (baris 13–36)
- **Akar Masalah:**
  1. `src/router.tsx` tidak mendefinisikan `errorElement`. Bila terjadi runtime error tak terduga atau gagal memuat chunk setelah deployment baru, pengguna melihat layar error mentah React Router beserta stack trace teknis.
  2. `src/lib/api.ts` baris 75 memakai `schema.parse(payload)`. Jika server/proxy mengembalikan payload tidak valid (atau HTML error page berstatus 200), `ZodError` melempar string JSON teknis yang langsung ditampilkan di `ErrorState`.
  3. `getChapters` & `getChapterBySlug` belum meneruskan `signal` dari TanStack Query (`queryFn: ({ signal }) => ...`) ke `fetch`.
- **Langkah Perbaikan (High-Level):**
  1. Buat komponen `RouteErrorFallback` (menggunakan komponen/tema `ErrorState` Putih-Pink + tombol `"Muat Ulang Halaman"` dan `"Kembali ke Beranda"`), lalu pasang sebagai `errorElement` pada root route di `src/router.tsx`.
  2. Di `src/lib/api.ts`, ganti `return schema.parse(payload)` menjadi `schema.safeParse(payload)`; jika gagal, lempar `new ApiError(502, 'INVALID_RESPONSE', 'Respons server tidak sesuai format. Silakan coba lagi.')`.
  3. Tambahkan parameter opsional `signal?: AbortSignal` pada `getChapters(signal)` dan `getChapterBySlug(slug, signal)`, teruskan ke `fetch`, dan jangan ubah `AbortError` menjadi pesan error jaringan palsu. Sambungkan `({ signal })` di `src/hooks/useChapters.ts`.
- **Kriteria Lulus (Acceptance Criteria):**
  - [ ] Payload HTTP 200 yang tidak valid (mis. `{}`) menampilkan pesan ramah Bahasa Indonesia di `ErrorState`, bukan JSON `ZodError`.
  - [ ] Runtime error di dalam route tertangkap oleh `RouteErrorFallback` bertema Putih-Pink (tanpa stack trace mentah).
  - [ ] Berpindah halaman cepat membatalkan request sebelumnya tanpa warning di console.

---

### `ISS-05` — Listener `voiceschanged` Berlebih (Hingga 39× per Halaman) & Bug Chromium GC pada Web Speech API

- **Prioritas:** `P1 — Medium` | **Kategori:** Bug / Performance / Browser Compatibility
- **Lokasi:** `src/hooks/useSpeech.ts` (baris 102–189), `src/components/common/AudioButton.tsx` (baris 19)
- **Akar Masalah:**
  1. Setiap `AudioButton` memanggil `useSpeech()`. Hasil audit konten menunjukkan:
     - `simple-past-m1` merender **39** `AudioButton` sekaligus.
     - `numbers-m1` merender **35** `AudioButton` sekaligus.
     - `pronouns-m2` merender **31** `AudioButton` sekaligus.
     - `alphabet-greetings-m1` merender **28** `AudioButton` sekaligus.
     Akibatnya, hingga **39 listener `voiceschanged`** dan `selectedVoiceRef` duplikat didaftarkan secara bersamaan setiap membuka halaman materi.
  2. Di `speak()`, objek `utterance` hanya disimpan sebagai variabel lokal. Pada browser berbasis Chromium, Garbage Collector diketahui dapat menghapus `utterance` sebelum event `onend` terpanggil sehingga tombol `AudioButton` macet di state "sedang memutar" (`stop_circle`).
  3. Di beberapa WebView / Safari versi lama, `speechSynthesis.addEventListener` belum didukung penuh sehingga perlu fallback aman.
- **Langkah Perbaikan (High-Level):**
  1. Pindahkan cache voice (`cachedEnglishVoice`) dan pendaftaran listener `voiceschanged` ke **singleton tingkat modul** di `src/hooks/useSpeech.ts` (hanya 1 listener untuk seluruh aplikasi, dengan proteksi `typeof window.speechSynthesis.addEventListener === 'function'`).
  2. Simpan `let activeUtterance: SpeechSynthesisUtterance | null = null;` di tingkat modul saat `speak()` dipanggil, lalu bersihkan (`activeUtterance = null`) pada `onend`, `onerror`, dan `stopAllSpeech()`.
  3. Pertahankan API publik `useSpeech()` dan `stopAllSpeech()` agar `AudioButton.tsx` dan `AppLayout.tsx` tidak perlu diubah kontraknya.
- **Kriteria Lulus (Acceptance Criteria):**
  - [ ] Membuka Bab 1, Bab 2, Bab 3, dan Bab 10 hanya mendaftarkan **1** listener `voiceschanged`.
  - [ ] Memutar beberapa tombol suara berturut-turut dan menekan tombol stop selalu mengembalikan state tombol ke idle (`volume_up`) dengan andal.

---

### `ISS-06` — Ukuran Bundle JS Awal `535.64 kB` Melewati Batas 500 kB Vite

- **Prioritas:** `P1 — Medium` | **Kategori:** Performance / Build Optimization
- **Lokasi:** `src/router.tsx` (baris 1–21), `vite.config.ts` (baris 5–16)
- **Akar Masalah:**
  `npm run build` saat ini menghasilkan 1 chunk monolitik `dist/assets/index-*.js` sebesar **`535.64 kB`** (memunculkan warning Vite `Some chunks are larger than 500 kB`). Pengguna yang hanya membuka Beranda (`/`) dipaksa mengunduh `react-hook-form`, `@hookform/resolvers`, dan seluruh komponen kuis/materi sejak awal.
- **Langkah Perbaikan (High-Level):**
  1. Terapkan **route-level code splitting** di `src/router.tsx` menggunakan `React.lazy` + `<Suspense fallback={<LoadingState />}>` (atau properti `lazy` bawaan React Router v7) minimal untuk `LessonPage` dan `QuizPage` (serta `ChaptersPage`).
  2. *(Opsional)* Tambahkan `build.rollupOptions.output.manualChunks` ringan di `vite.config.ts` jika masih diperlukan untuk memisahkan `react`/`react-dom`/`react-router` dari kode aplikasi.
- **Kriteria Lulus (Acceptance Criteria):**
  - [ ] `npm run build` selesai dengan **0 warning** ukuran chunk (`< 500 kB` per chunk).
  - [ ] Navigasi ke `/`, `/bab`, `/bab/pronouns`, dan `/bab/pronouns/latihan` tetap mulus tanpa flicker/error.

---

### `ISS-07` — Tab `Bab` dan `Lanjut` Aktif Bersamaan di `MobileBottomNav` Saat Semua 11 Bab Lulus

- **Prioritas:** `P1 — Medium` | **Kategori:** Bug / UI State
- **Lokasi:** `src/components/layout/MobileBottomNav.tsx` (baris 12–17, 47–90)
- **Akar Masalah:**
  Saat semua 11 bab sudah lulus, `getRecommendedChapterSlug()` mengembalikan `null` sehingga `continueTo` jatuh ke `'/bab'`. Karena tab `Bab` juga mengarah ke `to="/bab"` dan tab `Lanjut` tidak membedakan kondisi ini, pada halaman `/bab` **kedua tab (`Bab` dan `Lanjut`) menyala aktif secara bersamaan**.
- **Langkah Perbaikan (High-Level):**
  1. Gunakan `useLocation()` di `MobileBottomNav.tsx` (atau logika kelas aktif eksplisit pada tab `Lanjut`):
     - Tab `Lanjut` hanya dianggap aktif jika `recommendedSlug !== null` **dan** `pathname.startsWith(`/bab/${recommendedSlug}`)`.
     - Jika `recommendedSlug === null` (semua 11 bab lulus), tab `Lanjut` tetap mengarah ke `/bab` tetapi tidak ikut menyala aktif saat pengguna berada di `/bab` (biarkan tab `Bab` yang aktif).
- **Kriteria Lulus (Acceptance Criteria):**
  - [ ] Pada viewport `375px` dengan kondisi seluruh 11 bab lulus, mengunjungi `/bab` hanya menyorot **1 tab** (`Bab`).
  - [ ] Mengunjungi `/bab/pronouns` atau `/bab/pronouns/latihan` (saat `pronouns` adalah rekomendasi aktif) menyorot tab `Lanjut`.

---

### `ISS-08` — `QuizPage` Tidak Memperbarui `lastVisitedSlug` Saat Dibuka Langsung

- **Prioritas:** `P2 — Low` | **Kategori:** Bug / UX Consistency
- **Lokasi:** `src/pages/QuizPage.tsx` (baris 269–302)
- **Akar Masalah:**
  `setLastVisitedSlug(slug)` saat ini hanya dipanggil di `LessonPage.tsx`. Jika pengguna langsung membuka URL latihan seperti `/bab/simple-past/latihan` (mis. lewat bookmark atau riwayat browser) lalu kembali ke Beranda (`/`), kartu progres dan tombol "Lanjutkan" tidak mengenali `simple-past` sebagai bab terakhir yang dikunjungi.
- **Langkah Perbaikan (High-Level):**
  1. Di `QuizPage.tsx`, ambil `setLastVisitedSlug` dari `useProgressStore` dan tambahkan `useEffect` yang memanggil `setLastVisitedSlug(chapterSlug)` ketika `data?.chapter.slug` tersedia (identik dengan pola di `LessonPage.tsx` baris 36–42).
- **Kriteria Lulus (Acceptance Criteria):**
  - [ ] Membuka `/bab/simple-past/latihan` pada sesi baru lalu kembali ke `/` menampilkan tombol CTA `"Lanjutkan Bab 10: Masa Lampau"`.

---

### `ISS-09` — Parsing `PORT` di `server/local.ts` Tidak Aman Terhadap Nilai Kosong/Invalid

- **Prioritas:** `P2 — Low` | **Kategori:** Bug / Configuration
- **Lokasi:** `server/local.ts` (baris 4)
- **Akar Masalah:**
  `const PORT = Number(process.env.PORT ?? 3001);` akan menghasilkan `0` (port acak OS) bila `PORT=""` dan `NaN` bila `PORT="abc"`.
- **Langkah Perbaikan (High-Level):**
  1. Parse dan validasi `PORT`:
     ```ts
     const parsedPort = Number(process.env.PORT);
     const PORT =
       Number.isInteger(parsedPort) && parsedPort > 0 && parsedPort <= 65535
         ? parsedPort
         : 3001;
     ```
- **Kriteria Lulus (Acceptance Criteria):**
  - [ ] Menjalankan `PORT="" npm run dev:server` atau `PORT=abc npm run dev:server` tetap aman berjalan di port `3001`.

---

### `ISS-10` — Tombol `Reset Progres` Aktif Saat Progres Kosong & Penyelesaian Deploy Vercel (`Step 18`)

- **Prioritas:** `P2 — Low` | **Kategori:** UX Polish / Operations
- **Lokasi:** `src/pages/ChaptersPage.tsx` (baris 74–84, 115–122), `docs/DEVELOPMENT_PLAN.md` (baris 544–545), `docs/PRD.md` (baris 855)
- **Akar Masalah:**
  1. Di `ChaptersPage.tsx`, tombol `Reset Progres` tetap aktif dan memunculkan dialog `window.confirm` + toast `"Progres belajar telah direset."` meskipun pengguna belum memiliki progres sama sekali.
  2. Folder proyek belum memiliki repository Git tersendiri (`git init`) dan belum di-deploy ke Vercel, sehingga 2 item akhir pada `Step 18` (`docs/DEVELOPMENT_PLAN.md`) dan 1 item akhir pada `docs/PRD.md` Bagian 13 masih berstatus `[ ]`.
- **Langkah Perbaikan (High-Level):**
  1. Di `ChaptersPage.tsx`, hitung `hasAnyProgress = completedLessonIds.length > 0 || Object.keys(quizResults).length > 0 || lastVisitedSlug !== null;` lalu nonaktifkan tombol (`disabled={!hasAnyProgress}`) dengan styling disabled yang jelas (dan `aria-disabled`).
  2. Inisialisasi Git di root proyek (`git init -b main`), pastikan `prompt.md` tidak ter-commit bila hanya catatan lokal, push ke GitHub, import ke Vercel (tanpa perlu mengisi env var), lalu jalankan smoke test produksi:
     - `GET https://<domain>.vercel.app/api/health` → `200` (`chapterCount: 11`)
     - `GET https://<domain>.vercel.app/api/chapters` → `200` (`11` bab)
     - Hard-refresh `https://<domain>.vercel.app/bab/pronouns` dan `/bab/pronouns/latihan` → `200` (bukan 404)
     - Submit kuis & uji pemutaran suara di produksi.
  3. Setelah produksi terverifikasi, centang item tersisa di `docs/DEVELOPMENT_PLAN.md` dan `docs/PRD.md` Bagian 13.
- **Kriteria Lulus (Acceptance Criteria):**
  - [ ] Saat progres kosong, tombol `Reset Progres` dalam status disabled dan tidak memunculkan dialog konfirmasi.
  - [ ] Website live di Vercel, seluruh endpoint `/api/*` dan hard-refresh SPA lulus smoke test, serta seluruh checklist `DEVELOPMENT_PLAN.md` & `PRD.md` Bagian 13 tercentang `100%`.

---

## 5. Daftar Periksa Akhir Setelah Semua Issue Ditutup

- [x] `ISS-01` s.d. `ISS-09` + bagian UI `ISS-10` seluruhnya selesai dan diverifikasi *(sisa deploy Vercel produksi pada `ISS-10`)*.
- [x] `npm run validate:content` lulus (`exit code 0`).
- [x] `npm run lint` lulus (`0 error`, `0 warning`).
- [x] `npm run build` lulus (`exit code 0`, **0 warning chunk > 500 kB**).
- [x] Uji responsif ulang di `375x812`, `768x1024`, dan `1440x900` (nol overflow, nol console error).
- [x] `git status` bersih dari `.env` maupun kredensial apa pun.
