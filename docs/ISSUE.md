# ISSUE.md — Audit Kode, Debugging, Keamanan & Saran Penambahan Materi (Polkadot)

**Tanggal Audit:** 2026-12-01 (Audit Putaran 2 — Pasca Commit `3628c8f`)  
**Auditor:** Senior Engineering Review  
**Acuan Dokumen:** `docs/PRD.md`, `docs/DESIGN.md`, `docs/DATABASE_DESIGN.md`, `docs/API_DOCUMENTATION.md`, `docs/DEVELOPMENT_PLAN.md`, `docs/content/bab-01..11.md`  
**Target Eksekutor:** Programmer Junior / AI Model Hemat  
**Status Eksekusi:** **Seluruh `ISS-11`–`ISS-17`, `SUG-01`–`SUG-07` (Bab 12–17 → total 17 bab / 34 materi / 170 soal), dan Kamus Verb 1–2–3 (`/kamus-verb` + `GET /api/verbs`) SELESAI DIIMPLEMENTASIKAN & TERVERIFIKASI** *(sisa smoke test URL produksi Vercel pada `ISS-10`)*

---

## 1. Ringkasan Eksekutif

Hasil pemeriksaan ulang pasca-perbaikan putaran pertama (`ISS-01` s.d. `ISS-09` + rebrand **Polkadot** + scroll-to-top) menunjukkan fondasi aplikasi **sangat sehat**:
- `npm run validate:content`, `npm run lint`, dan `npm run build`: **Exit code `0`** (**0 warning chunk > 500 kB**; main chunk `463.42 kB`).
- Uji produksi lokal dengan header CSP dari `vercel.json` di Headless Edge: **0 console error**, **0 uncaught exception**, **0 horizontal overflow**, scroll-to-top instan berfungsi (`/` → `/bab` → `/bab/pronouns`: `scrollY = 0`), dan data rusak `localStorage` (`version: 1`) sudah tidak menyebabkan crash.
- Audit keamanan dasar: nol `.env`/secret, nol `dangerouslySetInnerHTML`, nol kebocoran kunci jawaban di `GET /api/chapters/:slug`, allowlist `package.json` 100% sesuai (`12` deps + `16` devDeps), tepat 1 fungsi serverless (`api/index.ts`).

Namun, audit lanjutan (code review, active debugging, security probing, dan audit mendalam terhadap seluruh 11 bab & 44 soal essay) menemukan:
- **7 Issue Teknis Baru (`ISS-11` s.d. `ISS-17`)** (`2 High`, `3 Medium`, `2 Low`) + sisa deploy Vercel pada `ISS-10`.
- **7 Saran Penambahan & Pengayaan Materi Kurikulum (`SUG-01` s.d. `SUG-07`)** untuk menutup celah penting level CEFR A0/A1 bagi pemula Indonesia.

---

## 2. Guardrail Wajib untuk Programmer Junior / AI Model Hemat

> **WAJIB DITAATI sebelum mulai mengerjakan issue mana pun:**

1. **Strict Library Allowlist:** **DILARANG** menambah paket npm di luar `docs/DEVELOPMENT_PLAN.md` Bagian 5 (12 `dependencies` + 16 `devDependencies`) tanpa izin tertulis user. **DILARANG menjalankan `npm audit fix --force`** (memecah `zod@3` + `@hookform/resolvers@3`).
2. **Zero-DB & Zero-Credential:** Jangan tambah database/ORM, jangan buat file `.env` berisi secret, dan jangan pakai `dangerouslySetInnerHTML`.
3. **Batas Lapisan & Import ESM:**
   - `src/` dilarang mengimpor dari `server/` atau `api/`.
   - Semua import relatif di `api/`, `server/`, `shared/`, dan `scripts/` **wajib berekstensi `.js`**.
4. **Tema Desain:** Wajib mempertahankan tema **All-Pink Pastel & Rose + Crisp White** (`docs/DESIGN.md`) — nol latar belakang hitam/gelap.
5. **Aturan Khusus Penambahan Bab (`SUG-01`..`SUG-06`):** Jangan langsung menambah Bab 12+ sebelum user menyetujui, karena `scripts/validate-content.ts` mengunci `ALL_CHAPTERS.length === 11` dan beberapa teks UI menyebut `"11 Bab"`.
6. **Gerbang Verifikasi Setelah Setiap Issue:**
   ```powershell
   npm run validate:content
   npm run lint
   npm run build
   ```

