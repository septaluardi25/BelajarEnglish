---
name: "Learn English — Soft Pastel Blue & Crisp White Design System"
description: "Design tokens, layout rules, component specs, and linked Google Stitch layout structure for Learn English (formerly Polkadot / DasarEnglish, re-themed to Soft Blue)."
platform: "responsive-web"
theme: "soft-pastel-blue-with-crisp-white"
stitchProjectId: "10679428808495692988"
stitchProjectUrl: "https://stitch.google.com/projects/10679428808495692988"
stitchDesignSystemNode: "node_7532509022675231269"
colors:
  primary: "#2563EB"
  primaryHover: "#1D4ED8"
  primaryDeep: "#1E40AF"
  navyDeep: "#1E3A5F"
  navyDeepest: "#0F294A"
  blueAccent: "#60A5FA"
  pastelAnchor: "#BFDBFE"
  subtleBlue: "#DBEAFE"
  iceTint: "#EFF6FF"
  background: "#F5F9FF"
  surface: "#FFFFFF"
  border: "#BFDBFE"
  textPrimary: "#0F294A"
  textSecondary: "#1E3A5F"
  textMuted: "#3B5B84"
  textOnPrimary: "#FFFFFF"
  success: "#047857"
  successSoft: "#ECFDF5"
  successBorder: "#A7F3D0"
  error: "#B91C1C"
  errorSoft: "#FEF2F2"
  errorBorder: "#FCA5A5"
  warning: "#92400E"
  warningSoft: "#FFFBEB"
  warningBorder: "#FDE68A"
typography:
  headingFont: "Plus Jakarta Sans, sans-serif"
  bodyFont: "Inter, sans-serif"
  monoFont: "JetBrains Mono, monospace"
  baseSize: "16px"
  iconFont: "Material Symbols Outlined"
spacing:
  unit: "4px"
  scale: [0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64]
borderRadius:
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
  2xl: "24px"
  pill: "9999px"
---

# Referensi Project Google Stitch (Terhubung)

| Atribut | Nilai |
|---|---|
| **Project URL** | https://stitch.google.com/projects/10679428808495692988 |
| **Project ID** | `10679428808495692988` |
| **Design System Aktif** | `node_7532509022675231269` — *DasarEnglish — All-Pink Modern Design System* |

### Peta Screen Resmi DasarEnglish (10 Screen: Desktop & Mobile)

| Halaman & Route | Desktop Screen ID (`1280px`) | Mobile Screen ID (`390px`) |
|---|---|---|
| **Beranda (`/`)** | `node_5992300751186502452` | `node_7936424308535325881` |
| **Daftar Bab (`/bab`)** | `node_11121505793559181829` | `node_2658862908573601839` |
| **Materi Bab (`/bab/:slug`)** | `node_256663266932731085` | `node_17747507881100922012` |
| **Latihan Kuis (`/bab/:slug/latihan`)** | `node_13695289765074137559` | `node_4075378763126374829` |
| **Halaman 404 (`*`)** | `node_7259636928166051430` | `node_14259091120737470702` |

> **Catatan Scope:** Di canvas Stitch juga terdapat 2 screen `Katalog Produk` (`node_18284748610892707398` & `node_4271001247020221195`) yang **di luar scope** aplikasi DasarEnglish V1 dan tidak diimplementasikan.

---

# 1. Overview & Theme

**Learn English** *(sebelumnya Polkadot / DasarEnglish)* is a modern, high-contrast, distraction-free web application for Indonesian teenagers and adult beginners learning English from scratch (30 structured chapters from CEFR A0 to B1 Bridge with interactive pronunciation audio, Verb 1–2–3 dictionary, and multiple-choice quizzes).

- **Aesthetic Direction:** Modern editorial EdTech — **Soft Pastel Blue (`#BFDBFE`)** structural anchors (navbar, hero gradient & pastel secondary buttons), **Vibrant Cobalt Blue (`#2563EB`)** CTAs, crisp **Pure White (`#FFFFFF`)** reading cards on a **Soft Ice Blue (`#F5F9FF`)** canvas, and **Deep Navy-Slate (`#0F294A` / `#1E3A5F`)** typography for sharp legibility with **zero black**.
- **Personality:** Calm, trustworthy, crisp, modern, and welcoming — high clarity for focused study.
- **Target Surfaces:** Responsive Web only — **Desktop (`1280px–1440px`)**, **Tablet (`768px`)**, and **Mobile (`375px–390px`)**. No native mobile OS chrome.
- **Language Context:** UI labels and grammar explanations are in **Bahasa Indonesia**; English sentences, vocabulary, formulas, and audio playback examples are in **American English (`en-US`)**.

