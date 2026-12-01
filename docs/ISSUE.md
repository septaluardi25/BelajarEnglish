# ISSUE.md — Audit Putaran 4 & Ekspansi Kurikulum 24 Bab (Polkadot)

**Tanggal Audit & Implementasi:** 2026-12-01 (Putaran 4 — 24 Bab · 48 Sub-Materi · 240 Soal PG · 85 Verb)  
**Auditor:** Senior Engineering & Curriculum Review  
**Acuan Dokumen:** `docs/PRD.md`, `docs/DESIGN.md`, `docs/DATABASE_DESIGN.md`, `docs/API_DOCUMENTATION.md`, `docs/DEVELOPMENT_PLAN.md`  
**Target Eksekutor:** Programmer Junior / AI Model Hemat  
**Status Eksekusi:** **SELESAI DIIMPLEMENTASIKAN** (`ISS-25`–`ISS-32` & `SUG-13`–`SUG-15` selesai; hanya `ISS-10` smoke test live Vercel yang tersisa)

---

## 1. Ringkasan Eksekutif

Aplikasi **Polkadot** (pasca commit `37f2129`) berada dalam kondisi teknis & keamanan yang **sangat kuat**:
- **Gerbang kualitas:** `npm run validate:content` (`21 bab, 42 materi, 210 soal PG, 85 kata kerja`), `npm run lint`, dan `npm run build` semuanya **exit code `0`** (**0 warning**).
- **Keamanan:** Semua security headers aktif (`X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Resource-Policy: same-origin`), CSP `vercel.json` lengkap (`base-uri`, `form-action`, `object-src`, `frame-ancestors`), validasi ketat `.strict()` + pre-check key count sebelum Zod (`50kb` limit), **0** `.env`/secret, **0** `dangerouslySetInnerHTML`, **0** kebocoran kunci jawaban.

Namun, hasil **audit baris-per-baris seluruh 21 bab (42 sub-materi & 210 soal)** ditambah **code review & maintainability check** menemukan:
1. **1 Bug Rujukan Bab Usang (`ISS-25`)** di Bab 14 (*Simple Past*) yang masih merujuk `"Bab 4"` padahal *To Be* kini berada di **Bab 5**.
2. **12 Bab yang Penjelasannya Masih Kurang / Terlalu Tipis (`ISS-26`, `ISS-27`, `ISS-28`)** — termasuk **4 aturan yang sudah diuji di soal kuis tetapi belum dijelaskan secara eksplisit di teks materi**.
3. **4 Issue Teknis & Maintainability (`ISS-29` s.d. `ISS-32`)** — termasuk ketidaksesuaian nama file `bab-XX-*.ts` vs `order` aktual pada **17 file**, beban DOM `/kamus-verb` yang kembali naik (`425` tombol di mobile dengan 85 verb), pembersihan dead-code `EssayItem`, dan paritas `docs/content/`.

---

## 2. Guardrail Wajib untuk Programmer Junior / AI Model Hemat

> **WAJIB DITAATI sebelum mulai mengerjakan issue mana pun:**

1. **Strict Library Allowlist:** **DILARANG** menambah/mengubah paket npm di luar `docs/DEVELOPMENT_PLAN.md` Bagian 5 (12 `dependencies` + 16 `devDependencies`). **DILARANG menjalankan `npm audit fix --force`**.
2. **Zero-DB, Zero-Credential, Zero `dangerouslySetInnerHTML`.**
3. **Batas Lapisan & ESM:** `src/` dilarang mengimpor dari `server/`/`api/`; seluruh import relatif di `api/`, `server/`, `shared/`, `scripts/` **wajib berekstensi `.js`**.
4. **Kompatibilitas Progres (`localStorage`):** **DILARANG** mengubah `slug`, `lesson.id` (`<slug>-m1`, `<slug>-m2`), `question.id`, atau kunci storage `dasarenglish-progress-v1`.
5. **Verifikasi Wajib Setelah Setiap Issue:**
   ```powershell
   npm run validate:content
   npm run lint
   npm run build
   ```