---

## 3. Matriks Prioritas Issue Teknis (`ISS-11` – `ISS-17` + `ISS-10`)

Kerjakan berurutan dari **P0 → P1 → P2**:

| ID | Prioritas | Kategori | Ringkasan Issue | File Utama | Status |
|---|---|---|---|---|---|
| `ISS-11` | **P0 — High** | Bug / Grading UX | **17 dari 44 soal Essay (38,6%)** menolak jawaban kalimat lengkap yang justru ditampilkan sebagai `sampleAnswer` | `server/data/chapters/bab-*.ts`, `scripts/validate-content.ts` | [x] |
| `ISS-12` | **P0 — High** | Security | `POST /check` masih meloloskan `2.000` top-level extra keys (`HTTP 200`) + CSP belum punya `base-uri`, `form-action`, `object-src` | `shared/schemas.ts`, `server/routes/chapters.ts`, `vercel.json` | [x] |
| `ISS-13` | **P1 — Medium** | Bug / Cross-Browser | `window.scrollTo({ behavior: 'instant' })` bisa melempar `TypeError` di Safari lama + `RouteErrorFallback` `<Link to="/">` no-op di `/` | `src/components/layout/AppLayout.tsx`, `src/pages/LessonPage.tsx`, `src/components/common/RouteErrorFallback.tsx` | [x] |
| `ISS-14` | **P1 — Medium** | Security / Store | Mutasi runtime `recordQuizResult` & `setLastVisitedSlug` belum memakai guard `isSafeSlug()` + `markLessonComplete` tanpa validasi format | `src/store/progressStore.ts` | [x] |
| `ISS-15` | **P1 — Medium** | Performance | `watch()` tanpa argumen di `QuizPage` me-render ulang seluruh 10 kartu soal di setiap ketikan huruf Essay | `src/pages/QuizPage.tsx` | [x] |
| `ISS-16` | **P2 — Low** | UX / Edge Case | Query param `?materi=invalid` tidak dibersihkan dari URL + scroll `Coba Lagi` di `QuizPage` masih `smooth` | `src/pages/LessonPage.tsx`, `src/pages/QuizPage.tsx` | [x] |
| `ISS-17` | **P2 — Low** | Docs / Sync | Ketidaksinkronan nama brand (`Polkadot` di kode vs `DasarEnglish` di `docs/`) | `docs/*.md` | [x] |
| `ISS-10` *(carry-over)* | **P2 — Low** | Ops / Deploy | Smoke test & centang selesai pada URL produksi Vercel (`Step 18` & `PRD.md` Bagian 13) | `docs/DEVELOPMENT_PLAN.md`, `docs/PRD.md` | [ ] |

*(Catatan: `ISS-01` s.d. `ISS-09` dan bagian UI `ISS-10` dari audit putaran pertama sudah selesai di commit `3628c8f`.)*

---

## 4. Detail Issue Teknis (High-Level Actionable Spec)

---

### `ISS-11` — 17 dari 44 Soal Essay Menolak Jawaban Kalimat Lengkap (`sampleAnswer` Tidak Ada di `acceptedAnswers`)