---

# 2. Colors & Roles

Seluruh token warna berikut mengadopsi tata letak Stitch Design System `node_7532509022675231269` yang diperbarui ke palet **Biru Soft (Soft Pastel Blue & Crisp White)**:

```yaml
colors:
  brand:
    navy-950:  "#0F294A"     # Deepest navy ink (primary heading & body text)
    navy-900:  "#1E3A5F"     # Deep slate-blue structural accent & secondary text
    blue-800:  "#1E40AF"     # Rich cobalt captions, metadata, table headers & formula text
    blue-700:  "#1D4ED8"     # Hover state & accessible small text
    blue-600:  "#2563EB"     # Primary interactive blue: main CTA, progress bar, active audio, links, focus ring
    blue-400:  "#60A5FA"     # Soft sky-blue borders & decorative accents
    blue-200:  "#BFDBFE"     # Soft pastel blue anchor: navbar, hero banner, pastel secondary button, borders
    blue-100:  "#DBEAFE"     # Soft blue subtle surface: table header, inactive badges, progress track
    blue-50:   "#EFF6FF"     # Ice-blue tint: info tip, selected answer, idle audio button, chapter badge
  neutral:
    canvas:    "#F5F9FF"     # Soft ice-blue page background
    surface:   "#FFFFFF"     # Pure white cards, inputs, modals, mobile bottom nav
    subtle:    "#DBEAFE"     # Inactive badges, progress track, muted pills
    border:    "#BFDBFE"     # 1px crisp soft-blue card borders and dividers
    ink-900:   "#0F294A"     # Primary deep navy text on white & pastel-blue surfaces
    ink-600:   "#1E3A5F"     # Secondary slate-blue text / Indonesian translations
    ink-500:   "#3B5B84"     # Captions, metadata, placeholders
  semantic:
    success-text:   "#047857"
    success-bg:     "#ECFDF5"
    success-border: "#A7F3D0"
    error-text:     "#B91C1C"
    error-bg:       "#FEF2F2"
    error-border:   "#FCA5A5"
    warning-text:   "#92400E"
    warning-bg:     "#FFFBEB"
    warning-border: "#FDE68A"
```

### Contrast & Pairing Rules (WCAG AA/AAA)
- On `#FFFFFF` / `#F5F9FF` / `#BFDBFE`: use `#0F294A` (`ink-900`, contrast `> 12:1` on white) for primary headings & body, `#1E3A5F` (`ink-600`, contrast `> 9:1`) for secondary text/translations, and `#3B5B84` (`ink-500`) for metadata.
- On `#2563EB` (primary blue buttons/badges): always use pure `#FFFFFF` text (contrast `5.17:1`). **Never** place light blue (`#60A5FA` / `#BFDBFE`) text on white or ice-blue backgrounds.
- **Semantic Clarity:** Always pair `#B91C1C` / `#FEF2F2` with a clear `cancel` or `error` Material icon and explicit label (`"Salah"` / `"Wajib diisi"`).

---

# 3. Typography

- **Headings:** `Plus Jakarta Sans` (Weights `600`, `700`, `800`) — modern editorial geometry with crisp numerals.
- **Body & UI:** `Inter` (Weights `400`, `500`, `600`) — optimal long-form readability for bilingual text.
- **Grammar Formulas:** `JetBrains Mono` (Weights `400`, `500`) — clearly separates sentence patterns from regular prose.
- **Icons:** `Material Symbols Outlined` (`20px` inline, `24px` navigation, optical size 24, weight 400).