---

## 3. Matriks Prioritas Issue Putaran 4 (`ISS-25` – `ISS-32` + `ISS-10`)

Kerjakan berurutan dari **P0 → P1 → P2**:

| ID | Prioritas | Kategori | Ringkasan Issue | File Utama | Status |
|---|---|---|---|---|---|
| `ISS-25` | **P0 — High** | Bug / Konten | Rujukan nomor bab usang di `Bab 14 (Simple Past)`: tertulis `"(lihat Bab 4)"`, diperbaiki ke **Bab 5** (*To Be*) | `server/data/chapters/simple-past.ts` | [x] |
| `ISS-26` | **P0 — High** | Pedagogi / Gap Soal | **4 aturan yang diuji di soal kuis** kini dijelaskan eksplisit di materi (Bab 08, Bab 16, Bab 18, Bab 20) | `possessive-imperatives.ts`, `wh-questions.ts`, `present-perfect.ts`, `adjectives-comparatives.ts` | [x] |
| `ISS-27` | **P1 — Medium** | Kelengkapan Materi | Penjelasan diperkaya pada **6 bab Fase 1–2 & WH-Questions** (`time-dates`, `to-be`, `singular-plural`, `demonstratives`, `prepositions`, `wh-questions`) | `server/data/chapters/*.ts` | [x] |
| `ISS-28` | **P1 — Medium** | Kelengkapan Materi | Penjelasan diperkaya pada **4 bab Fase 4** (`basic-modals`, `adjectives-comparatives`, `conjunctions`, `daily-expressions` — termasuk 2 mini-dialog A ↔ B) | `server/data/chapters/*.ts` | [x] |
| `ISS-29` | **P1 — Medium** | Maintainability / DX | Seluruh file `server/data/chapters/` di-rename menjadi `<slug>.ts` tanpa prefiks nomor usang + catatan SSOT di `docs/content/_FORMAT.md` | `server/data/chapters/*.ts`, `docs/content/_FORMAT.md` | [x] |
| `ISS-30` | **P1 — Medium** | Performance / DOM | Progressive loading di `/kamus-verb` (`20` verb awal + `"Tampilkan 20 Berikutnya"` & `"Tampilkan Semua"`) | `src/pages/VerbDictionaryPage.tsx` | [x] |
| `ISS-31` | **P2 — Low** | Audio TTS / Polish | Tambah `audioText` eksplisit berjeda titik pada 4 contoh jawaban singkat bertanda `/` | `simple-present.ts`, `present-continuous.ts`, `simple-past.ts`, `simple-future.ts` | [x] |
| `ISS-32` | **P2 — Low** | Code Hygiene / Sec | Hapus import `EssayItem` & cabang dead-code essay di `QuizPage.tsx` | `src/pages/QuizPage.tsx` | [x] |
| `SUG-13`–`15` | **Track A2** | Kurikulum Baru | Tambah 3 bab baru (`past-continuous`, `gerund-infinitive`, `conditionals-basic`) & susun urutan optimal **24 Bab (CEFR A0 → A2)** | `server/data/chapters/*.ts`, `index.ts` | [x] |
| `ISS-10` *(carry-over)* | **P2 — Low** | Ops / Deploy | Smoke test final pada URL live produksi Vercel & centang 100% `Step 18` + `PRD.md` Bagian 13 | `docs/DEVELOPMENT_PLAN.md`, `docs/PRD.md` | [ ] |

---

## 4. Audit Lengkap: Penjelasan yang Kurang di Seluruh 21 Bab (`ISS-25` – `ISS-28`)

### Status Kelengkapan per Bab (Seluruh 21 Bab)