- **Prioritas:** `P0 — High` | **Kategori:** Bug / Grading Accuracy & Learner UX
- **Lokasi:** `server/data/chapters/bab-01-*.ts` s.d. `bab-11-*.ts`, `scripts/validate-content.ts`
- **Akar Masalah & Bukti Reproduksi:**
  Audit otomatis terhadap seluruh 44 soal essay menemukan **17 soal (38,6%)** di mana `sampleAnswer` yang ditampilkan ke pengguna **tidak lulus** jika dimasukkan ke `gradeChapterQuiz()`:
  - Bab 1: `alphabet-greetings-q7` (`["name"]` vs `"My name is Rina."`), `q8` (`["from"]` vs `"Where are you from?"`), `q10` (`["evening"]` vs `"Good evening!"`)
  - Bab 3: `pronouns-q7` (`["we"]` vs `"We are friends."`), `q8` (`["her"]` vs `"Andi calls her every day."`), `q9` (`["mine"]` vs `"This book is mine."`)
  - Bab 4: `to-be-q7` (`["are"]` vs `"My parents are teachers."`)
  - Bab 5: `articles-q7` (`["an"]` vs `"an egg"`), `q8` (`["a"]` vs `"a uniform"`), `q9` (`["the"]` vs `"The cat is sleeping."`)
  - Bab 6: `singular-plural-q10` (`["many"]` vs `"How many books do you have?"`)
  - Bab 7: `demonstratives-q10` (`["those"]` vs `"Those houses are big."`)
  - Bab 8: `simple-present-q7` (`["watches"]` vs `"He watches TV every night."`), `q10` (`["has"]` vs `"My sister has a new bag."`)
  - Bab 9: `present-continuous-q8` (`["is reading"]` vs `"He is reading a book now."`)
  - Bab 11: `simple-future-q7` (`["won't"]` vs `"I won't forget your birthday."`), `q8` (`["is going to"]` vs `"She is going to buy a new phone next month."`)

  **Dampak UX:** Jika pemula mengetik kalimat lengkap yang benar (mis. `"My name is Rina."`), sistem menilainya **Salah** lalu menampilkan *"Salah — Contoh jawaban: My name is Rina."* — sangat membingungkan bagi pemula.
- **Langkah Perbaikan (High-Level):**
  1. Pada ke-17 soal essay di atas (beserta file sumber `docs/content/bab-*.md` agar tetap sinkron), tambahkan versi kalimat lengkap (`sampleAnswer` versi lowercase) ke dalam array `acceptedAnswers` — sehingga baik jawaban isi-kosong (1–3 kata) **maupun** kalimat lengkap sama-sama dinilai benar.
  2. Pada `scripts/validate-content.ts`, tambahkan **Invariant #11**: untuk setiap soal `essay` di seluruh bab, pastikan `normalizeEssayAnswer(question.sampleAnswer)` cocok dengan minimal satu item di `question.acceptedAnswers`.
- **Kriteria Lulus (Acceptance Criteria):**
  - [ ] `npm run validate:content` lulus dengan Invariant #11 aktif (0 mismatch dari 44 soal essay).
  - [ ] Menjawab `pronouns-q7` dengan `"we"` **atau** `"We are friends."` keduanya dinilai **Benar**.

---

### `ISS-12` — Validasi Strict Top-Level Payload API & Penguatan Directive CSP (`vercel.json`)

- **Prioritas:** `P0 — High` | **Kategori:** Security
- **Lokasi:** `shared/schemas.ts` (baris 193–200), `server/routes/chapters.ts` (baris 58–85), `vercel.json` (baris 17–19)
- **Akar Masalah & Bukti Reproduksi:**
  1. Uji probe keamanan membuktikan `POST /api/chapters/pronouns/check` dengan **2.000 extra top-level keys** (`{"answers":{"pronouns-q1":"C"},"x0":1,...,"x1999":1}`) masih mengembalikan **`HTTP 200`** karena pre-check hanya memeriksa `req.body.answers` dan `CheckQuizRequestSchema` belum memakai `.strict()`.
  2. Header `Content-Security-Policy` di `vercel.json` sudah bekerja tanpa error console, namun belum menyertakan 3 directive pertahanan standar OWASP: `base-uri 'self'`, `form-action 'self'`, dan `object-src 'none'`.
- **Langkah Perbaikan (High-Level):**
  1. Di `server/routes/chapters.ts`, sebelum memanggil Zod, tambahkan pengecekan bahwa `req.body` adalah plain object dengan `Object.keys(req.body).length <= 5` (jika lebih, langsung kembalikan `400 VALIDATION_ERROR`).
  2. Di `shared/schemas.ts`, tambahkan `.strict()` pada `CheckQuizRequestSchema` agar field asing di root JSON ditolak dengan `400 VALIDATION_ERROR`.
  3. Di `vercel.json`, lengkapi nilai `Content-Security-Policy` menjadi:
     `default-src 'self'; base-uri 'self'; form-action 'self'; object-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'`