| Role | Font | Desktop Size | Mobile Size | Line Height | Weight |
|---|---|---:|---:|---:|---:|
| Display / Hero H1 | Plus Jakarta Sans | `40px` (`2.5rem`) | `28px` (`1.75rem`) | `1.15` | `800` |
| Page Title H1 | Plus Jakarta Sans | `30px` (`1.875rem`) | `24px` (`1.5rem`) | `1.25` | `700` |
| Section H2 | Plus Jakarta Sans | `22px` (`1.375rem`) | `20px` (`1.25rem`) | `1.3` | `700` |
| Card / Sub-heading H3 | Plus Jakarta Sans | `18px` (`1.125rem`) | `17px` (`1.0625rem`) | `1.35` | `600` |
| Body Prose | Inter | `16px` (`1rem`) | `16px` (`1rem`) | `1.65` | `400` |
| English Example Line | Inter | `17px` (`1.0625rem`) | `16px` (`1rem`) | `1.5` | `600` |
| Formula Pattern | JetBrains Mono | `15px` (`0.9375rem`) | `14px` (`0.875rem`) | `1.5` | `500` |
| UI Label / Button | Inter | `14px` (`0.875rem`) | `14px` (`0.875rem`) | `1.2` | `600` |
| Caption / Badge | Inter | `12px` (`0.75rem`) | `12px` (`0.75rem`) | `1.3` | `600` |

> **Mobile Input Rule:** All `<input>` fields (essay answers) MUST be at least `16px` (`text-base`) to prevent automatic viewport zoom on iOS Safari.

---

# 4. Layout Principles

- **Max Content Width:** `1152px` (`max-w-6xl`) centered with horizontal padding `16px` mobile (`px-4`), `24px` tablet (`sm:px-6`), `32px` desktop (`lg:px-8`).
- **Reading Column Width:** Maximum `768px` (`max-w-3xl`) for lesson reading and quiz screens.
- **Global Shell:**
  - **Desktop (`≥ 768px`):** Sticky **Soft Pastel Blue (`#BFDBFE`)** / **Crisp White** top navbar (`height: 64px`, `border-b border-[#BFDBFE]`) with `Learn English` brand logo (`#0F294A` + `#2563EB` accent), nav links (`Beranda`, `Daftar Bab`, `Kamus Verb`), and audio speed toggle pill (`1.0x` / `0.75x`).
  - **Mobile (`< 768px`):** Compact sticky top bar (`height: 56px`) + fixed **Pure White (`#FFFFFF`) Bottom Navigation Bar** (`height: 64px`, top border `#BFDBFE`, active tab `#2563EB`, inactive `#3B5B84`) with 4 tabs (`Beranda`, `Bab`, `Verb`, `Lanjut`), plus `pb-20` on `<main>`.
- **Chapters Grid (`/bab`):** Mobile 1 col (`gap-4`), Tablet 2 cols (`gap-5`), Desktop 3 cols (`gap-6`).
- **Lesson Reader (`/bab/:slug`):** Desktop (`≥ 1024px`) 2 columns (sticky left sidebar `280px` + `max-w-3xl` reading column); Mobile horizontal scrollable sub-lesson pills at top.
- **Tables:** Always wrapped in `overflow-x-auto` rounded container (`border #BFDBFE`).

---

# 5. Elevation, Shapes & Motion

- **Level 0 (Flat):** Canvas `#F5F9FF`, embedded ice-blue panels (`#EFF6FF` / `#DBEAFE`).
- **Level 1 (Card):** `#FFFFFF` surface + `1px solid #BFDBFE` + `0 2px 6px rgba(37, 99, 235, 0.05)`.
- **Level 2 (Hover / Hero Floating Card):** `#FFFFFF` surface + `1px solid #60A5FA` + `0 10px 24px -6px rgba(37, 99, 235, 0.14)`.
- **Level 3 (Sticky Header / Bottom Bar / Toast):** `0 4px 16px rgba(30, 58, 95, 0.10)`.
- **Corners:** `rounded-xl` (`12px`) for buttons/inputs, `rounded-2xl` (`16px`) for cards/formula blocks, `rounded-3xl` (`24px`) for hero panels, `rounded-full` for pills/badges/audio buttons.
- **Motion:** State change `150ms ease-out`, surface enter `250ms cubic-bezier(0.2, 0, 0, 1)`.

---

# 6. Component Guidelines

