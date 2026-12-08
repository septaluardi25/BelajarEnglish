# Dokumentasi REST API
# Learn English — Backend Express API

| Atribut | Detail |
|---|---|
| **Versi API** | v1 (tanpa prefix versi di URL, di bawah `/api`) |
| **Runtime** | Express (TypeScript) — lokal via `server/local.ts`, produksi via Vercel Serverless (`api/index.ts`) |
| **Base URL (Lokal via Proxy Vite)** | `/api` (diteruskan otomatis ke `http://localhost:3001/api`) |
| **Base URL (Lokal Langsung)** | `http://localhost:3001/api` |
| **Base URL (Produksi Vercel)** | `https://plkdtenglish.vercel.app/api` *(atau `<domain-vercel>/api`)* |
| **Format Pertukaran Data** | `application/json; charset=utf-8` |
| **Autentikasi** | Tidak ada (API publik, stateless, tanpa kredensial) |
| **Validasi Input** | `zod` (`shared/schemas.ts`) |

---

## 1. Konvensi Global & Keamanan HTTP

1. **Same-Origin (Tanpa Library `cors`):**
   - Pada development lokal, Vite mem-proxy seluruh request `/api/*` ke `http://localhost:3001`.
   - Pada produksi Vercel, SPA statis dan Express Serverless Function dilayani dari domain yang sama melalui `vercel.json`.
2. **Batas Ukuran Request Body:** `express.json({ limit: '50kb' })`. Payload melebihi 50 KB ditolak dengan `413 Payload Too Large`.
3. **Middleware Wajib pada `server/app.ts` (berurutan):**
   - `app.disable('x-powered-by')` (tidak mengekspos header Express).
   - Security headers middleware (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, `Cross-Origin-Resource-Policy: same-origin`, `Content-Security-Policy: default-src 'none'; frame-ancestors 'none'`).
   - `app.use(express.json({ limit: '50kb' }))`.
   - Route `/api/health`, `/api/chapters*`, dan `/api/verbs`.
   - 404 fallback khusus API: `app.use('/api', ...)` (**JANGAN** memakai wildcard `app.get('/api/*', ...)` agar aman untuk Express v4 & v5) dengan `Cache-Control: no-store`.
   - Global error handler `(err, req, res, next)` untuk menangkap malformed JSON (`400 INVALID_JSON`), payload terlalu besar (`413 PAYLOAD_TOO_LARGE`), dan error tak terduga (`500 INTERNAL_SERVER_ERROR`) tanpa pernah mengirim stack trace ke client.
4. **Kebijakan Cache HTTP:**
   - `GET /api/chapters`, `GET /api/chapters/:slug`, dan `GET /api/verbs`: `Cache-Control: public, max-age=300, stale-while-revalidate=3600` (data kurikulum & kamus statis).
   - `GET /api/health`, `POST /api/chapters/:slug/check`, serta respons error `400`/`404`: `Cache-Control: no-store`.

---

## 2. Format Error Standar & Katalog Kode Error

Setiap response error (`4xx` / `5xx`) wajib mengembalikan struktur JSON yang konsisten:

```json
{
  "error": {
    "code": "STRING_KODE_ERROR",
    "message": "Pesan ramah dalam Bahasa Indonesia untuk ditampilkan ke pengguna.",
    "details": []
  }
}
```
*(Field `details` opsional, hanya disertakan pada `VALIDATION_ERROR`.)*

| HTTP Status | `error.code` | Penyebab | Penanganan di Frontend |
|---:|---|---|---|
| `400` | `VALIDATION_ERROR` | Body `POST /check` tidak lolos `CheckQuizRequestSchema` | Tampilkan `toast.error(err.message)` |
| `400` | `INVALID_JSON` | Body request bukan JSON valid (syntax error saat parsing) | Tampilkan `toast.error('Format data tidak valid.')` |
| `404` | `CHAPTER_NOT_FOUND` | Parameter `:slug` tidak cocok dengan salah satu dari 30 bab | Tampilkan halaman/komponen `NotFound` dengan tombol ke `/bab` |
| `404` | `NOT_FOUND` | Path `/api/...` tidak terdaftar | Log di dev / tampilkan `ErrorState` |
| `413` | `PAYLOAD_TOO_LARGE` | Request body melebihi batas `50kb` | Tampilkan `toast.error('Data yang dikirim terlalu besar.')` |
| `500` | `INTERNAL_SERVER_ERROR` | Kesalahan internal tak terduga di server | Tampilkan `ErrorState` dengan tombol "Coba Lagi" atau `toast.error` |

