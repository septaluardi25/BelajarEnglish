# Desain Penyimpanan Data (Zero-Database Architecture)
# Learn English — Website Belajar Bahasa Inggris dari Dasar

| Atribut | Detail |
|---|---|
| **Versi Dokumen** | 1.7 |
| **Status Arsitektur** | **Tanpa Database (Zero-DB)** sesuai `docs/PRD.md` Guardrail #2 |
| **Lapis 1 (Server)** | Modul TypeScript statis read-only di `server/data/chapters/<slug>.ts` (30 bab terurut CEFR A0 → A1 → A2 → B1 Bridge, 60 materi, 300 soal Pilihan Ganda) & `server/data/verbs.ts` (Kamus Verb 1–2–3, 85 kata kerja) + indeks `Map` di memori |
| **Lapis 2 (Client)** | Browser `localStorage` melalui Zustand `persist` (kunci: `dasarenglish-progress-v1` — dipertahankan demi backward compatibility) |
| **Validasi Skema** | `zod` (`shared/schemas.ts`) + script verifikasi otomatis (`scripts/validate-content.ts`) |

---

## 1. Keputusan Arsitektur (ADR-001): Mengapa Tanpa Database

Sesuai **[docs/PRD.md](./PRD.md) Bagian 1 (Aturan Keras #2)**, aplikasi versi 1 **tidak menggunakan database eksternal maupun lokal** (tidak ada PostgreSQL, MySQL, MongoDB, SQLite, Supabase, Firebase, Prisma, atau Drizzle).

### Alasan Teknis
1. **Data Kurikulum Bersifat Statis:** 30 bab materi (60 sub-materi), 300 soal latihan, dan 85 kata kerja Kamus Verb bersifat read-only pada runtime. Menyimpannya sebagai modul TypeScript menghasilkan latensi baca ~0 ms tanpa cold-start koneksi DB di Vercel Serverless Functions.
2. **Tanpa Autentikasi Pengguna:** Tidak ada tabel `users`, `sessions`, atau kredensial yang perlu disimpan di server.
3. **Nol Kredensial & Nol Biaya Infrastruktur:** Tidak membutuhkan `DATABASE_URL`, secret token, atau layanan DB berbayar/terbatas kuota.
4. **Progres Lokal Cukup:** Data progres belajar per perangkat berukuran < 4 KB, sangat ideal untuk `localStorage` melalui Zustand `persist`.

> **ATURAN KERAS UNTUK JUNIOR DEV & AI MODEL:**
> Dokumen ini **bukan** instruksi untuk menambahkan database atau ORM. Dilarang memasang `prisma`, `drizzle-orm`, `mongoose`, `better-sqlite3`, `@supabase/supabase-js`, atau paket DB apa pun. Implementasikan persis dua lapis penyimpanan di bawah ini.

---

## 2. Arsitektur Penyimpanan 2 Lapis

```mermaid
flowchart LR
    subgraph Server["Lapis 1: Server Static Data Store (Read-Only)"]
        MD["docs/content/bab-01..11.md\n(Referensi Sumber)"]
        TS["server/data/chapters/bab-01..11.ts\n(Data Terkompilasi + Kunci Jawaban)"]
        REPO["server/data/chapters/index.ts\n(ALL_CHAPTERS + Map O(1))"]
        SER["server/utils/grading.ts\n(toPublicChapter & gradeChapterQuiz)"]
    end

    subgraph API["Express API (Stateless)"]
        GET_LIST["GET /api/chapters"]
        GET_ONE["GET /api/chapters/:slug"]
        POST_CHK["POST /api/chapters/:slug/check"]
    end

    subgraph Client["Lapis 2: Browser Client Storage (Read-Write per Perangkat)"]
        RQ["TanStack Query Cache\n(Memori Sementara)"]
        ZUS["Zustand Store\n(src/store/progressStore.ts)"]
        LS["window.localStorage\nKey: dasarenglish-progress-v1"]
    end

    MD -. "Transkripsi manual 1x\n+ validasi Zod" .-> TS
    TS --> REPO
    REPO --> GET_LIST
    REPO --> SER
    SER -->|"Strip kunci jawaban"| GET_ONE
    SER -->|"Cocokkan jawaban"| POST_CHK
    GET_LIST --> RQ
    GET_ONE --> RQ
    POST_CHK --> ZUS
    ZUS <-->|"Persist JSON"| LS
```

---

## 3. Entity Relationship Diagram (ERD Konseptual)

Meskipun tidak disimpan dalam tabel SQL, seluruh data tetap memiliki relasi entitas yang ketat dan divalidasi oleh Zod (`shared/schemas.ts`):

```mermaid
erDiagram
    CHAPTER ||--|{ LESSON : "memiliki (min 2)"
    LESSON ||--|{ CONTENT_BLOCK : "tersusun atas (terurut)"
    CHAPTER ||--|{ QUESTION : "memiliki (tepat 10)"
    QUESTION ||--o{ MC_OPTION : "4 opsi (khusus multiple_choice)"
    QUESTION ||--o{ ACCEPTED_ANSWER : "1+ variasi (khusus essay)"
    CHAPTER ||--|{ SOURCE_CITATION : "merujuk"

    CLIENT_PROGRESS ||--o{ CHAPTER_QUIZ_PROGRESS : "menyimpan skor per slug"
    CLIENT_PROGRESS }o--o{ LESSON : "completedLessonIds (ref lesson.id)"
    CHAPTER_QUIZ_PROGRESS }o--|| CHAPTER : "ref chapter.slug"

    CHAPTER {
        string id PK "Sama dengan slug, kebab-case"
        string slug UK "Contoh: pronouns"
        int order UK "Unik berurutan 1..11"
        string title "Judul Bahasa Indonesia"
        string titleEn "Judul Bahasa Inggris"
        string description "Ringkasan maks. 140 karakter"
        int estimatedMinutes "Estimasi durasi belajar (menit)"
    }

    LESSON {
        string id PK "Pola: <slug>-m<nomor>"
        string chapterSlug FK "Ref CHAPTER.slug"
        string title "Judul sub-materi"
        int position "Urutan array 0..N-1"
    }

    CONTENT_BLOCK {
        string type "heading|paragraph|example|formula|table|vocab|tip"
        json payload "Field khusus per discriminatedUnion"
        int position "Urutan array 0..N-1"
    }

    QUESTION {
        string id PK "Pola: <slug>-q<1..10>"
        string chapterSlug FK "Ref CHAPTER.slug"
        string type "multiple_choice (Q1-Q6) | essay (Q7-Q10)"
        string prompt "Teks soal"
        string correctOptionId "SERVER-ONLY: A|B|C|D (khusus PG)"
        string sampleAnswer "SERVER-ONLY: contoh jawaban (khusus essay)"
        string explanation "SERVER-ONLY: pembahasan Bahasa Indonesia"
    }

    MC_OPTION {
        string id "A | B | C | D"
        string text "Teks pilihan jawaban"
    }

    ACCEPTED_ANSWER {
        string value "SERVER-ONLY: variasi jawaban diterima"
    }

    SOURCE_CITATION {
        string citation "Referensi materi bab"
    }

    CLIENT_PROGRESS {
        string storageKey PK "dasarenglish-progress-v1"
        int version "1"
        string_array completedLessonIds "Daftar lesson.id selesai (unik)"
        number speechRate "1 atau 0.75"
        string lastVisitedSlug "Nullable: ref CHAPTER.slug"
    }

    CHAPTER_QUIZ_PROGRESS {
        string chapterSlug PK "Key object quizResults"
        int bestScore "0..10 (hanya naik / tidak turun)"
        int totalQuestions "10"
        int bestPercentage "0..100"
        boolean passed "true jika pernah >= 70%"
        int attempts "Total percobaan (>= 1)"
        string lastAttemptAt "ISO 8601 timestamp"
    }
```

---

## 4. Lapis 1: Server Static Data Store (`server/data/chapters/`)

### 4.1 Struktur File & Repository Pattern Skala Kecil

Semua file data disimpan di `server/data/chapters/` dan hanya diakses melalui satu pintu repository (`server/data/chapters/index.ts`):

```text
server/data/chapters/
├── index.ts                     # Repository: ALL_CHAPTERS (order 1..30), CHAPTER_BY_SLUG, helper query
├── alphabet-greetings.ts        # order 1
├── numbers.ts                   # order 2
├── time-dates.ts                # order 3
├── pronouns.ts                  # order 4
├── to-be.ts                     # order 5
├── articles.ts                  # order 6
├── singular-plural.ts           # order 7
├── possessive-imperatives.ts    # order 8
├── demonstratives.ts            # order 9
├── there-is-are.ts              # order 10
├── prepositions.ts              # order 11
├── simple-present.ts            # order 12
├── present-continuous.ts        # order 13
├── simple-past.ts               # order 14
├── past-continuous.ts           # order 15 (Track A2)
├── wh-questions.ts              # order 16
├── simple-future.ts             # order 17
├── present-perfect.ts           # order 18
├── basic-modals.ts              # order 19
├── used-to-modals.ts            # order 20 (Paket A2+/B1)
├── adjectives-comparatives.ts   # order 21
├── quantifiers-intensifiers.ts  # order 22 (Paket A2+/B1)
├── preferences-rather.ts        # order 23 (Paket A2+/B1 — rather than)
├── conjunctions.ts              # order 24
├── contrast-conjunctions.ts     # order 25 (Paket A2+/B1)
├── gerund-infinitive.ts         # order 26
├── conditionals-basic.ts        # order 27
├── relative-clauses.ts          # order 28 (Paket A2+/B1)
├── passive-voice.ts             # order 29 (Paket A2+/B1)
└── daily-expressions.ts         # order 30
```

### 4.2 Indeks Memori & Fungsi Repository (`server/data/chapters/index.ts`)

Agar performa pencarian selalu $O(1)$ dan kode route tetap bersih:

| Simbol / Fungsi | Tipe / Return | Kompleksitas | Kegunaan |
|---|---|---|---|
| `ALL_CHAPTERS` | `readonly ServerChapter[]` | $O(1)$ akses | Daftar 30 bab terurut permanen (`order: 1..30`) |
| `CHAPTER_BY_SLUG` | `ReadonlyMap<string, ServerChapter>` | $O(1)$ lookup | Peta indeks `slug -> ServerChapter` dibangun sekali saat modul dimuat |
| `getAllChapterSummaries()` | `ChapterSummary[]` | $O(N)$ ($N=30$) | Proyeksi ringan untuk `GET /api/chapters` (menyertakan `lessonIds`) |
| `getServerChapterBySlug(slug)` | `ServerChapter \| undefined` | $O(1)$ | Mengambil data lengkap bab di server (untuk serialisasi publik & grading) |
| `getChapterNavigation(slug)` | `{ previous: ChapterNavRef \| null; next: ChapterNavRef \| null }` | $O(1)$ via index | Menghasilkan tautan bab sebelum & sesudah untuk `GET /api/chapters/:slug` |

> **Catatan `ChapterNavRef`:** `{ slug: string; order: number; title: string }`. Untuk Bab 1 (`alphabet-greetings`), `previous: null`. Untuk Bab 30 (`daily-expressions`), `next: null`.

### 4.3 Kamus Data Entitas Server

#### A. Entitas `ServerChapter`

| Field | Tipe | Wajib | Constraint / Format | Visibilitas API |
|---|---|---|---|---|
| `id` | `string` | Ya | Unik, sama dengan `slug`, huruf kecil + `-` | Publik |
| `slug` | `string` | Ya | Unik, regex `^[a-z0-9-]+$` | Publik |
| `order` | `number` | Ya | Integer unik berurutan `1..30` | Publik |
| `title` | `string` | Ya | Min 1 karakter (Bahasa Indonesia) | Publik |
| `titleEn` | `string` | Ya | Min 1 karakter (Bahasa Inggris) | Publik |
| `description` | `string` | Ya | Min 1, maks 140 karakter | Publik |
| `estimatedMinutes` | `number` | Ya | Integer positif (15–30) | Publik |
| `lessons` | `Lesson[]` | Ya | Minimal 2 item per bab | Publik (detail) |
| `exercises` | `ServerQuestion[]` | Ya | Tepat 10 item (`multiple_choice`) | **Dipisahkan** (lihat 4.4) |
| `sources` | `string[]` | Ya | Minimal 1 referensi sumber | Publik (detail) |

#### B. Proyeksi `ChapterSummary` (Untuk `GET /api/chapters`)

| Field | Sumber | Kegunaan di Frontend |
|---|---|---|
| `id`, `slug`, `order`, `title`, `titleEn`, `description`, `estimatedMinutes` | Salin langsung dari `ServerChapter` | Kartu daftar bab & preview beranda |
| `lessonCount` | `chapter.lessons.length` | Metadata kartu (`2 materi`) |
| `lessonIds` | `chapter.lessons.map((l) => l.id)` | Menghitung status `Sedang dipelajari` & jumlah materi selesai di `/bab` tanpa perlu fetch detail tiap bab |
| `questionCount` | `chapter.exercises.length` | Metadata kartu (`10 soal`) |

#### C. Entitas `ContentBlock` (7 Varian Discriminated Union)

| Nilai `type` | Field Wajib | Field Opsional | Dukungan `**bold**` | Dukungan Suara TTS |
|---|---|---|---|---|
| `heading` | `text: string` | — | Tidak | Tidak |
| `paragraph` | `text: string` | — | **Ya** | Tidak |
| `example` | `en: string`, `id: string` | `note?: string`, `audioText?: string` | `note` (**Ya**) | **Ya** (`audioText ?? en`) |
| `formula` | `label`, `pattern`, `examples: [{en, id, audioText?}]` | — | Tidak | **Ya** (tiap item `examples`) |
| `table` | `headers: string[]`, `rows: string[][]`, `audioColumns: number[]` | `caption?: string` | Sel non-audio (**Ya**) | **Ya** (hanya kolom di `audioColumns`, abaikan `""` & `"-"`) |
| `vocab` | `items: [{en, id, audioText?}]` | — | Tidak | **Ya** (tiap item) |
| `tip` | `variant: 'info' \| 'warning'`, `text: string` | — | **Ya** | Tidak |

#### D. Entitas `ServerQuestion`

| Field | Berlaku Pada | Wajib | Constraint | Visibilitas |
|---|---|---|---|---|
| `id` | Semua | Ya | Unik, pola `<slug>-q<1..10>` | Publik |
| `type` | Semua | Ya | `'multiple_choice'` (Q1–Q6) atau `'essay'` (Q7–Q10) | Publik |
| `prompt` | Semua | Ya | Teks pertanyaan | Publik |
| `options` | `multiple_choice` | Ya | Tepat 4 objek `{ id: 'A'\|'B'\|'C'\|'D', text }` | Publik |
| `correctOptionId` | `multiple_choice` | Ya | `'A'\|'B'\|'C'\|'D'` | **SERVER-ONLY** (dikembalikan hanya saat `POST /check`) |
| `acceptedAnswers` | `essay` | Ya | Array min 1 string variasi jawaban benar | **SERVER-ONLY (TIDAK PERNAH dikirim ke browser)** |
| `sampleAnswer` | `essay` | Ya | Contoh kalimat/jawaban lengkap | **SERVER-ONLY** (dikembalikan sebagai `correctAnswer` saat `POST /check`) |
| `explanation` | Semua | Ya | Penjelasan Bahasa Indonesia (mendukung `**bold**`) | **SERVER-ONLY** (dikembalikan hanya saat `POST /check`) |

### 4.4 Kebijakan Pemisahan Data Sensitif (Anti-Leakage Boundary)

```text
ServerChapter (Hanya di memori Express)
  ├── GET /api/chapters           ──▶ ChapterSummary[]         (tanpa lessons, tanpa exercises)
  ├── GET /api/chapters/:slug     ──▶ toPublicChapter()        (MEMBUANG: correctOptionId, acceptedAnswers, sampleAnswer, explanation)
  └── POST /api/chapters/:slug/check ──▶ gradeChapterQuiz()    (MENGEMBALIKAN: isCorrect, correctOptionId?, correctAnswer, explanation;
                                                                TETAP MENYEMBUNYIKAN: acceptedAnswers)
```

---

## 5. Lapis 2: Client Persistence (`localStorage` via Zustand)

### 5.1 Kunci Storage & Struktur JSON Tersimpan

Zustand middleware `persist` menyimpan state pada `window.localStorage` dengan kunci **`dasarenglish-progress-v1`** dan `version: 1`:

```json
{
  "state": {
    "completedLessonIds": [
      "alphabet-greetings-m1",
      "alphabet-greetings-m2",
      "numbers-m1"
    ],
    "quizResults": {
      "alphabet-greetings": {
        "bestScore": 9,
        "totalQuestions": 10,
        "bestPercentage": 90,
        "passed": true,
        "attempts": 2,
        "lastAttemptAt": "2026-11-29T04:15:30.000Z"
      }
    },
    "speechRate": 1,
    "lastVisitedSlug": "numbers"
  },
  "version": 1
}
```

### 5.2 Kamus Data Client Store (`src/store/progressStore.ts`)

| Field | Tipe | Nilai Awal (Default) | Aturan Mutasi & Konsistensi |
|---|---|---|---|
| `completedLessonIds` | `string[]` | `[]` | Unik (deduplikasi sebelum push). Memanggil `markLessonComplete(id)` dua kali tidak menambah duplikat. |
| `quizResults` | `Record<string, ChapterQuizProgress>` | `{}` | Key = `chapter.slug`. `attempts` selalu `+1`. `bestScore` & `bestPercentage` hanya diperbarui jika skor baru `>` skor lama. `passed` bersifat **monotonic** (`prev.passed \|\| newPercentage >= 70`), sehingga status lulus tidak hilang jika user mengulang kuis dan mendapat nilai lebih rendah. |
| `speechRate` | `0.75 \| 1` | `1` | Hanya menerima `0.75` (Pelan) atau `1` (Normal). |
| `lastVisitedSlug` | `string \| null` | `null` | Diperbarui setiap user membuka `/bab/:slug` yang valid. |

### 5.3 Aturan Perhitungan Status Bab (Derived State — Tidak Disimpan)

Status bab **tidak** disimpan di `localStorage` untuk mencegah inkonsistensi data; selalu dihitung secara deterministik dari `ChapterSummary` + `ProgressState` di `src/lib/progress.ts`:

1. **`completed` (Lulus):** `quizResults[chapter.slug]?.passed === true`
2. **`in_progress` (Sedang Dipelajari):** Tidak lulus, tetapi `(chapter.lessonIds.some(id => completedLessonIds.includes(id)) || (quizResults[chapter.slug]?.attempts ?? 0) > 0)`
3. **`not_started` (Belum Dimulai):** Selain kedua kondisi di atas.

### 5.4 Kapasitas & Penanganan Edge Case `localStorage`

- **Estimasi Ukuran Maksimal:** 11 bab × 2 materi (~22 `lessonId`) + 11 entri `quizResults` ≈ **2,5 KB – 4 KB** (< 0,1% dari kuota standar 5 MB browser).
- **Private Browsing / `localStorage` Diblokir:** Gunakan wrapper storage aman (`try/catch` pada `getItem`, `setItem`, `removeItem` dengan fallback no-op di memori) agar aplikasi **tidak crash** jika browser memblokir storage.
- **Data Korup / Orphan IDs:**
  - Saat menghitung progres keseluruhan (`X dari 11 bab lulus`), selalu iterasi berdasarkan array `chapters` dari API — sehingga jika ada key lama/tidak dikenal di `localStorage`, key tersebut otomatis terabaikan.
  - Gunakan opsi `partialize` di Zustand `persist` agar hanya 4 field data (bukan fungsi aksi) yang diserialisasi ke JSON.
- **Migrasi Versi Skema:** Sertakan fungsi `migrate(persistedState, version)` di konfigurasi `persist` supaya perubahan struktur di masa depan tetap aman tanpa menghapus progres pengguna.

---

## 6. Aturan Integritas Data (Wajib Divalidasi `scripts/validate-content.ts`)

Script `npm run validate:content` bertindak sebagai *database constraint checker* sebelum build/deploy dan **wajib** menguji 10 invariant berikut:

| No | Invariant Integritas | Dampak Jika Gagal |
|---:|---|---|
| 1 | Semua 30 bab lulus `ServerChapterSchema.parse(chapter)` | Build/validasi gagal (exit code 1) |
| 2 | Jumlah bab tepat 30 dengan `order` berurutan `1..30` tanpa celah/duplikat | Exit code 1 |
| 3 | Setiap `chapter.id === chapter.slug` dan seluruh `slug` unik | Exit code 1 |
| 4 | Setiap `lesson.id` unik global dan mengikuti pola `<slug>-m<nomor>` | Exit code 1 |
| 5 | Setiap bab memiliki tepat 10 soal `multiple_choice` (Q1–Q10) | Exit code 1 |
| 6 | Setiap `question.id` unik global dan mengikuti pola `<slug>-q<1..10>` | Exit code 1 |
| 7 | Setiap soal PG punya tepat 4 opsi dengan ID unik `A, B, C, D`, teks opsi unik, dan `correctOptionId` ada di opsi | Exit code 1 |
| 8 | Setiap `TableBlock` punya jumlah kolom tiap baris sama dengan `headers.length`, dan setiap indeks di `audioColumns` berada dalam rentang `0 .. headers.length - 1` | Exit code 1 |
| 9 | Output `toPublicChapter(chapter)` lulus `PublicChapterDetailSchema.parse(...)` dan `JSON.stringify` tidak mengandung key `correctOptionId`, `acceptedAnswers`, `sampleAnswer`, maupun `explanation` | Exit code 1 |
| 10 | Minimal 10 unit test `normalizeEssayAnswer` & `gradeChapterQuiz` lulus menggunakan `node:assert/strict` | Exit code 1 |

---

## 7. Jalur Migrasi ke Database di Masa Depan (Opsional — Di Luar Scope V1)

Jika pada Versi 2 proyek membutuhkan akun pengguna, sinkronisasi lintas perangkat, atau panel admin CMS:
1. Lapisan route (`server/routes/chapters.ts`) dan frontend (`src/`) **tidak perlu diubah** karena sudah terpisah di balik kontrak `shared/schemas.ts` dan fungsi repository `server/data/chapters/index.ts`.
2. Cukup ubah implementasi repository menjadi `async` yang membaca dari tabel SQL (`chapters`, `lessons`, `questions`, `user_progress`) sesuai ERD pada Bagian 3.
3. Untuk V1 saat ini, **jangan** membuat abstraksi DB atau kode async yang tidak perlu — jaga tetap sederhana, cepat, dan mudah dipahami.
