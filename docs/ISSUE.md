# ISSUE.md — Audit Putaran 3: Code Review, Debugging, Keamanan, Pengurutan 17 Bab & Saran Materi (Polkadot)

**Tanggal Audit:** 2026-12-01 (Putaran 3 — Pasca Commit `3b1e103`, Kurikulum 17 Bab + Kamus Verb 1–2–3)  
**Auditor:** Senior Engineering Review  
**Acuan Dokumen:** `docs/PRD.md`, `docs/DESIGN.md`, `docs/DATABASE_DESIGN.md`, `docs/API_DOCUMENTATION.md`, `docs/DEVELOPMENT_PLAN.md`, `docs/content/`  
**Target Eksekutor:** Programmer Junior / AI Model Hemat  
**Status Eksekusi:** **Seluruh `ISS-18`–`ISS-24` + konversi 100% soal Essay menjadi Pilihan Ganda (170 soal PG pada 17 bab berurutan CEFR A0–A1) SELESAI DIIMPLEMENTASIKAN & TERVERIFIKASI** *(sisa smoke test URL produksi Vercel pada `ISS-10` & opsi penambahan bab `SUG-08`–`SUG-12`)*

---

## 1. Ringkasan Eksekutif

Setelah implementasi `ISS-01`–`ISS-17`, penambahan **Kamus Verb 1, 2, 3 (`/kamus-verb`)**, dan penambahan **6 bab baru (`Bab 12`–`Bab 17`)**, aplikasi **Polkadot** kini memiliki **17 bab (34 sub-materi, 170 soal)** dan **61 kata kerja**. Hasil uji otomatis & live Headless Edge (dengan header CSP `vercel.json`) menunjukkan:
- **Lulus bersih:** `npm run validate:content` (11 invariant + 61 verbs + 11 unit test grading), `npm run lint` (`0` error), `npm run build` (`0` error, `0` chunk warning > 500 kB), `24/24` cek viewport baru (`375px`/`768px`/`1440px`) **0 horizontal overflow**, **0 console error**, **0 CSP error**, dan **0 kebocoran kunci jawaban** pada seluruh 17 bab.
- **Temuan baru pada Audit Putaran 3:**
  1. **7 Issue Teknis Baru (`ISS-18` s.d. `ISS-24`)** — termasuk bottleneck performa DOM di `/kamus-verb` (**549 `AudioButton` & 3.455 DOM node ter-mount sekaligus**), bug pelafalan TTS contoh kalimat verb `read`, 5 celah kontraksi essay, penguatan keamanan minor, paritas `docs/content/`, serta isu **urutan pedagogis 17 bab**.
  2. **Usulan Pengurutan Ulang 17 Bab** yang jauh lebih runtut secara pedagogis (CEFR A0 → A1) **tanpa merusak progres `localStorage` pengguna lama**.
  3. **5 Saran Penambahan Materi Lanjutan (`SUG-08` s.d. `SUG-12`)** (terutama **Present Perfect Tense** agar kolom **Verb 3** di Kamus Verb terhubung penuh dengan kurikulum!).

---

## 2. Guardrail Wajib untuk Programmer Junior / AI Model Hemat

> **WAJIB DITAATI sebelum mengubah satu baris kode pun:**

1. **Strict Library Allowlist:** **DILARANG** memasang paket npm baru di luar `docs/DEVELOPMENT_PLAN.md` Bagian 5 (12 `dependencies` + 16 `devDependencies`) tanpa persetujuan tertulis user. **DILARANG menjalankan `npm audit fix --force`**.
2. **Zero-DB & Zero-Credential:** Tidak ada database/ORM, tidak ada `.env` berisi secret, tidak ada `dangerouslySetInnerHTML`.
3. **Batas Lapisan & ESM:**
   - `src/` dilarang mengimpor dari `server/` atau `api/`.
   - Semua import relatif di `api/`, `server/`, `shared/`, dan `scripts/` **wajib berekstensi `.js`**.