- **Kriteria Lulus (Acceptance Criteria):**
  - [ ] `POST /api/chapters/pronouns/check` dengan extra top-level key (`{"answers":{},"extra":1}` atau `2.000` key) mengembalikan `HTTP 400` (`VALIDATION_ERROR`).
  - [ ] `POST /api/chapters/pronouns/check` dengan payload standar `{"answers":{...}}` tetap `HTTP 200`.
  - [ ] Aplikasi di production build + header `vercel.json` tetap berjalan dengan `0` error CSP di console browser.

---

### `ISS-13` — Kompatibilitas `scrollTo({ behavior: 'instant' })` di Safari Lama & Pemulihan Error di `RouteErrorFallback`

- **Prioritas:** `P1 — Medium` | **Kategori:** Bug / Cross-Browser Compatibility
- **Lokasi:** `src/components/layout/AppLayout.tsx` (baris 8), `src/pages/LessonPage.tsx` (baris 93), `src/components/common/RouteErrorFallback.tsx` (baris 27–33)
- **Akar Masalah:**
  1. `window.scrollTo({ top: 0, left: 0, behavior: 'instant' })` dapat melempar `TypeError` di Safari < 15.4 dan sebagian Android WebView karena `'instant'` belum ada di enum `ScrollBehavior` lama. Padahal `window.scrollTo(0, 0)` bersifat **instan** dan didukung 100% browser sejak awal.
  2. Di `RouteErrorFallback.tsx`, tombol `"Kembali ke Beranda"` memakai `<Link to="/">`. Jika error terjadi saat pengguna sudah berada di `/`, mengklik `<Link to="/">` tidak melakukan navigasi atau reset ErrorBoundary.
- **Langkah Perbaikan (High-Level):**
  1. Ganti `window.scrollTo({ top: 0, left: 0, behavior: 'instant' })` menjadi `window.scrollTo(0, 0)` di `src/components/layout/AppLayout.tsx` dan `src/pages/LessonPage.tsx`.
  2. Di `src/components/common/RouteErrorFallback.tsx`, ganti `<Link to="/">` menjadi `<a href="/">` (full page reload ke beranda agar selalu pulih dari error state apa pun).
- **Kriteria Lulus (Acceptance Criteria):**
  - [ ] Ganti halaman (`/`, `/bab`, `/bab/:slug`, `?materi=...`, Back/Forward) tetap langsung melompat ke `scrollY === 0` secara instan tanpa opsi `'instant'`.
  - [ ] Mengklik `"Kembali ke Beranda"` di `RouteErrorFallback` selalu memuat ulang aplikasi bersih di `/`.

---

### `ISS-14` — Guard Runtime `isSafeSlug()` & Validasi Format pada Mutasi `progressStore.ts`

- **Prioritas:** `P1 — Medium` | **Kategori:** Security / State Integrity
- **Lokasi:** `src/store/progressStore.ts` (baris 172–217)
- **Akar Masalah:**
  Helper `isSafeSlug()` baru dipasang pada jalur hidrasi `sanitizePersistedProgress()`, belum dipasang pada mutasi runtime `recordQuizResult(slug, ...)` dan `setLastVisitedSlug(slug)`. Selain itu, `markLessonComplete(lessonId)` belum memvalidasi format string `lessonId`.
- **Langkah Perbaikan (High-Level):**
  1. Di `recordQuizResult`: tambahkan `if (!isSafeSlug(slug)) return state;` di awal updater.
  2. Di `setLastVisitedSlug`: tambahkan `if (!isSafeSlug(slug)) return;` sebelum `set(...)`.
  3. Di `markLessonComplete`: pastikan `lessonId` cocok pola `/^[a-z0-9-]+-m\d+$/` sebelum dimasukkan ke `completedLessonIds`.
- **Kriteria Lulus (Acceptance Criteria):**
  - [ ] Pemanggilan `setLastVisitedSlug('__proto__')` atau `recordQuizResult('../bad', 10, 10)` diabaikan secara aman tanpa mengubah state.
  - [ ] Seluruh 11 bab (`alphabet-greetings` s.d. `simple-future`) dan 22 `lessonId` (`*-m1`, `*-m2`) tetap tersimpan normal.

---

### `ISS-15` — Optimasi Re-Render Input Essay pada `QuizPage.tsx`