---

## 3. Ringkasan Daftar Endpoint

| Method | Endpoint | Tujuan | Cache |
|---|---|---|---|
| `GET` | `/api/health` | Cek status kesehatan backend & jumlah bab termuat (`30`) | `no-store` |
| `GET` | `/api/verbs` | Ambil daftar 85 kata kerja Kamus Verb 1, 2, 3 (`VerbEntry[]`) | `max-age=300` |
| `GET` | `/api/chapters` | Ambil daftar ringkasan seluruh 30 bab terurut (`order` 1..30) | `public, max-age=300` |
| `GET` | `/api/chapters/:slug` | Ambil detail materi bab + 10 soal PG **tanpa kunci jawaban** + navigasi prev/next | `public, max-age=300` |
| `POST` | `/api/chapters/:slug/check` | Nilai 10 jawaban pilihan ganda di server dan kembalikan skor + pembahasan | `no-store` |

---

## 4. Spesifikasi Detail Endpoint

### 4.1 `GET /api/health`

Memeriksa apakah Express server hidup dan seluruh 30 bab berhasil dimuat.

- **Parameters:** Tidak ada.
- **Response `200 OK`:**
  ```json
  {
    "status": "ok",
    "chapterCount": 30
  }
  ```
- **Contoh Uji (PowerShell & curl):**
  ```powershell
  Invoke-RestMethod http://localhost:3001/api/health
  ```
  ```bash
  curl -s http://localhost:3001/api/health
  ```

---

### 4.2 `GET /api/chapters`

Mengambil daftar ringkasan seluruh 30 bab yang selalu terurut berdasarkan `order` (`1` sampai `30`). Dipakai pada **Beranda (`/`)** dan **Daftar Bab (`/bab`)**.