4. **Kompatibilitas Progres Pengguna (`localStorage`):**
   - **DILARANG** mengubah key `dasarenglish-progress-v1` ataupun mengubah `slug` / `lesson.id` yang sudah ada saat mengurutkan ulang bab (`ISS-24`), agar progres pengguna lama tetap utuh 100%.
5. **Tema Desain:** Wajib mempertahankan tema **All-Pink Pastel & Rose + Crisp White** (`docs/DESIGN.md`).
6. **Verifikasi Wajib Setelah Setiap Issue:**
   ```powershell
   npm run validate:content
   npm run lint
   npm run build
   ```

---

## 3. Matriks Prioritas Issue Teknis Baru (`ISS-18` – `ISS-24` + `ISS-10`)

Kerjakan berurutan dari **P0 → P1 → P2**:

| ID | Prioritas | Kategori | Ringkasan Issue | File Utama | Status |
|---|---|---|---|---|---|
| `ISS-18` | **P0 — High** | Performance / React | `/kamus-verb` me-mount **549 `AudioButton` & 3.455 DOM node sekaligus**; 1 klik Play me-render ulang semua 549 tombol | `src/pages/VerbDictionaryPage.tsx`, `src/hooks/useSpeech.ts`, `src/components/common/AudioButton.tsx` | [x] |
| `ISS-19` | **P0 — High** | Bug / Audio TTS | Kalimat contoh verb `read` di Kamus Verb & `"7:30 a.m."` di Bab 15 belum punya `audioText` khusus + hack hard-coded `verb.id === 'be'` | `shared/schemas.ts`, `server/data/verbs.ts`, `src/pages/VerbDictionaryPage.tsx`, `server/data/chapters/bab-15-basic-modals.ts` | [x] |
| `ISS-20` | **P1 — Medium** | Bug / Grading UX | 5 soal Essay kalimat lengkap belum menerima kontraksi alami *(superseded: seluruh 68 soal Essay dikonversi ke Pilihan Ganda)* | `server/data/chapters/bab-01..17-*.ts` | [x] *(diganti PG)* |
| `ISS-21` | **P1 — Medium** | Security / Hardening | Input pencarian `/kamus-verb` tanpa `maxLength`, API belum punya header `Cross-Origin-Resource-Policy: same-origin`, catatan upgrade V2 `zod` (`GHSA-mrhx-c7xc-m3w5`) | `src/pages/VerbDictionaryPage.tsx`, `server/app.ts` | [x] |
| `ISS-22` | **P1 — Medium** | Docs Parity / Maintainability | Sinkronisasi docs 17 bab & teks `FEATURES[0]` di `HomePage.tsx` dibuat dinamis mengikuti `chapters.length` | `docs/*.md`, `src/pages/HomePage.tsx` | [x] |
| `ISS-23` | **P2 — Low** | UX / Discoverability | Tambah tombol pintas langsung ke `/kamus-verb` dari Beranda (`/`) dan materi Bab Simple Past | `src/pages/HomePage.tsx`, `src/pages/LessonPage.tsx` | [x] |
| `ISS-24` | **P1 — Medium** | Curriculum Order | Pengurutan ulang 17 Bab ke alur belajar CEFR A0 → A1 yang runtut *(lihat Bagian 5)* | `server/data/chapters/index.ts`, `server/data/chapters/bab-*.ts`, `scripts/validate-content.ts`, `docs/PRD.md` | [x] |
| `ISS-10` *(carry-over)* | **P2 — Low** | Ops / Deploy | Smoke test produksi langsung di URL live Vercel & centang 100% `Step 18` + `PRD.md` Bagian 13 | `docs/DEVELOPMENT_PLAN.md`, `docs/PRD.md` | [ ] |

*(Catatan: `ISS-01`–`ISS-17` dan `SUG-01`–`SUG-07` dari putaran sebelumnya sudah selesai & terverifikasi di commit `3628c8f`, `2c45f6c`, dan `3b1e103`.)*

---

## 4. Detail Issue Teknis (`ISS-18` – `ISS-24`)

---

### `ISS-18` — 549 `AudioButton` & 3.455 DOM Node Ter-mount Sekaligus di `/kamus-verb` + Re-Render Massal Saat Klik Suara

