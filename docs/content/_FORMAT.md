# Format File Materi (`docs/content/` & `server/data/chapters/<slug>.ts`)

> **Catatan Single Source of Truth (Update Kurikulum 24 Bab):**  
> Mulai versi kurikulum 24 bab (CEFR A0 → A2), seluruh berkas TypeScript di `server/data/chapters/<slug>.ts` (tanpa prefiks nomor file agar bebas konflik saat reorder) bersama urutan resmi pada `server/data/chapters/index.ts` adalah **single source of truth** aplikasi. Berkas markdown di `docs/content/bab-01-*.md` s.d. `bab-11-*.md` disimpan sebagai arsip draf awal materi v1. Seluruh 24 bab kini memakai format **10 soal Pilihan Ganda (`multiple_choice`)** per bab.

Dokumen ini menjelaskan format penulisan blok materi dan aturan pedagogis untuk setiap bab.
Setiap bab disimpan di `server/data/chapters/<slug>.ts` sesuai skema di `docs/PRD.md` (bagian "Model Data").

---

## 1. Aturan umum

1. Bahasa penjelasan: **Bahasa Indonesia** yang sederhana (target: remaja/dewasa pemula).
2. Contoh kalimat: **Bahasa Inggris standar Amerika (en-US)**, karena suara memakai `en-US`.
3. Setiap contoh Bahasa Inggris **wajib** punya terjemahan Bahasa Indonesia.
4. Kata ganti "dia" dalam Bahasa Indonesia ambigu. Tulis `dia (laki-laki)` / `dia (perempuan)` bila perlu.
5. Teks dalam `paragraph` dan `tip` boleh memakai `**tebal**`. Tidak boleh format markdown lain.
6. Jangan menyalin kalimat dari PDF referensi kata per kata. Tulis ulang dengan kata-kata sendiri.
7. Teks Bahasa Inggris yang dibacakan suara harus pendek (maksimal ±15 kata) agar Web Speech API stabil.

## 2. Header bab

```markdown
# Bab 3 — Kata Ganti (Pronouns)

| Field | Value |
|---|---|
| id | `pronouns` |
| slug | `pronouns` |
| order | 3 |
| title | Kata Ganti |
| titleEn | Pronouns |
| estimatedMinutes | 20 |
| description | Satu kalimat ringkasan isi bab (maks. 140 karakter). |
```

- `id` dan `slug` selalu sama, huruf kecil, pakai tanda `-`.

## 3. Materi (lesson)

```markdown
## Materi 3.1 — Kata Ganti Subjek (Subject Pronouns)
lessonId: `pronouns-m1`
```

- `lessonId` = `<slug>-m<nomor>`.
- Satu bab berisi 2–3 materi. Setiap materi berisi beberapa **blok** berurutan.

### 3.1 Jenis blok

Setiap blok diawali penanda dalam kurung siku di baris sendiri.

**`[heading]`** — subjudul di dalam materi.
```markdown
[heading]
Kapan memakai "an"?
```

**`[paragraph]`** — paragraf penjelasan.
```markdown
[paragraph]
Kata ganti subjek dipakai sebagai **pelaku** dalam kalimat.
```

**`[example]`** — satu contoh kalimat. Baris `EN` mendapat tombol suara.
`NOTE` dan `AUDIO` opsional. `AUDIO` dipakai hanya jika teks yang dibacakan harus berbeda dari teks `EN`.
```markdown
[example]
EN: She is my sister.
ID: Dia (perempuan) adalah saudara perempuanku.
NOTE: "She" dipakai untuk satu orang perempuan.
```

**`[formula]`** — rumus kalimat beserta 1–3 contoh.
```markdown
[formula]
LABEL: Kalimat positif
PATTERN: Subject + am/is/are + kata benda/kata sifat/keterangan
EN: I am happy.
ID: Saya senang.
EN: They are at home.
ID: Mereka ada di rumah.
```