- **Prioritas:** `P1 — Medium` | **Kategori:** Performance / React Rendering
- **Lokasi:** `src/pages/QuizPage.tsx` (baris 68)
- **Akar Masalah:**
  `const watchedValues = watch();` berlangganan perubahan **semua** 10 field form. Akibatnya, mengetik 1 huruf saja pada soal Essay (Q7–Q10) menyebabkan seluruh `QuizForm` dan 6 kartu `MultipleChoiceItem` ikut re-render di setiap keystroke.
- **Langkah Perbaikan (High-Level):**
  1. Gunakan `useWatch` dari `react-hook-form` (hanya mengamati array ID 6 soal Pilihan Ganda, bukan 4 soal Essay), atau buat komponen pembungkus tipis untuk 6 pilihan ganda agar pengetikan di input Essay tidak memicu re-render kartu Pilihan Ganda.
- **Kriteria Lulus (Acceptance Criteria):**
  - [ ] Mengetik di soal Essay Q7–Q10 terasa responsif, validasi Zod & submit kuis tetap bekerja 100% identik.
  - [ ] Memilih opsi Pilihan Ganda tetap langsung menampilkan highlight border rose pink (`#DB2777`).

---

### `ISS-16` — Pembersihan Query Param `?materi=` Tidak Valid & Konsistensi Scroll di `QuizPage`

- **Prioritas:** `P2 — Low` | **Kategori:** UX / Edge Case
- **Lokasi:** `src/pages/LessonPage.tsx` (baris 73–77), `src/pages/QuizPage.tsx` (baris 93, 115)
- **Akar Masalah:**
  1. Mengakses `/bab/pronouns?materi=tidak-ada` tetap mempertahankan `?materi=tidak-ada` di address bar walaupun konten fallback ke `pronouns-m1`.
  2. Di `QuizPage.tsx`, setelah submit dan saat klik `Coba Lagi`, scroll masih memakai `behavior: 'smooth'`.
- **Langkah Perbaikan (High-Level):**
  1. Di `LessonPage.tsx`, tambahkan `useEffect` untuk membersihkan parameter `?materi` lewat `setSearchParams({}, { replace: true })` jika `requestedLessonId` ada tetapi tidak cocok dengan `lesson.id` mana pun di bab tersebut.
  2. *(Opsional sesuai preferensi UX)* Ubah `window.scrollTo({ top: 0, behavior: 'smooth' })` di `QuizPage.tsx` menjadi `window.scrollTo(0, 0)` agar seragam instan.
- **Kriteria Lulus (Acceptance Criteria):**
  - [ ] Membuka `/bab/pronouns?materi=ngawur` otomatis membersihkan URL menjadi `/bab/pronouns` dan menampilkan `Materi 3.1`.

---

### `ISS-17` — Sinkronisasi Nama Brand (`DasarEnglish` → `Polkadot`) pada Dokumen `docs/`

- **Prioritas:** `P2 — Low` | **Kategori:** Documentation Consistency
- **Lokasi:** `docs/PRD.md`, `docs/DESIGN.md`, `docs/DATABASE_DESIGN.md`, `docs/API_DOCUMENTATION.md`, `docs/DEVELOPMENT_PLAN.md`
- **Akar Masalah:**
  Tampilan aplikasi (`index.html`, `Navbar.tsx`, `AppLayout.tsx`, `HomePage.tsx`, `favicon.svg`) sudah diubah ke **Polkadot**, sedangkan dokumen sumber kebenaran di `docs/` masih menyebut `DasarEnglish`. Jika programmer junior/AI lain membaca `docs/`, ada risiko mengembalikan teks ke `DasarEnglish`.
- **Langkah Perbaikan (High-Level):**
  1. Perbarui referensi nama brand tampilan di `docs/*.md` menjadi **Polkadot** (beri catatan eksplisit bahwa key `localStorage` tetap `'dasarenglish-progress-v1'` demi backward compatibility progres pengguna yang sudah ada).
- **Kriteria Lulus (Acceptance Criteria):**
  - [ ] Tidak ada konflik nama brand antara `docs/` dan kode UI di `src/`.

---

## 5. Audit Kurikulum & Saran Penambahan Materi (`SUG-01` – `SUG-07`)