| No | Bab (`slug`) | Status Materi | Catatan Audit Penjelasan |
|---:|---|---|---|
| 01 | `alphabet-greetings` | **Lengkap** | Sudah kaya (8 + 14 blok), ada jebakan bunyi penutur Indonesia |
| 02 | `numbers` | **Lengkap** | Sudah lengkap (13 + 5 blok), ada perbedaan *thirteen/thirty* & koma/titik |
| 03 | `time-dates` | **Perlu Dilengkapi** | Kurang format tanggal US vs UK, cara baca tahun (`1998`/`2026`), aturan menit `past` (1–30) vs `to` (31–59), contoh `a.m./p.m.` |
| 04 | `pronouns` | **Lengkap** | Sudah solid (8 + 7 blok), sudah ada tip `its/it's` & `your/you're` |
| 05 | `to-be` | **Perlu Dilengkapi** | `m2` (`was/were`) hanya 4 blok — kurang contoh jawaban singkat lampau (`Yes, I was.` / `No, they weren't.`) |
| 06 | `articles` | **Lengkap** | Sudah sangat lengkap (7 + 9 blok) |
| 07 | `singular-plural` | **Perlu Dilengkapi** | `m1` hanya 4 blok & **0 contoh kalimat penuh** (`a book` → `two books`) |
| 08 | `possessive-imperatives` | **Kurang (Gap Soal!)** | `q4` menguji `Don't be late!`, tapi `m2` belum menjelaskan pola **`Don't be + kata sifat`** |
| 09 | `demonstratives` | **Perlu Dilengkapi** | `m2` hanya 4 contoh tanpa paragraf pengantar, tanpa beda `this` pronoun vs determiner, tanpa bentuk negatif |
| 10 | `there-is-are` | **Lengkap** | Sudah jelas dan proporsional (5 + 5 blok) |
| 11 | `prepositions` | **Perlu Dilengkapi** | `m2` belum mencantumkan `in front of`, `above`, `opposite`, & beda `at` vs `in` untuk gedung |
| 12 | `simple-present` | **Lengkap** | Sangat lengkap (10 + 7 blok) |
| 13 | `present-continuous` | **Lengkap** | Sangat lengkap (7 + 9 blok), termasuk stative verbs |
| 14 | `simple-past` | **Bug Rujukan!** | Teks `m2` masih menulis `"(lihat Bab 4)"`, padahal *To Be* sekarang **Bab 5** |
| 15 | `wh-questions` | **Kurang (Gap Soal!)** | Tipis (4 + 4 blok); kurang penjelasan `How much` vs `How many` (diuji di `q6`), `Whose`/`Which`, & **Subject Question `Who`** tanpa `do/does/did` |
| 16 | `simple-future` | **Lengkap** | Sudah lengkap (8 + 6 blok) |
| 17 | `present-perfect` | **Kurang (Gap Soal!)** | `m1` hanya 4 blok; kurang **tabel kontras `Simple Past` vs `Present Perfect`** (diuji di `q7`), tabel 8–10 contoh `V1–V2–V3`, & `ever/never` |
| 18 | `basic-modals` | **Perlu Dilengkapi** | `m1` hanya 3 blok; kurang rumus kalimat tanya + jawaban singkat (`Yes, I can.`), `could` sopan, & beda `mustn't` vs `don't have to` |
| 19 | `adjectives-comparatives` | **Kurang (Gap Soal!)** | `q7` menguji `big → bigger`, tapi `m2` belum menjelaskan **aturan ejaan CVC**; `m1` kurang `often`, `rarely`, & `as ... as` |
| 20 | `conjunctions` | **Perlu Dilengkapi** | Tipis (4 + 3 blok); kurang penjelasan `Because` di awal kalimat (dengan koma) & tanda koma sebelum `but`/`so` |
| 21 | `daily-expressions` | **Perlu Dilengkapi** | Belum ada **mini-dialog 2 arah (A ↔ B)** & ungkapan respon sopan (`Here you are`, `No problem`, `It's on your left`) |

---

### Detail Spesifikasi Perbaikan Issue Konten (`ISS-25` – `ISS-28`)