**`[table audio=0]`** — tabel. `audio=` berisi indeks kolom (mulai dari 0) yang sel-selnya
berbahasa Inggris dan mendapat tombol suara. Boleh lebih dari satu: `audio=0,2`. Boleh tanpa audio: `[table]`.
`CAPTION:` opsional di baris pertama.
```markdown
[table audio=0,2]
CAPTION: Kata ganti subjek
| Pronoun | Arti | Contoh |
|---|---|---|
| I | saya / aku | I am a student. |
```

**`[vocab]`** — daftar kosakata (ditampilkan sebagai kartu dengan tombol suara).
Format per baris: `- <english> | <indonesia>` dan opsional `| audio: <teks dibacakan>`.
```markdown
[vocab]
- apple | apel
- hour | jam (satuan waktu)
```

**`[tip info]`** atau **`[tip warning]`** — kotak catatan. `warning` untuk kesalahan umum.
```markdown
[tip warning]
Jangan menulis "He don't". Yang benar: **He doesn't**.
```

## 4. Latihan (exercises)

```markdown
## Latihan
```

- Setiap bab: **6 soal pilihan ganda** (`multiple_choice`) lalu **4 soal essay** (`essay`). Total 10.
- `id` soal = `<slug>-q<nomor>`, nomor 1–10 berurutan.

### 4.1 Pilihan ganda

```markdown
### Q1 · multiple_choice · `pronouns-q1`
PROMPT: ___ is my brother. His name is Andi.
- A: She
- B: He
- C: It
- D: They
CORRECT: B
EXPLANATION: "His" dan "brother" menunjukkan laki-laki, jadi subjeknya **He**.
```

Aturan:
- Selalu 4 opsi (A–D), **tepat satu** jawaban benar.
- Opsi pengecoh harus benar-benar salah dalam konteks soal (tidak boleh ada dua jawaban yang sama-sama bisa diterima).
- Sebarkan posisi jawaban benar (jangan selalu B).

### 4.2 Essay (jawaban singkat yang dinilai otomatis)

```markdown
### Q7 · essay · `pronouns-q7`
PROMPT: Ganti kata yang dikurung dengan kata ganti yang tepat: (Rina and I) are friends.
ACCEPTED:
- we
SAMPLE: We are friends.
EXPLANATION: "Rina and I" = kami, dalam Bahasa Inggris **we**.
```

Aturan (sangat penting, karena dinilai otomatis tanpa AI):
- Jawaban dicocokkan setelah dinormalisasi: huruf kecil, spasi berlebih dihapus, tanda baca `. , ! ? ; : " ( )` dihapus,
  apostrof miring (`’`) diubah jadi `'`. Apostrof **tidak** dihapus.
- `ACCEPTED` harus memuat **semua** jawaban benar yang mungkin, termasuk bentuk singkatan
  (contoh: `I am not` dan `I'm not`; `does not` dan `doesn't`).
- Hanya buat soal yang jawabannya **bisa didaftar lengkap**: melengkapi titik-titik, mengubah ke bentuk
  negatif/tanya, menyusun kata, atau menerjemahkan kalimat sangat pendek.
- Untuk soal menyusun kata, pastikan tidak ada susunan lain yang juga benar (contoh: `is / this / my / book`
  bisa jadi "This is my book" **dan** "Is this my book?" → keduanya wajib dimasukkan, atau ubah soalnya).
- Untuk soal terjemahan, sebutkan gender "dia" dan jangan pakai kata yang punya banyak sinonim.
- Jelaskan di `PROMPT` apa yang harus ditulis: satu kata atau satu kalimat lengkap.
- `SAMPLE` = contoh jawaban lengkap yang ditampilkan setelah dinilai.

## 5. Sumber

Di akhir file:

```markdown
## Sumber
- Basic English for Young Learners (Mujahidah dkk., IAIN Parepare, 2020), Bab III — acuan topik, ditulis ulang dan dikoreksi.
- Cambridge Dictionary, English Grammar Today: <topik>
- British Council LearnEnglish: <topik>
```