> **Ringkasan Penilaian Pedagogis:**
> Kurikulum 11 bab saat ini (**Alfabet & Salam → Angka → Pronouns → To Be → Articles → Singular/Plural → Demonstratives → 4 Tenses Inti**) sudah **sangat solid sebagai fondasi tata bahasa dasar** dan sudah bersih dari kesalahan tata bahasa PDF lama.
>
> Namun, jika dibandingkan dengan standar **CEFR A0–A1** (Cambridge English / British Council LearnEnglish) khusus untuk **pemula Indonesia**, terdapat **6 topik inti percakapan & struktur kalimat sehari-hari yang belum tercakup**, plus **1 paket pengayaan ringan** untuk bab yang sudah ada.

### Tabel Rekomendasi Penambahan Materi

| ID | Prioritas | Jenis | Usulan Bab / Topik | Alasan Pedagogis (Khusus Pemula Indonesia) | Usulan Sub-Materi (`m1`, `m2`) |
|---|---|---|---|---|---|
| `SUG-01` | **Prioritas #1 (Wajib V1.1)** | Bab Baru (`Bab 12`) | **Kata Depan Waktu & Tempat** (`Prepositions: in, on, at` & lokasi dasar) — slug: `prepositions` | Kesalahan **paling umum** penutur Indonesia karena bahasa Indonesia hanya punya `"di"` & `"pada"` (sering salah: *"in Monday"*, *"at Jakarta"*, *"on 7 o'clock"*). | `m1`: Prepositions of Time (`at` jam, `on` hari/tanggal, `in` bulan/tahun/waktu hari)<br>`m2`: Prepositions of Place (`in`, `on`, `at`, `under`, `next to`, `between`, `behind`) |
| `SUG-02` | **Prioritas #2 (Wajib V1.1)** | Bab Baru (`Bab 13`) | **Kata Tanya (WH-Questions)** (`What, Where, When, Who, Why, How`) — slug: `wh-questions` | Bab 4 & 8–11 baru mengajarkan pertanyaan *Yes/No* (`Do you...?`, `Did you...?`). Percakapan nyata didominasi pertanyaan terbuka, dan pemula sering lupa auxiliary (*"Where you go?"* → `"Where do you go?"`). | `m1`: Arti & Penggunaan `What, Where, When, Who, Why, How` (+ `How much / How many`)<br>`m2`: Pola Kalimat WH-Questions dengan `to be` vs `do / does / did` |
| `SUG-03` | **Prioritas #3 (Sangat Disarankan)** | Bab Baru (`Bab 14`) | **There is / There are & Some / Any** — slug: `there-is-are` | Sambungan langsung dari Bab 6 (*Countable/Uncountable*) untuk mendeskripsikan keberadaan benda di sekitar (`There is a cat...`, `Are there any chairs?`, `some` vs `any`). | `m1`: `There is` / `There are` (Positif, Negatif, Tanya)<br>`m2`: Penggunaan `some` & `any` pada benda terhitung & tak terhitung |
| `SUG-04` | **Prioritas #4 (Disarankan)** | Bab Baru (`Bab 15`) | **Kata Kerja Bantu Dasar (Modals)** (`can, can't, must, should`) — slug: `basic-modals` | Sangat berguna untuk percakapan praktis (kemampuan, permintaan sopan, kewajiban, saran) dan mencegah kesalahan umum *"He cans swim"* (modal selalu diikuti `V1` tanpa `-s`). | `m1`: `can` & `can't` (Kemampuan & Permintaan Sopan)<br>`m2`: `must` & `should` (Kewajiban & Saran) |
| `SUG-05` | **Prioritas #5 (Disarankan)** | Bab Baru (`Bab 16`) | **Waktu, Hari, Bulan & Tanggal** (`Telling Time, Days, Months & Dates`) — slug: `time-dates` | Melengkapi Bab 2 (*Angka*). Pemula butuh cara membaca jam (`7:15 = a quarter past seven`, `7:30 = half past seven`), 7 hari, 12 bulan, dan pengucapan tanggal (`May 1st`). | `m1`: Hari, Bulan, dan Membaca Tanggal (`Monday–Sunday`, `January–December`)<br>`m2`: Membaca Jam (`o'clock`, `past`, `to`, `a.m. / p.m.`) |
| `SUG-06` | **Prioritas #6 (Pengayaan V2)** | Bab Baru (`Bab 17`) | **Kata Sifat, Urutan Kata & Perbandingan** (`Adjectives, Comparatives & Adverbs of Frequency`) — slug: `adjectives-comparatives` | Menjelaskan hukum urutan terbalik Indonesia vs Inggris (*"mobil merah"* → `"red car"`, bukan *"car red"*), perbandingan (`bigger`, `more expensive`, `the best`), serta `always/usually/sometimes/never`. | `m1`: Urutan Kata Sifat & Kata Keterangan Frekuensi (`always`–`never`)<br>`m2`: Perbandingan Dasar (`-er / more ... than`, `-est / the most ...`) |
| `SUG-07` | **Quick Win (Tanpa Tambah Bab)** | Pengayaan Bab Lama | **Tambahan 3 `TipBlock` & Pengelompokan Pola** pada Bab 1, Bab 3, dan Bab 10 | Peningkatan kualitas instan tanpa mengubah jumlah 11 bab maupun kontrak API/validasi. | • **Bab 1:** Tip jebakan bunyi penutur Indonesia (`A/E/I`, `G/J`, `V/F`, `TH`)<br>• **Bab 3:** Tip pembeda `its vs it's` dan `your vs you're`<br>• **Bab 10:** Pengelompokan pola Irregular Verbs (`AAA: cut-cut-cut`, `ABB: buy-bought-bought`, `ABC: go-went-gone`) |