- **Prioritas:** `P0 — High` | **Kategori:** Performance / React Rendering
- **Lokasi:** `src/pages/VerbDictionaryPage.tsx` (baris 253–446), `src/hooks/useSpeech.ts` (baris 130–234), `src/components/common/AudioButton.tsx` (baris 19–20)
- **Akar Masalah & Bukti Live Debugging:**
  Hasil pengukuran DOM di Headless Edge pada `http://.../kamus-verb` (viewport `375px`):
  `{"audioBtns": 549, "allBtns": 554, "domNodes": 3455}`
  1. `VerbDictionaryPage.tsx` merender **kedua** tampilan sekaligus — kartu mobile (`md:hidden`, 61 × 5 = 305 `AudioButton`) **dan** tabel desktop (`hidden md:block`, 61 × 4 = 244 `AudioButton`) — hanya menyembunyikannya dengan CSS.
  2. Setiap `AudioButton` memanggil `useSpeech()`, yang berlangganan global `activeSpeakingId` melalui `useSyncExternalStore`. Akibatnya, mengklik **1** tombol suara memicu re-render ke seluruh **549 `AudioButton`** sekaligus!
- **Langkah Perbaikan (High-Level):**
  1. Di `src/hooks/useSpeech.ts`, tambahkan hook selektif `useSpeechButton(speechId: string)` (atau parameter opsional pada `useSpeech(speechId?)`) yang memakai `useSyncExternalStore(subscribeSpeakingId, () => activeSpeakingId === speechId, () => false)` sehingga hanya tombol yang berubah status `isPlaying` (maksimal **2 tombol**) yang re-render saat Play/Stop diklik.
  2. Di `src/pages/VerbDictionaryPage.tsx`, buat helper `useIsDesktop()` berbasis `window.matchMedia('(min-width: 768px)')` sehingga hanya 1 layout (kartu mobile **atau** tabel desktop) yang di-mount ke DOM — langsung memangkas **~50% DOM node**!
  3. *(Opsional tambahan)* Tambahkan tampilan bertahap (mis. tampilkan 20 kata kerja awal + tombol `"Tampilkan Semua (61)"` saat kolom pencarian kosong) agar render awal di HP kelas menengah terasa instan.
- **Kriteria Lulus (Acceptance Criteria):**
  - [ ] Jumlah `AudioButton` ter-mount di `/kamus-verb` turun dari `549` menjadi `<= 305` (atau `<= 100` dengan pagination awal).
  - [ ] Mengklik Play/Stop pada satu verb tidak menyebabkan lag; hanya tombol terkait yang berubah state.
  - [ ] Nol horizontal overflow pada `375px`, `768px`, dan `1440px`.

---

### `ISS-19` — Bug Pelafalan TTS Contoh Kalimat `read` di Kamus Verb, `"7:30 a.m."` di Bab 15, & Hack `verb.id === 'be'`

- **Prioritas:** `P0 — High` | **Kategori:** Bug / Audio Pronunciation Quality
- **Lokasi:** `shared/schemas.ts` (baris 239–252), `server/data/verbs.ts` (entry `be`, `read`), `src/pages/VerbDictionaryPage.tsx` (baris 21, 290, 381), `server/data/chapters/bab-15-basic-modals.ts` (baris 69–72)
- **Akar Masalah & Bukti Audit:**
  1. Pada `server/data/verbs.ts`, entry `read` sudah memiliki `v2AudioText: 'red'` dan `v3AudioText: 'red'`, tetapi kalimat contohnya (`"I read an interesting article last night."`) **belum memiliki `exampleAudioText`**, sehingga Web Speech API berisiko membacanya `"riid"` (present) alih-alih `"red"` (past).
  2. `VerbDictionaryPage.tsx` memakai kondisi hard-coded `verb.id === 'be' ? 'be' : verb.v1` di 3 tempat karena `VerbEntrySchema` belum punya field `v1AudioText?: string`.
  3. Di `bab-15-basic-modals.ts`, contoh `"Students must arrive before 7:30 a.m."` belum punya `audioText` eksplisit (`'Students must arrive before seven thirty a.m.'`).