#### `ISS-25` — Perbaiki Rujukan Silang Usang `"Bab 4"` → `"Bab 5"` pada `Simple Past`
- **Prioritas:** `P0 — High` | **Lokasi:** `server/data/chapters/bab-10-simple-past.ts` (baris 160)
- **Langkah Perbaikan:** Ubah `(lihat Bab 4)` menjadi `(lihat Bab 5)`.
- **Kriteria Lulus:** Tidak ada lagi referensi nomor bab yang tidak sesuai dengan `order` aktual di seluruh 21 bab.

#### `ISS-26` — Tutup 4 Celah Penjelasan yang Diuji di Soal Kuis
- **Prioritas:** `P0 — High`
- **Lokasi & Langkah Perbaikan (High-Level):**
  1. **Bab 08 (`bab-19-possessive-imperatives.ts`, `m2`):** Tambahkan blok `FormulaBlock` atau `TipBlock` khusus pola **`Be + kata sifat` / `Don't be + kata sifat`** dengan contoh `"Be quiet, please."` dan `"Don't be late!"`.
  2. **Bab 15 (`bab-13-wh-questions.ts`, `m1`):** Tambahkan 1 `TipBlock` + 2 `ExampleBlock` yang menjelaskan secara eksplisit perbedaan **`How much` (harga & benda tak terhitung)** vs **`How many` (benda jamak terhitung)**.
  3. **Bab 17 (`bab-18-present-perfect.ts`, `m1`):** Tambahkan 1 `TableBlock` perbandingan langsung **Simple Past vs Present Perfect** (`I went to Bali last year` vs `I have been to Bali twice`), plus 1 `TableBlock` ringkas 8 verb V1–V2–V3 populer (`see–saw–seen`, `do–did–done`, `eat–ate–eaten`, `go–went–gone`, `buy–bought–bought`, `make–made–made`, `write–wrote–written`, `take–took–taken`) dan catatan singkat `ever` / `never`.
  4. **Bab 19 (`bab-17-adjectives-comparatives.ts`, `m2`):** Tambahkan 1 `TipBlock` (`info`) yang menjelaskan **aturan ejaan CVC (1 suku kata konsonan–vokal–konsonan digandakan)**: `big → bigger / biggest`, `hot → hotter / hottest`, `sad → sadder / saddest`.
- **Kriteria Lulus:** Seluruh aturan yang muncul pada 210 soal kuis sudah diajarkan secara eksplisit di materi bab masing-masing.

#### `ISS-27` — Lengkapi Penjelasan 6 Bab Fase 1–2 yang Masih Tipis
- **Prioritas:** `P1 — Medium`
- **Langkah Perbaikan (High-Level):**
  1. **Bab 03 (`bab-16-time-dates.ts`):** Tambah penjelasan format tanggal US vs UK + cara baca tahun (`1998`, `2026`) di `m1`; tambah aturan menit `01–30 = past` vs `31–59 = to` + contoh kalimat `a.m.` vs `p.m.` di `m2`.
  2. **Bab 05 (`bab-04-to-be.ts`, `m2`):** Tambah 2 `ExampleBlock` jawaban singkat lampau (`Yes, I was. / No, I wasn't.` dan `Yes, they were. / No, they weren't.`).
  3. **Bab 07 (`bab-06-singular-plural.ts`, `m1`):** Tambah 2–3 `ExampleBlock` kalimat penuh yang menunjukkan perubahan `is → are` dan hilangnya `a/an` pada bentuk jamak (`I have a book.` → `I have three books.`).
  4. **Bab 09 (`bab-07-demonstratives.ts`, `m2`):** Tambah 1 `paragraph` pengantar di awal `m2`, 1 `TipBlock` beda `"This is a book"` vs `"This book is good"`, dan 1 contoh kalimat negatif (`This isn't my pen.`).
  5. **Bab 11 (`bab-12-prepositions.ts`, `m2`):** Tambah 3 baris tabel (`in front of`, `above`, `opposite / across from`) + 1 `TipBlock` beda singkat `at` vs `in` untuk gedung.
  6. **Bab 15 (`bab-13-wh-questions.ts`, `m1` & `m2`):** Tambah `Whose` & `Which` ke tabel `m1`, dan 1 `TipBlock` (`warning`) di `m2` tentang **Subject Question dengan `Who`** tanpa `do/does/did` (`Who called you?`).