### Catatan Teknis High-Level Jika User Menyetujui Penambahan Bab (`SUG-01` – `SUG-06`)
Agar programmer junior / AI model tidak terjebak error validasi:
1. Buat terlebih dahulu naskah sumber di `docs/content/bab-12-<slug>.md` mengikuti `docs/content/_FORMAT.md` (10 soal: 6 PG + 4 Essay, seluruh `sampleAnswer` masuk `acceptedAnswers`, sumber Cambridge Dictionary & British Council).
2. Transkripsikan ke `server/data/chapters/bab-12-<slug>.ts` dan daftarkan di `server/data/chapters/index.ts`.
3. Perbarui angka hard-coded jumlah bab (`11` → jumlah baru) di:
   - `scripts/validate-content.ts` (baris 22, 163, 170–171)
   - `src/pages/HomePage.tsx` (teks `"11 bab"` → gunakan `chapters.length` dinamis!)
   - `src/pages/ChaptersPage.tsx` (teks `"11 bab"` → gunakan `chapters.length` dinamis!)
   - `docs/PRD.md`, `docs/API_DOCUMENTATION.md`, dan `docs/DATABASE_DESIGN.md`.

---

## 6. Checklist Eksekusi Akhir (Untuk Dikerjakan Setelah Disetujui User)

- [x] `ISS-11` — Sinkronisasi 17 `acceptedAnswers` Essay + Invariant #11 di `scripts/validate-content.ts`.
- [x] `ISS-12` — Strict top-level payload check + `base-uri`/`form-action`/`object-src` pada CSP `vercel.json`.
- [x] `ISS-13` — `window.scrollTo(0, 0)` cross-browser + `<a href="/">` di `RouteErrorFallback`.
- [x] `ISS-14` — Guard `isSafeSlug` & format `lessonId` di mutasi runtime `progressStore.ts`.
- [x] `ISS-15` — Optimasi `useWatch` pada `QuizPage.tsx`.
- [x] `ISS-16` — Pembersihan `?materi=` invalid di `LessonPage.tsx`.
- [x] `ISS-17` — Sinkronisasi brand **Polkadot** di `docs/*.md`.
- [x] `SUG-07` — Pengayaan `TipBlock` pada Bab 1, Bab 3, dan Bab 10.
- [x] **Fitur Baru:** Halaman **Kamus Verb 1, 2, 3** (`/kamus-verb` + `GET /api/verbs`, 61 kata kerja + pencarian + filter Irregular/Regular/Pola + audio `en-US`).
- [x] `SUG-01` s.d. `SUG-06` — Penambahan 6 bab baru (`Bab 12`–`Bab 17`: `prepositions`, `wh-questions`, `there-is-are`, `basic-modals`, `time-dates`, `adjectives-comparatives`) sehingga total kurikulum menjadi **17 bab (34 sub-materi, 170 soal)**.
- [ ] `ISS-10` — Smoke test produksi di URL Vercel & centang 100% `Step 18` + `PRD.md` Bagian 13.