- **Langkah Perbaikan (High-Level):**
  1. Tambahkan field opsional `v1AudioText: z.string().min(1).optional()` dan `exampleAudioText: z.string().min(1).optional()` pada `VerbEntrySchema` di `shared/schemas.ts`.
  2. Di `server/data/verbs.ts`, isi `v1AudioText: 'be'` pada entry `be` dan `exampleAudioText: 'I red an interesting article last night.'` pada entry `read`.
  3. Di `src/pages/VerbDictionaryPage.tsx`, ganti seluruh `verb.id === 'be' ? 'be' : verb.v1` menjadi `verb.v1AudioText ?? verb.v1` dan gunakan `verb.exampleAudioText ?? verb.exampleEn` untuk tombol audio contoh kalimat.
  4. Di `server/data/chapters/bab-15-basic-modals.ts`, tambahkan `audioText: 'Students must arrive before seven thirty a.m.'`.
- **Kriteria Lulus (Acceptance Criteria):**
  - [ ] Tidak ada lagi hard-coded `verb.id === 'be'` di `VerbDictionaryPage.tsx`.
  - [ ] Contoh kalimat `read` di `/kamus-verb` membacakan `"I red an interesting article last night."`.
  - [ ] `npm run validate:content` dan `npx tsc --noEmit` lulus 0 error.

---

### `ISS-20` — 5 Soal Essay Kalimat Lengkap Belum Menerima Bentuk Kontraksi Alami (`we're`, `he's`, `she's`, `there's`)

- **Prioritas:** `P1 — Medium` | **Kategori:** Bug / Grading Fairness
- **Lokasi:**
  - `server/data/chapters/bab-03-pronouns.ts` (`pronouns-q7`)
  - `server/data/chapters/bab-09-present-continuous.ts` (`present-continuous-q8`)
  - `server/data/chapters/bab-11-simple-future.ts` (`simple-future-q8`)
  - `server/data/chapters/bab-12-prepositions.ts` (`prepositions-q8`)
  - `server/data/chapters/bab-14-there-is-are.ts` (`there-is-are-q9`)
- **Akar Masalah:**
  Setelah `ISS-11` menambahkan bentuk kalimat lengkap ke `acceptedAnswers`, 5 soal di atas menerima bentuk penuh (mis. `"we are friends"`, `"he is reading a book now"`, `"there is some water on the floor"`), namun masih menolak bentuk kontraksi alami yang setara secara tata bahasa (`"we're friends"`, `"he's reading a book now"`, `"she's going to buy a new phone next month"`, `"she's waiting at the bus stop"`, `"there's some water on the floor"`).
- **Langkah Perbaikan (High-Level):**
  1. Tambahkan bentuk kontraksi alami tersebut ke array `acceptedAnswers` pada kelima soal essay di atas.
- **Kriteria Lulus (Acceptance Criteria):**
  - [ ] Menjawab `pronouns-q7` dengan `"we"`, `"We are friends."`, atau `"We’re friends."` semuanya dinilai **Benar**.
  - [ ] `npm run validate:content` lulus 100%.

---

### `ISS-21` — Penguatan Keamanan Minor (`maxLength` Search Input, Header `CORP`, & Catatan `zod` V2)

- **Prioritas:** `P1 — Medium` | **Kategori:** Security Hardening
- **Lokasi:** `src/pages/VerbDictionaryPage.tsx` (baris 175–182), `server/app.ts` (baris 16–26)
- **Akar Masalah:**
  1. Input pencarian di `VerbDictionaryPage.tsx` belum memiliki `maxLength={100}` (memungkinkan paste teks super panjang yang memperlambat filter `.includes()` di client).
  2. Middleware security header di `server/app.ts` belum menetapkan `Cross-Origin-Resource-Policy: same-origin` untuk endpoint JSON same-origin.
  3. `npm audit` masih melaporkan 1 advisory `high` pada `zod <4.6.6` (`GHSA-mrhx-c7xc-m3w5`: oversized constrained collections). **Status mitigasi saat ini: AMAN** karena `server/routes/chapters.ts` sudah membatasi ukuran body (`50kb`), top-level keys (`<= 5`), dan jumlah key `answers` (`<= 20`) *sebelum* Zod dipanggil. Upgrade ke `zod@^4.6.7` + `@hookform/resolvers@^5.x` hanya boleh dilakukan jika user menyetujui perubahan allowlist untuk V2.