- **Kriteria Lulus:** Setiap sub-materi di atas memiliki minimal 5–6 blok yang seimbang (penjelasan + tabel/rumus + contoh kalimat + tips).

#### `ISS-28` — Lengkapi Penjelasan 4 Bab Fase 4 (`Bab 18`–`Bab 21`)
- **Prioritas:** `P1 — Medium`
- **Langkah Perbaikan (High-Level):**
  1. **Bab 18 (`bab-15-basic-modals.ts`, `m1` & `m2`):** Tambah `FormulaBlock` kalimat tanya & jawaban singkat modal (`Can you...? → Yes, I can. / No, I can't.`), catatan singkat `could` untuk permintaan lebih sopan, serta 1 `TipBlock` beda `mustn't` (dilarang) vs `don't have to` (tidak wajib).
  2. **Bab 19 (`bab-17-adjectives-comparatives.ts`, `m1` & `m2`):** Tambah `often` (sering ~70%) dan `rarely` (jarang ~10%) pada tabel frekuensi `m1`, serta 1 contoh kesetaraan `as ... as` (`Rina is as tall as Sinta.`) di `m2`.
  3. **Bab 20 (`bab-20-conjunctions.ts`, `m1` & `m2`):** Tambah 1 `ExampleBlock` posisi `Because` di awal kalimat dengan koma (`Because it rained, I stayed at home.`) dan 1 `TipBlock` tanda koma sebelum `but`/`so`.
  4. **Bab 21 (`bab-21-daily-expressions.ts`, `m1` & `m2`):** Tambah 2 `ExampleBlock` mini-dialog 2 arah (Kasir ↔ Pelanggan dan Penanya ↔ Penduduk lokal) + kosakata respon sopan (`Here you are.`, `No problem.`, `It's on your left.`).
- **Kriteria Lulus:** Seluruh Bab 18–21 terasa kaya, praktis, dan memiliki contoh percakapan nyata yang bisa diputar suaranya.

---

## 5. Detail Issue Teknis, Performa & Keamanan Putaran 4 (`ISS-29` – `ISS-32`)

### `ISS-29` — 17 Nama File `bab-XX-*.ts` Tidak Cocok Lagi dengan `order` Aktual & Paritas `docs/content/`
- **Prioritas:** `P1 — Medium` | **Kategori:** Maintainability / Developer Experience
- **Lokasi:** `server/data/chapters/bab-*.ts`, `server/data/chapters/index.ts`, `docs/content/`
- **Akar Masalah:** Setelah pengurutan ulang 21 bab, **17 dari 21 nama file** memiliki angka prefix yang berbeda dengan `order` aktual (mis. `bab-16-time-dates.ts` adalah `order: 3`, `bab-19-possessive-imperatives.ts` adalah `order: 8`). Selain itu `docs/content/` masih tertinggal di 11 file `.md` (belum memuat 10 bab tambahan).
- **Langkah Perbaikan (High-Level):**
  1. Hapus angka prefix yang mudah usang pada nama file modul chapter — ubah menjadi nama berbasis `slug` saja (`server/data/chapters/alphabet-greetings.ts`, `time-dates.ts`, `present-perfect.ts`, dst.) dan perbarui import di `server/data/chapters/index.ts`. Urutan 1..21 cukup ditentukan oleh array `ALL_CHAPTERS` dan field `order`!
  2. Perbarui `docs/content/` (atau tambahkan catatan resmi di `docs/content/_FORMAT.md` bahwa `server/data/chapters/*.ts` adalah single source of truth untuk Bab 12–21).