- **Parameters:** Tidak ada.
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
        "lessonIds": ["alphabet-greetings-m1", "alphabet-greetings-m2"],
        "questionCount": 10
      },
      {
        "id": "numbers",
        "slug": "numbers",
        "order": 2,
        "title": "Angka",
        "titleEn": "Numbers",
        "description": "Bilangan pokok (one, two, three) dan bilangan urutan (first, second, third).",
        "estimatedMinutes": 20,
        "lessonCount": 2,
        "lessonIds": ["numbers-m1", "numbers-m2"],
        "questionCount": 10
      }
    ]
  }
  ```
- **Catatan Field Penting:**
  - `lessonIds` disertakan agar halaman Daftar Bab (`/bab`) dapat menghitung jumlah materi selesai dan status `Sedang dipelajari` secara akurat terhadap `completedLessonIds` di Zustand tanpa menebak pola string atau melakukan 11 request tambahan.
- **Contoh Uji:**
  ```powershell
  (Invoke-RestMethod http://localhost:3001/api/chapters).chapters | Select-Object order, slug, title, lessonCount, questionCount
  ```

---

### 4.3 `GET /api/chapters/:slug`

Mengambil konten lengkap satu bab (seluruh sub-materi, blok konten, 10 soal publik **tanpa kunci jawaban**, dan daftar sumber) beserta informasi navigasi bab sebelum dan sesudahnya. Dipakai pada **Halaman Materi (`/bab/:slug`)** dan **Halaman Latihan (`/bab/:slug/latihan`)**.

- **Path Parameter:**
  - `slug` (`string`, wajib) — salah satu dari 30 slug valid (terurut sesuai alur belajar CEFR A0 → A1 → A2 → B1 Bridge):
    `alphabet-greetings`, `numbers`, `time-dates`, `pronouns`, `to-be`, `articles`, `singular-plural`, `possessive-imperatives`, `demonstratives`, `there-is-are`, `prepositions`, `simple-present`, `present-continuous`, `simple-past`, `past-continuous`, `wh-questions`, `simple-future`, `present-perfect`, `basic-modals`, `used-to-modals`, `adjectives-comparatives`, `quantifiers-intensifiers`, `preferences-rather`, `conjunctions`, `contrast-conjunctions`, `gerund-infinitive`, `conditionals-basic`, `relative-clauses`, `passive-voice`, `daily-expressions`.

- **Response `200 OK`:**
  ```json
  {
    "chapter": {
      "id": "pronouns",
      "slug": "pronouns",
      "order": 3,
      "title": "Kata Ganti",
      "titleEn": "Pronouns",
      "description": "Kata ganti subjek, objek, dan kepemilikan: I, you, we, they, he, she, it.",
      "estimatedMinutes": 25,
      "lessonCount": 2,
      "lessonIds": ["pronouns-m1", "pronouns-m2"],
      "questionCount": 10,
      "lessons": [
        {
          "id": "pronouns-m1",
          "title": "Kata Ganti Subjek (Subject Pronouns)",
          "blocks": [
            {
              "type": "paragraph",
              "text": "**Pronoun** (kata ganti) adalah kata yang dipakai untuk **menggantikan kata benda**, supaya kita tidak mengulang nama yang sama terus-menerus."
            },
            {
              "type": "example",
              "en": "Andi is a student. He studies every day.",
              "id": "Andi adalah murid. Dia (laki-laki) belajar setiap hari.",
              "note": "\"He\" menggantikan \"Andi\"."
            },
            {
              "type": "table",
              "caption": "Kata ganti subjek",
              "headers": ["Pronoun", "Arti", "Contoh"],
              "rows": [
                ["I", "saya / aku", "I am a student."],
                ["you", "kamu / kalian", "You are kind."]
              ],
              "audioColumns": [0, 2]
            },
            {
              "type": "tip",
              "variant": "warning",
              "text": "**It** dipakai untuk benda dan hewan, bukan untuk orang."
            }
          ]
        }
      ],
      "exercises": [
        {
          "id": "pronouns-q1",
          "type": "multiple_choice",
          "prompt": "___ is my brother. His name is Andi.",
          "options": [
            { "id": "A", "text": "She" },
            { "id": "B", "text": "It" },
            { "id": "C", "text": "He" },
            { "id": "D", "text": "They" }
          ]
        },
        {
          "id": "pronouns-q7",
          "type": "essay",
          "prompt": "Tulis satu kata ganti untuk menggantikan kata dalam kurung: (Rina and I) are friends."
        }
      ],
      "sources": [
        "Basic English for Young Learners (Mujahidah dkk., IAIN Parepare, 2020), Bab III Pronouns — acuan topik, ditulis ulang dan dikoreksi.",
        "Cambridge Dictionary, English Grammar Today: Pronouns; Personal pronouns.",
        "British Council LearnEnglish: Pronouns."
      ]
    },
    "navigation": {
      "previous": {
        "slug": "numbers",
        "order": 2,
        "title": "Angka"
      },
      "next": {
        "slug": "to-be",
        "order": 4,
        "title": "To Be"
      }
    }
  }
  ```

- **Jaminan Keamanan Response (WAJIB):**
  Objek `exercises[*]` pada endpoint ini **DIJAMIN TIDAK MENGANDUNG** salah satu field berikut:
  - `correctOptionId`
  - `acceptedAnswers`
  - `sampleAnswer`
  - `explanation`

- **Response `404 Not Found` (`CHAPTER_NOT_FOUND`):**
  ```json
  {
    "error": {
      "code": "CHAPTER_NOT_FOUND",
      "message": "Bab yang kamu cari tidak ditemukan."
    }
  }
  ```

- **Contoh Uji:**
  ```powershell
  # Cek berhasil & pastikan tidak ada kunci jawaban bocor
  $res = Invoke-WebRequest http://localhost:3001/api/chapters/pronouns -UseBasicParsing
  $res.Content -match "correctOptionId|acceptedAnswers|sampleAnswer|explanation" # Harus False!
  ```

---

### 4.4 `POST /api/chapters/:slug/check`

Menilai jawaban latihan (6 pilihan ganda + 4 essay) di server menggunakan fungsi `gradeChapterQuiz()` dan `normalizeEssayAnswer()`.

- **Path Parameter:** `slug` (`string`, wajib — slug bab yang valid).
- **Request Header:** `Content-Type: application/json`
- **Request Body Schema (`CheckQuizRequestSchema`):**
  ```json
  {
    "answers": {
      "pronouns-q1": "C",
      "pronouns-q2": "A",
      "pronouns-q3": "B",
      "pronouns-q4": "D",
      "pronouns-q5": "A",
      "pronouns-q6": "A",
      "pronouns-q7": "We.",
      "pronouns-q8": "her",
      "pronouns-q9": "mine",
      "pronouns-q10": "They’re teachers!"
    }
  }
  ```
- **Aturan Validasi & Penilaian:**
  1. `answers` wajib berupa objek (`Record<string, string>`), setiap value maksimal **300 karakter**.
  2. Server mengiterasi seluruh 10 soal pada bab tersebut secara berurutan (`Q1`..`Q10`):
     - Key asing (ID soal yang tidak milik bab ini) diabaikan.
     - Soal yang tidak ada di `answers` diperlakukan sebagai string kosong `""` → dinilai salah (`isCorrect: false`).
  3. **Pilihan Ganda (`multiple_choice`):**
     - `isCorrect = rawAnswer.trim().toUpperCase() === question.correctOptionId`
     - `correctOptionId`: `"A" | "B" | "C" | "D"`
     - `correctAnswer`: **teks opsi yang benar** (misal `"He"`, bukan huruf `"C"`).
  4. **Essay (`essay`):**
     - Normalisasi `rawAnswer` dengan `normalizeEssayAnswer()`: `trim()` → `toLowerCase()` → ubah `‘ ’ \` ´` menjadi `'` → hapus `[.,!?;:"()]` → gabungkan spasi `\s+` menjadi satu spasi → `trim()`.
     - **Apostrof `'` dan tanda hubung `-` TIDAK dihapus** (agar `it's` ≠ `its`, dan `twenty-one` tetap utuh).
     - `isCorrect = normalized !== '' && question.acceptedAnswers.some(a => normalizeEssayAnswer(a) === normalized)`
     - `correctOptionId`: tidak disertakan (`undefined`).
     - `correctAnswer`: **`question.sampleAnswer`** (contoh kalimat/jawaban lengkap).
  5. **Skor & Status Lulus:**
     - `score`: jumlah soal dengan `isCorrect === true` (`0..10`).
     - `totalQuestions`: `10`.
     - `percentage`: `Math.round((score / totalQuestions) * 100)`.
     - `passed`: `percentage >= 70` (minimal 7 benar).

- **Response `200 OK`:**
  ```json
  {
    "chapterSlug": "pronouns",
    "score": 9,
    "totalQuestions": 10,
    "percentage": 90,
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
        "questionId": "pronouns-q6",
        "type": "multiple_choice",
        "isCorrect": false,
        "userAnswer": "A",
        "correctOptionId": "C",
        "correctAnswer": "its",
        "explanation": "Kepemilikan untuk hewan adalah **its**. \"it's\" berarti \"it is\"."
      },
      {
        "questionId": "pronouns-q7",
        "type": "essay",
        "isCorrect": true,
        "userAnswer": "We.",
        "correctAnswer": "We are friends.",
        "explanation": "\"Rina and I\" = kami, dalam bahasa Inggris **we**."
      },
      {
        "questionId": "pronouns-q10",
        "type": "essay",
        "isCorrect": true,
        "userAnswer": "They’re teachers!",
        "correctAnswer": "They are teachers.",
        "explanation": "Mereka = **they**, dan karena jamak, \"guru\" menjadi **teachers**."
      }
    ]
  }
  ```

- **Response `400 Bad Request` (`VALIDATION_ERROR`):**
  ```json
  {
    "error": {
      "code": "VALIDATION_ERROR",
      "message": "Format jawaban tidak valid.",
      "details": [
        {
          "path": "answers",
          "message": "Required"
        }
      ]
    }
  }
  ```

- **Response `400 Bad Request` (`INVALID_JSON`):**
  ```json
  {
    "error": {
      "code": "INVALID_JSON",
      "message": "Body request bukan JSON yang valid."
    }
  }
  ```

- **Response `404 Not Found` (`CHAPTER_NOT_FOUND`):**
  ```json
  {
    "error": {
      "code": "CHAPTER_NOT_FOUND",
      "message": "Bab yang kamu cari tidak ditemukan."
    }
  }
  ```

- **Contoh Uji (PowerShell & curl):**
  ```powershell
  $body = @{
    answers = @{
      "pronouns-q1" = "C"; "pronouns-q2" = "A"; "pronouns-q3" = "B"
      "pronouns-q4" = "D"; "pronouns-q5" = "A"; "pronouns-q6" = "C"
      "pronouns-q7" = "We."; "pronouns-q8" = "her"; "pronouns-q9" = "mine"
      "pronouns-q10" = "They're teachers!"
    }
  } | ConvertTo-Json -Depth 3

  Invoke-RestMethod -Method Post -Uri http://localhost:3001/api/chapters/pronouns/check -ContentType "application/json" -Body $body
  ```
  ```bash
  curl -s -X POST http://localhost:3001/api/chapters/pronouns/check \
    -H "Content-Type: application/json" \
    -d '{"answers":{"pronouns-q1":"C","pronouns-q2":"A","pronouns-q3":"B","pronouns-q4":"D","pronouns-q5":"A","pronouns-q6":"C","pronouns-q7":"We.","pronouns-q8":"her","pronouns-q9":"mine","pronouns-q10":"They'\''re teachers!"}}'
  ```

---

## 5. Kontrak Integrasi Frontend (`src/lib/api.ts` & `src/hooks/useChapters.ts`)

### 5.1 Konfigurasi Base URL & `ApiError`
- `const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';`
- Definisikan kelas `ApiError extends Error` yang menyimpan `status: number` dan `code: string` dari respons JSON server. Jika `fetch` gagal karena jaringan mati, lempar `new ApiError(0, 'NETWORK_ERROR', 'Tidak dapat terhubung ke server. Periksa koneksi internetmu.')`.

### 5.2 Konvensi TanStack Query (`src/hooks/useChapters.ts`)

| Hook | Endpoint | `queryKey` | Opsi Disarankan |
|---|---|---|---|
| `useChapters()` | `GET /api/chapters` | `['chapters']` | `staleTime: 5 * 60 * 1000`, `retry: 1` |
| `useChapter(slug)` | `GET /api/chapters/:slug` | `['chapter', slug]` | `enabled: Boolean(slug)`, `staleTime: 5 * 60 * 1000`, `retry: (count, err) => !(err instanceof ApiError && err.status === 404) && count < 1` |
| `useCheckQuiz(slug)` | `POST /api/chapters/:slug/check` | Mutation (tanpa `queryKey`) | `retry: 0`. Pada `onSuccess`: simpan ke `progressStore.recordQuizResult(...)` + tampilkan `toast.success(...)` (jika lulus) atau `toast(...)` (jika perlu latihan lagi). Pada `onError`: tampilkan `toast.error(err.message)`. |

---

## 6. Checklist Smoke Test API (QA Kurikulum 30 Bab)

Backend dinyatakan selesai apabila seluruh 8 pengujian berikut lulus:

- [x] `GET /api/health` mengembalikan `200` dengan `chapterCount: 30`.
- [x] `GET /api/chapters` mengembalikan `200`, tepat 30 bab berurutan (`order: 1..30`), dan setiap item memiliki `lessonIds`.
- [x] `GET /api/chapters/pronouns` mengembalikan `200` lengkap dengan `navigation.previous.slug === "time-dates"` dan `navigation.next.slug === "to-be"`.
- [x] `GET /api/chapters/alphabet-greetings` memiliki `navigation.previous === null`, dan `GET /api/chapters/daily-expressions` memiliki `navigation.next === null`.
- [x] Response `GET /api/chapters/:slug` untuk seluruh 30 bab **tidak mengandung** string `correctOptionId`, `acceptedAnswers`, `sampleAnswer`, maupun `explanation`.
- [x] `GET /api/chapters/bab-ngawur` mengembalikan `404` dengan `error.code === "CHAPTER_NOT_FOUND"`, dan `GET /api/tidak-ada` mengembalikan `404` dengan `error.code === "NOT_FOUND"`.
- [x] `POST /api/chapters/pronouns/check` dengan 10 jawaban Pilihan Ganda benar mengembalikan `200`, `score: 10`, `percentage: 100`, `passed: true`.
- [x] `POST /api/chapters/pronouns/check` dengan body `{}` mengembalikan `400` (`VALIDATION_ERROR`), dan body JSON rusak `{` mengembalikan `400` (`INVALID_JSON`) bukan HTML stack trace.