- **Langkah Perbaikan (High-Level):**
  1. Tambahkan `maxLength={100}` pada `<input type="search" ... />` di `src/pages/VerbDictionaryPage.tsx`.
  2. Tambahkan `res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');` pada middleware security header di `server/app.ts`.
  3. **JANGAN** menjalankan `npm audit fix --force` tanpa izin tertulis user.
- **Kriteria Lulus (Acceptance Criteria):**
  - [ ] `GET /api/health`, `GET /api/chapters`, dan `GET /api/verbs` mengembalikan `Cross-Origin-Resource-Policy: same-origin`.
  - [ ] Input pencarian `/kamus-verb` membatasi ketikan/paste hingga 100 karakter.

---

### `ISS-22` — Paritas Naskah Sumber `docs/content/bab-12..17.md` & Copy Hard-Coded `"17 Bab"` di `HomePage.tsx`

- **Prioritas:** `P1 — Medium` | **Kategori:** Documentation Parity / Maintainability
- **Lokasi:** `docs/content/` (6 file baru `bab-12..17.md`), `src/pages/HomePage.tsx` (baris 14–20)
- **Akar Masalah:**
  1. `docs/content/` saat ini baru memiliki 11 file (`bab-01-*.md` s.d. `bab-11-*.md`), sedangkan backend sudah memuat 17 bab (`server/data/chapters/bab-01..17.ts`).
  2. Di `HomePage.tsx` baris 17, `FEATURES[0].title` masih menuliskan `'Materi Terstruktur 17 Bab'` secara hard-coded (tidak membaca `chapters.length`), sehingga rawan tidak sinkron jika suatu saat bab bertambah lagi.
- **Langkah Perbaikan (High-Level):**
  1. Buat 6 file sumber Markdown `docs/content/bab-12-prepositions.md` s.d. `docs/content/bab-17-adjectives-comparatives.md` sesuai `docs/content/_FORMAT.md` agar 100% sinkron dengan `server/data/chapters/`.
  2. Ubah `FEATURES` di `HomePage.tsx` agar kartu pertama memakai judul dinamis `` `Materi Terstruktur ${chapters.length} Bab` ``.
- **Kriteria Lulus (Acceptance Criteria):**
  - [ ] Jumlah file `docs/content/bab-*.md` sama persis dengan jumlah modul di `server/data/chapters/` (`17` file).
  - [ ] Tidak ada angka jumlah bab hard-coded di komponen React `src/pages/`.

---

### `ISS-23` — Pintasan Langsung Menuju `/kamus-verb` dari Beranda & Materi Simple Past

- **Prioritas:** `P2 — Low` | **Kategori:** UX / Discoverability
- **Lokasi:** `src/pages/HomePage.tsx`, `src/pages/LessonPage.tsx`
- **Akar Masalah:**
  Halaman baru `/kamus-verb` saat ini hanya dapat dijangkau dari Navbar desktop & MobileBottomNav. Padahal deskripsi Beranda dan `TipBlock` di Bab Simple Past sudah mempromosikan Kamus Verb.
- **Langkah Perbaikan (High-Level):**
  1. Tambahkan kartu/tautan ringkas *"Buka Kamus Verb 1, 2, 3 →"* menuju `/kamus-verb` di Beranda (`HomePage.tsx`) atau pada bagian aksi fitur.
  2. Pada `LessonPage.tsx` khusus ketika `chapter.slug === 'simple-past'` (dan kelak `present-perfect`), tampilkan tombol sekunder putih-pink *"Buka Kamus Verb 1–2–3"* di sidebar/bawah materi.
- **Kriteria Lulus (Acceptance Criteria):**
  - [ ] Pengguna dapat membuka `/kamus-verb` dalam 1 klik langsung dari Beranda maupun saat belajar Bab Simple Past.