- **Kriteria Lulus:** Tidak ada lagi kebingungan nomor file vs `order`; `npm run validate:content` dan `npm run build` lulus 0 error.

### `ISS-30` — Pagination / Progressive Rendering di `/kamus-verb` (425 `AudioButton` di Mobile)
- **Prioritas:** `P1 — Medium` | **Kategori:** Performance / Mobile UX
- **Lokasi:** `src/pages/VerbDictionaryPage.tsx`
- **Akar Masalah:** Setelah Kamus Verb diperluas menjadi **85 kata kerja**, tampilan mobile kembali me-mount **425 `AudioButton`** (85 × 5) sekaligus pada render awal.
- **Langkah Perbaikan (High-Level):**
  1. Tambahkan state `visibleLimit` (awal `20`). Saat `search` kosong, potong `filteredVerbs.slice(0, visibleLimit)` dan tampilkan tombol `"Tampilkan 20 Berikutnya (tersisa X)"` + `"Tampilkan Semua"`.
  2. Saat pengguna mengetik pencarian (`search.trim().length > 0`), tampilkan seluruh hasil pencarian langsung. Reset `visibleLimit` ke `20` saat filter kategori/pola diganti.
- **Kriteria Lulus:** Render awal `/kamus-verb` di mobile hanya me-mount `<= 100` `AudioButton` (~75% lebih ringan) dan semua 85 verb tetap bisa diakses/dicari dengan cepat.

### `ISS-31` — Penyempurnaan `audioText` untuk Contoh Bertanda `/` dan Tanggal Ordinal
- **Prioritas:** `P2 — Low` | **Kategori:** Audio TTS Polish
- **Lokasi:** `bab-08-simple-present.ts`, `bab-09-present-continuous.ts`, `bab-10-simple-past.ts`, `bab-11-simple-future.ts`, `bab-12-prepositions.ts`
- **Akar Masalah:** 4 `ExampleBlock` jawaban singkat memakai `"Yes, I do. / No, she doesn't."` (tanda `/` diubah jadi `, ` oleh `sanitizeSpeechText`, sehingga jeda terlalu pendek) dan `prepositions-m1` tabel memiliki `"on May 1st"` yang kadang dibaca berbeda oleh sebagian voice TTS.
- **Langkah Perbaikan (High-Level):** Tambahkan `audioText` eksplisit dengan jeda titik (`"Yes, I do. No, she doesn't."`) pada 4 contoh tersebut, atau pisahkan menjadi 2 `ExampleBlock` terpisah seperti di `to-be-m1`.
- **Kriteria Lulus:** Pengucapan jawaban singkat positif dan negatif terdengar berjeda alami saat diputar.

### `ISS-32` — Pembersihan Dead Code `EssayItem` & Catatan Keamanan Produksi
- **Prioritas:** `P2 — Low` | **Kategori:** Code Hygiene & Production Security Note
- **Lokasi:** `src/pages/QuizPage.tsx`, `src/components/quiz/EssayItem.tsx`
- **Akar Masalah:** Seluruh 210 soal kini 100% Pilihan Ganda, namun `QuizPage.tsx` masih mengimpor `EssayItem.tsx` & `register` yang tidak pernah ter-render di runtime.
- **Langkah Perbaikan (High-Level):**
  1. *(Pilihan A — Bersih total)* Hapus import `EssayItem` & cabang `essayQuestions` di `QuizPage.tsx` (tetap pertahankan `shared/schemas.ts` & `server/utils/grading.ts` jika ingin backward-compatible, atau arsipkan `EssayItem.tsx`).
  2. *(Keamanan Produksi Vercel — Opsional tanpa npm baru)* Saat aplikasi sudah live di Vercel dengan traffic publik, aktifkan aturan **Vercel Firewall Rate Limit** untuk `POST /api/chapters/*/check` (mis. maks 60 req/menit per IP) langsung dari Dashboard Vercel.
