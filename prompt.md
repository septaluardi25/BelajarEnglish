kamu seorang senior engineering ditugaskan untuk implementasi prd

Silakan baca dan pahami seluruh dokumen yang ada di folder docs lalu kerjakan 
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
  - [ ] `npm run validate:content`, `npm run lint`, dan `npm run build` semuanya exit code `0`.
  - [ ] Nol horizontal overflow di mobile (`375px`), tablet (`768px`), dan desktop (`1440px`); nol error di console browser.
  - [ ] Nol kredensial/secret atau file `.env` yang ter-commit.
  - [ ] Website live di Vercel; seluruh endpoint `/api/*` dan hard-refresh rute SPA bekerja tanpa 404.
  - [ ] Seluruh checklist penerimaan akhir di `docs/PRD.md` Bagian 13 tercentang.
- **Verifikasi:** Jalankan ketiga script npm + smoke test langsung di URL Vercel produksi.

---