---

### `ISS-24` — Pengurutan Ulang 17 Bab ke Alur Belajar CEFR A0 → A1 yang Runtut *(Lihat Rincian Lengkap Bagian 5)*

- **Prioritas:** `P1 — Medium` | **Kategori:** Curriculum Architecture / Pedagogy
- **Lokasi:** `server/data/chapters/index.ts`, `server/data/chapters/bab-*.ts` (field `order`), `scripts/validate-content.ts`, `docs/PRD.md`, `docs/API_DOCUMENTATION.md`
- **Langkah Perbaikan (High-Level):** Ikuti peta pengurutan ulang pada **Bagian 5** di bawah tanpa mengubah satu pun `slug` maupun `lesson.id` agar progres `localStorage` pengguna lama tetap aman 100%.

---

## 5. Saran Pengurutan Ulang 17 Bab (Alur Optimal CEFR A0 → A1)

### Mengapa Urutan Saat Ini (`Bab 01`–`17`) Perlu Diurutkan Ulang?
Karena Bab 12–17 ditambahkan di bagian belakang, terjadi **4 ketidaksesuaian dependensi belajar**:
1. **Waktu, Hari, Bulan & Tanggal** ada di **Bab 16**, padahal materinya langsung memakai *ordinal numbers* dari **Bab 2**, dan sudah dipakai sebagai contoh di **Bab 8 (`Simple Present`)** serta **Bab 12 (`Prepositions: on Monday, in August, at 7 o'clock`)**.
2. **There is / There are & Some / Any (Bab 14)** adalah lanjutan langsung dari **To Be (Bab 4)**, **Articles (Bab 5)**, dan **Singular/Plural & Countable/Uncountable (Bab 6)**, tetapi terpisah jauh di belakang 4 Tenses.
3. **Prepositions: in, on, at (Bab 12)** sangat dibutuhkan *sebelum* pemula membuat kalimat Tenses (`I go to school at 7`, `He works in Jakarta`, `We study on Friday`).
4. **WH-Questions (Bab 13)** mengajarkan pola `to be` + `do / does / did` — posisi paling efektifnya adalah **tepat setelah `Simple Present` & `Simple Past`**, sebelum masuk `Simple Future` dan `Modals`.

### Peta Urutan Baru yang Direkomendasikan (4 Fase Runtut)