- **Kriteria Lulus:** Bundle `QuizPage` lebih ramping tanpa dead code dan 0 warning ESLint/TypeScript.

---

## 6. Evaluasi Urutan 21 Bab & Saran Materi Masa Depan (Track A2 — V2)

### Evaluasi Urutan 21 Bab Saat Ini
Urutan 4 fase yang sudah diterapkan pada commit `37f2129` (**Fase 1 Fondasi 01–04 → Fase 2 Benda & Kepemilikan 05–11 → Fase 3 Lima Tenses & Bertanya 12–17 → Fase 4 Ekspresi & Percakapan 18–21**) **sudah sangat runtut dan optimal**! Tidak disarankan mengubah urutan lagi sekarang — cukup selesaikan `ISS-25` (perbaiki teks `"Bab 4"` → `"Bab 5"`) dan `ISS-29` (hilangkan prefix angka pada nama file `.ts`).

### Saran Penambahan Materi Opsional (Jika Ingin Masuk Level A2 Penuh — V2)
Kurikulum **21 Bab** saat ini sudah **100% tuntas untuk CEFR A0–A1 + gerbang A2**. Jika suatu saat ingin memperluas ke **Track A2 (24 Bab)**:
- **`SUG-13` (Bab 22 — `past-continuous`):** **Past Continuous Tense (`was/were + V-ing` + `when` vs `while`)** — pasangan alami *Simple Past* untuk bercerita (*"I was cooking when you called"*).
- **`SUG-14` (Bab 23 — `gerund-infinitive`):** **Gerund (`V-ing`) vs To-Infinitive (`to + V1`) Dasar** — menjawab kebingungan pemula mengapa *"enjoy swimming"* pakai `-ing` sementara *"want to swim"* pakai `to`.
- **`SUG-15` (Bab 24 — `conditionals-basic`):** **Kalimat Pengandaian Dasar (`Zero & First Conditional`: `If + Present, will + V1`)** — sangat sering dipakai sehari-hari (*"If it rains, I will stay at home"*).

---

## 7. Checklist Eksekusi Putaran 4 (Selesai)

- [x] `ISS-25` — Perbaiki rujukan usang `(lihat Bab 4)` → `(lihat Bab 5)` di `Simple Past`.
- [x] `ISS-26` — Tutup 4 celah penjelasan yang diuji di soal (`possessive-imperatives`, `wh-questions`, `present-perfect`, `adjectives-comparatives`).
- [x] `ISS-27` — Lengkapi penjelasan 6 bab Fase 1–2 (`time-dates`, `to-be`, `singular-plural`, `demonstratives`, `prepositions`, `wh-questions`).
- [x] `ISS-28` — Lengkapi penjelasan 4 bab Fase 4 (`basic-modals`, `adjectives-comparatives`, `conjunctions`, `daily-expressions` — termasuk 2 mini-dialog).
- [x] `ISS-29` — Rename file `server/data/chapters/` menjadi berbasis `<slug>.ts` saja (hapus angka prefix usang) + catatan SSOT di `docs/content/_FORMAT.md`.
- [x] `ISS-30` — Tambah progressive loading (`20` verb awal + `"Tampilkan 20 Berikutnya"` & `"Tampilkan Semua"`) di `/kamus-verb`.
- [x] `ISS-31` — Perbaiki `audioText` 4 contoh jawaban singkat bertanda `/`.
- [x] `ISS-32` — Bersihkan dead code `EssayItem` di `QuizPage.tsx`.
- [x] `SUG-13` s.d. `SUG-15` — Tambah 3 bab Track A2 (`past-continuous` Bab 15, `gerund-infinitive` Bab 22, `conditionals-basic` Bab 23) dan terapkan urutan optimal 24 bab (`daily-expressions` menjadi Bab 24 penutup).
- [ ] `ISS-10` — Smoke test final pada URL live produksi Vercel.