- **Primary Button:** `#2563EB` bg, `#FFFFFF` text, hover `#1D4ED8`, `min-h-[44px]`, `rounded-xl`.
- **Pastel Secondary Button:** `#BFDBFE` or `#EFF6FF` bg, `#0F294A` / `#1E3A5F` text, border `#60A5FA` / `#BFDBFE`, hover `#DBEAFE`.
- **White Outline Button:** `#FFFFFF` bg, `#1E3A5F` text, border `1.5px solid #BFDBFE`, hover `#EFF6FF` + border `#2563EB`.
- **AudioButton:** Idle `#EFF6FF` bg + `#2563EB` `volume_up` (`border #BFDBFE`); Active playing `#2563EB` bg + `#FFFFFF` `stop_circle` (`ring-4 ring-[#DBEAFE]`); Unsupported `#DBEAFE` bg + `#1E40AF` opacity-50 `volume_off`.
- **ExampleBlock:** `#FFFFFF` card (`border #BFDBFE`, left bar `4px solid #2563EB`), `AudioButton`, `#0F294A` bold EN, `#1E3A5F` ID, `#3B5B84` italic note.
- **FormulaBlock:** Soft pastel blue `#EFF6FF` card (`border #BFDBFE`), `#2563EB` pill label (white text), `#FFFFFF` monospace pattern box (`#1E40AF` text, `border #BFDBFE`), pure-white example rows with `AudioButton`.
- **TableBlock:** `#FFFFFF` card, `#DBEAFE` header (`#1E40AF` bold text), hover `#F5F9FF`, inline compact blue `AudioButton` on `audioColumns`.
- **TipBlock:** `info` (`#EFF6FF` bg, `#BFDBFE` border, `#2563EB` icon, `#0F294A` text); `warning` (`#FFFBEB` bg, `#FDE68A` border, `#92400E` icon/text).
- **Quiz Options & Inputs:** MC selected `border-2 #2563EB` + `#EFF6FF`; graded correct emerald + `check_circle` + `"Benar"`; graded wrong red + `cancel` + `"Salah"`.

---

# 7. Do's and Don'ts

- **Do:** Ikuti layout dan proporsi visual dari 10 screen resmi di Stitch Project `10679428808495692988`.
- **Do:** Gunakan `#0F294A` / `#1E3A5F` untuk teks (bukan hitam `#000000` / `#111114`) agar harmonis dengan tema **Biru Soft & Putih**.
- **Do:** Selalu pasangkan warna merah error (`#B91C1C`) dengan ikon `cancel`/`error` dan label teks.
- **Don't:** Jangan gunakan latar belakang hitam/gelap di halaman mana pun.
- **Don't:** Jangan implementasikan 2 screen `Katalog Produk` yang ada di canvas Stitch (di luar scope Learn English).

---

# 8. Tailwind CSS v4 Token Mapping (`src/index.css`)

Salin persis blok ini ke `src/index.css`:

```css
@import "tailwindcss";

@theme {
  /* Brand Colors: Soft Pastel Blue & Crisp White */
  --color-navy-950: #0F294A;
  --color-navy-900: #1E3A5F;
  --color-blue-800: #1E40AF;
  --color-blue-700: #1D4ED8;
  --color-blue-600: #2563EB;
  --color-blue-400: #60A5FA;
  --color-blue-200: #BFDBFE;
  --color-blue-100: #DBEAFE;
  --color-blue-50: #EFF6FF;

  /* Light Surfaces & Deep Navy-Blue Ink */
  --color-canvas: #F5F9FF;
  --color-surface: #FFFFFF;
  --color-surface-subtle: #DBEAFE;
  --color-border: #BFDBFE;
  --color-ink-900: #0F294A;
  --color-ink-600: #1E3A5F;
  --color-ink-500: #3B5B84;

  /* Semantic Colors */
  --color-success: #047857;
  --color-success-soft: #ECFDF5;
  --color-success-border: #A7F3D0;
  --color-error: #B91C1C;
  --color-error-soft: #FEF2F2;
  --color-error-border: #FCA5A5;
  --color-warning: #92400E;
  --color-warning-soft: #FFFBEB;
  --color-warning-border: #FDE68A;

  /* Typography */
  --font-heading: "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif;
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;
}
```