| Urutan Baru | Urutan Lama | `slug` *(TETAP — jangan diubah!)* | Judul Bab | Fase Belajar | Alasan Pedagogis |
|---:|---:|---|---|---|---|
| **01** | 01 | `alphabet-greetings` | Alfabet & Salam | **Fase 1: Fondasi Dasar** | Pintu masuk ejaan, bunyi huruf, & salam |
| **02** | 02 | `numbers` | Angka (Cardinal & Ordinal) | Fase 1: Fondasi Dasar | Dasar angka pokok & urutan |
| **03** | **16** ↑ | `time-dates` | **Waktu, Hari, Bulan & Tanggal** | Fase 1: Fondasi Dasar | Langsung mempraktikkan angka & ordinal Bab 02; bekal wajib sebelum Prepositions & Tenses |
| **04** | 03 | `pronouns` | Kata Ganti (Pronouns) | Fase 1: Fondasi Dasar | Dasar subjek, objek, & kepemilikan |
| **05** | 04 | `to-be` | To Be (`am, is, are, was, were`) | **Fase 2: Kalimat Dasar & Kata Benda** | Kalimat non-aksi pertama |
| **06** | 05 | `articles` | Kata Sandang (`a, an, the`) | Fase 2: Kalimat Dasar & Kata Benda | Menyebut kata benda tunggal |
| **07** | 06 | `singular-plural` | Kata Benda Tunggal & Jamak | Fase 2: Kalimat Dasar & Kata Benda | Tunggal, jamak, & `countable/uncountable` |
| **08** | 07 | `demonstratives` | Kata Tunjuk (`this, that, these, those`) | Fase 2: Kalimat Dasar & Kata Benda | Menunjuk benda tunggal/jamak dekat/jauh |
| **09** | **14** ↑ | `there-is-are` | **There is / There are & Some / Any** | Fase 2: Kalimat Dasar & Kata Benda | Lanjutan langsung To Be + Articles + Uncountable |
| **10** | **12** ↑ | `prepositions` | **Kata Depan Waktu & Tempat (`in, on, at`)** | Fase 2: Kalimat Dasar & Kata Benda | Menggabungkan Waktu/Hari (Bab 03) + Lokasi benda (Bab 09) sebelum masuk Tenses |
| **11** | 08 | `simple-present` | Simple Present Tense | **Fase 3: Tenses Inti & Bertanya** | Kebiasaan & fakta sehari-hari |
| **12** | 09 | `present-continuous` | Present Continuous Tense | Fase 3: Tenses Inti & Bertanya | Kontras langsung dengan Simple Present (sedang berlangsung sekarang) |
| **13** | 10 | `simple-past` | Simple Past Tense | Fase 3: Tenses Inti & Bertanya | Cerita masa lampau (V2 + `did`) |
| **14** | **13** ↓ | `wh-questions` | **Kata Tanya (WH-Questions)** | Fase 3: Tenses Inti & Bertanya | Tepat setelah Present & Past untuk melatih pola `to be` + `do/does/did` |
| **15** | 11 | `simple-future` | Simple Future Tense (`will`, `be going to`) | Fase 3: Tenses Inti & Bertanya | Rencana & prediksi masa depan |
| **16** | 15 | `basic-modals` | Kata Kerja Bantu Dasar (`can, must, should`) | **Fase 4: Ekspresi Lanjutan A1** | Kemampuan, kewajiban, saran (`Modal + V1`) |
| **17** | 17 | `adjectives-comparatives` | Kata Sifat, Frekuensi & Perbandingan | Fase 4: Ekspresi Lanjutan A1 | Merangkum kalimat deskriptif, frekuensi, & perbandingan |

> **Jaminan Aman Migrasi:** Progres di `localStorage` (`dasarenglish-progress-v1`) menggunakan kunci `slug` dan `lesson.id` (bukan `order`). Jadi selama `slug` & `lesson.id` tidak diubah, mengurutkan ulang `ALL_CHAPTERS` dan field `order` **100% aman dan tidak mereset progres pengguna yang sudah belajar**.
> *(Catatan kecil: periksa referensi nomor bab di teks materi jika ada yang menyebut nomor eksplisit, mis. di `bab-16-time-dates.ts` tetap merujuk Bab 2 — tetap cocok!)*

---

## 6. Saran Penambahan Materi Lanjutan (`SUG-08` – `SUG-12`)

Kurikulum **17 Bab** saat ini sudah menutupi **~90% CEFR A0–A1**. Untuk menyempurnakan hingga **100% A1 + jembatan ke A2** (dan menghubungkan kolom **V3** pada Kamus Verb!), berikut 5 saran bernilai tinggi:

| ID | Prioritas | Jenis | Usulan Materi | Alasan Pedagogis & Keterkaitan Fitur | Usulan Sub-Materi |
|---|---|---|---|---|---|
| `SUG-08` | **Prioritas #1 (Sangat Direkomendasikan)** | Bab Baru (`present-perfect`) | **Present Perfect Tense (`have / has + V3`)** | **Kritis untuk integrasi fitur:** Kamus Verb 1–2–3 sudah punya kolom **Verb 3** dengan penjelasan *"dipakai bersama have/has/had"*, namun belum ada bab yang mengajarkan Present Perfect! Mengajar perbedaan `Simple Past` vs `Present Perfect` + `ever/never`, `already/yet`, `for/since`. | `m1`: Pengenalan `have / has + V3` (Pengalaman & hasil saat ini)<br>`m2`: `for` vs `since`, `already` vs `yet`, & beda dengan Simple Past |
| `SUG-09` | **Prioritas #2 (Direkomendasikan)** | Bab Baru (`possessive-imperatives`) | **Kepemilikan `’s` & Kalimat Perintah (`Possessive ’s & Imperatives`)** | Pemula Indonesia sering menulis *"the bag of Rina"* bukannya **"Rina’s bag"**, dan sering butuh instruksi/ajakan sederhana (*"Open the door"*, *"Don’t be late"*, *"Let’s study!"*). | `m1`: Kepemilikan `’s` & `s’` (`Rina’s book`, `students’ room`)<br>`m2`: Kalimat Perintah, Larangan (`Don’t + V1`), & Ajakan (`Let’s + V1`) |
| `SUG-10` | **Prioritas #3 (Direkomendasikan)** | Bab Baru (`conjunctions`) | **Kata Penghubung Dasar (`and, but, or, because, so`)** | Jembatan dari kalimat tunggal ke paragraf & percakapan natural (`I stayed home because it rained` vs `It rained, so I stayed home`). | `m1`: `and`, `but`, dan `or`<br>`m2`: `because` (sebab) vs `so` (akibat) |
| `SUG-11` | **Prioritas #4 (Pengayaan Percakapan)** | Bab Baru (`daily-expressions`) | **Percakapan Sehari-hari (`Shopping, Directions & Polite Requests`)** | Mempraktikkan seluruh grammar A1 ke situasi nyata: memesan makanan (*"I’d like..."*), tanya arah (*"Turn left / Go straight"*), belanja (*"Can I try this on?"*), & sopan santun. | `m1`: Belanja & Memesan Makanan (`I’d like...`, `How much...?`)<br>`m2`: Menanyakan Arah & Permintaan Sopan (`Excuse me`, `Could you...?`) |
| `SUG-12` | **Quick Win (Kamus Verb)** | Ekspansi Data (`server/data/verbs.ts`) | **Perluas Kamus Verb dari 61 → 85–90 Kata Kerja** | Pola `AAA` saat ini baru 4 kata (`cost, cut, put, read`) dan beberapa verb A1 sehari-hari belum ada (`hit`, `hurt`, `let`, `set`, `fly`, `grow`, `hold`, `ride`, `ring`, `send/spend/lend`, `show`, `sing`, `stand`, `swim`, `understand`, `wake`, `wear`, `win`, `ask`, `call`, `close`, `finish`, `need`, `want`). | Tambah 24–29 entry baru ke `server/data/verbs.ts` dengan tetap menjaga urutan alfabetis & validasi `scripts/validate-content.ts`. |

---

## 7. Checklist Eksekusi Putaran 3

- [x] `ISS-18` — Optimasi `/kamus-verb`: selective `useSpeechButton(speechId)` + render 1 layout via `useIsDesktop()`.
- [x] `ISS-19` — Tambah `v1AudioText` & `exampleAudioText` pada `VerbEntrySchema` (`be`, `read`) + `audioText` `"7:30 a.m."` di Bab 15.
- [x] `ISS-20` & Konversi Kuis — Seluruh 68 soal Essay di 17 bab dikonversi menjadi **Pilihan Ganda** (total **170 soal Pilihan Ganda**, 10 soal per bab).
- [x] `ISS-21` — Tambah `maxLength={100}` pada input search `/kamus-verb` + `Cross-Origin-Resource-Policy: same-origin` di `server/app.ts`.
- [x] `ISS-22` — Sinkronisasi seluruh `docs/*.md` + buat `FEATURES[0]` di `HomePage.tsx` dinamis.
- [x] `ISS-23` — Tambah pintasan 1-klik ke `/kamus-verb` di Beranda & Bab Simple Past.
- [x] `ISS-24` — Terapkan pengurutan ulang 17 bab ke alur 4 fase CEFR A0 → A1 (tanpa mengubah `slug` / `lesson.id`).
- [x] `SUG-08` s.d. `SUG-12` — Penambahan 4 bab baru (`present-perfect`, `possessive-imperatives`, `conjunctions`, `daily-expressions`), pengurutan ulang optimal 21 bab (42 materi, 210 soal Pilihan Ganda), perluasan Kamus Verb (`61` → `85` kata kerja), dan penghapusan garis pembatas hero.
- [ ] `ISS-10` — Smoke test final pada URL live produksi Vercel.
