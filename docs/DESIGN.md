---
name: "Polkadot — All-Pink Pastel & Rose with Crisp White Design System"
description: "Design tokens, layout rules, component specs, and linked Google Stitch screen references for Polkadot (formerly DasarEnglish, Project ID: 10679428808495692988)."
platform: "responsive-web"
theme: "all-pink-pastel-and-rose-with-crisp-white"
stitchProjectId: "10679428808495692988"
stitchProjectUrl: "https://stitch.google.com/projects/10679428808495692988"
stitchDesignSystemNode: "node_7532509022675231269"
colors:
  primary: "#DB2777"
  primaryHover: "#BE185D"
  primaryDeep: "#9D174D"
  roseDeep: "#831843"
  roseDeepest: "#500724"
  pinkAccent: "#F472B6"
  pastelAnchor: "#FBCFE8"
  subtlePink: "#FCE7F3"
  blushTint: "#FDF2F8"
  background: "#FFF5F8"
  surface: "#FFFFFF"
  border: "#FBCFE8"
  textPrimary: "#500724"
  textSecondary: "#831843"
  textMuted: "#9D174D"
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

**Polkadot** *(sebelumnya DasarEnglish)* is a modern, high-contrast, distraction-free web application for Indonesian teenagers and adult beginners learning English from scratch (30 structured chapters from CEFR A0 to B1 Bridge with interactive pronunciation audio, Verb 1–2–3 dictionary, and multiple-choice quizzes).

- **Aesthetic Direction:** Modern editorial EdTech — **Soft Pastel Pink (`#FBCFE8`)** structural anchors (navbar, hero & formula cards), **Vibrant Pink (`#DB2777`)** CTAs, crisp **Pure White (`#FFFFFF`)** reading cards on a **Soft Blush (`#FFF5F8`)** canvas, and **Deep Rose-Pink (`#500724` / `#831843`)** typography for sharp legibility with **zero black**.
- **Personality:** Chic, modern, confident, crisp, and approachable — never childish, neon-heavy, or visually noisy.
- **Target Surfaces:** Responsive Web only — **Desktop (`1280px–1440px`)**, **Tablet (`768px`)**, and **Mobile (`375px–390px`)**. No native mobile OS chrome.
- **Language Context:** UI labels and grammar explanations are in **Bahasa Indonesia**; English sentences, vocabulary, formulas, and audio playback examples are in **American English (`en-US`)**.

---

# 2. Colors & Roles

Seluruh token warna berikut disinkronkan 1-ke-1 dengan Stitch Design System `node_7532509022675231269`:

```yaml
colors:
  brand:
    rose-950:  "#500724"     # Deepest rose-pink ink (primary heading & body text)
    rose-900:  "#831843"     # Deep rose-pink structural accent & secondary text
    pink-800:  "#9D174D"     # Rich rose-pink captions, metadata & formula text
    pink-700:  "#BE185D"     # Pink hover, secondary rose CTA, accessible small text
    pink-600:  "#DB2777"     # Primary interactive pink: main CTA, progress bar, active audio, links, focus ring
    pink-400:  "#F472B6"     # Luminous soft pink borders & decorative accents
    pink-200:  "#FBCFE8"     # Soft pastel pink anchor: navbar, hero banner, formula block, secondary button, borders
    pink-100:  "#FCE7F3"     # Soft pink subtle surface: table header, inactive badges, progress track, muted pills
    pink-50:   "#FDF2F8"     # Blush tint: info tip, selected answer, idle audio button, chapter badge
  neutral:
    canvas:    "#FFF5F8"     # Soft blush page background
    surface:   "#FFFFFF"     # Pure white cards, inputs, modals, mobile bottom nav
    subtle:    "#FCE7F3"     # Inactive badges, progress track, muted pills
    border:    "#FBCFE8"     # 1px crisp rose-tinted card borders and dividers
    ink-900:   "#500724"     # Primary deep rose-pink text on white & pastel-pink surfaces
    ink-600:   "#831843"     # Secondary rose-pink text / Indonesian translations
    ink-500:   "#9D174D"     # Captions, metadata, placeholders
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
- On `#FFFFFF` / `#FFF5F8` / `#FBCFE8`: use `#500724` (`ink-900`, contrast `> 12:1` on white) for primary headings & body, `#831843` (`ink-600`, contrast `> 8:1`) for secondary text/translations, and `#9D174D` (`ink-500`) for metadata.
- On `#DB2777` (primary pink buttons/badges): always use pure `#FFFFFF` text (contrast `5.1:1`). **Never** place light pink (`#F472B6` / `#FBCFE8`) text on white or blush backgrounds.
- **Distinguishing Brand Pink from Error Red:** Never rely on color alone for quiz wrong states or validation errors. Always pair `#B91C1C` / `#FEF2F2` with a clear `cancel` or `error` Material icon and explicit label (`"Salah"` / `"Wajib diisi"`), so users immediately tell semantic error red apart from brand pink (`#DB2777`).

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
  - **Desktop (`≥ 768px`):** Sticky **Soft Pastel Pink (`#FBCFE8`)** / **Crisp White (`#FFFFFF`)** top navbar (`height: 64px`, `border-b border-[#FBCFE8]`) with `DasarEnglish` brand logo (`#500724` + `#DB2777` accent), nav links (`Beranda`, `Daftar Bab`), and audio speed toggle pill (`1.0x` / `0.75x`).
  - **Mobile (`< 768px`):** Compact sticky top bar (`height: 56px`) + fixed **Pure White (`#FFFFFF`) Bottom Navigation Bar** (`height: 64px`, top border `#FBCFE8`, active tab `#DB2777`, inactive `#9D174D`) with 3 tabs (`Beranda`, `Bab`, `Lanjut`), plus `pb-20` on `<main>`.
- **Chapters Grid (`/bab`):** Mobile 1 col (`gap-4`), Tablet 2 cols (`gap-5`), Desktop 3 cols (`gap-6`).
- **Lesson Reader (`/bab/:slug`):** Desktop (`≥ 1024px`) 2 columns (sticky left sidebar `280px` + `max-w-3xl` reading column); Mobile horizontal scrollable sub-lesson pills at top.
- **Tables:** Always wrapped in `overflow-x-auto` rounded container (`border #FBCFE8`).

---

# 5. Elevation, Shapes & Motion

- **Level 0 (Flat):** Canvas `#FFF5F8`, embedded blush panels (`#FDF2F8` / `#FCE7F3`).
- **Level 1 (Card):** `#FFFFFF` surface + `1px solid #FBCFE8` + `0 2px 6px rgba(219, 39, 119, 0.05)`.
- **Level 2 (Hover / Hero Floating Card):** `#FFFFFF` surface + `1px solid #F472B6` + `0 10px 24px -6px rgba(219, 39, 119, 0.14)`.
- **Level 3 (Sticky Header / Bottom Bar / Toast):** `0 4px 16px rgba(131, 24, 67, 0.10)`.
- **Corners:** `rounded-xl` (`12px`) for buttons/inputs, `rounded-2xl` (`16px`) for cards/formula blocks, `rounded-3xl` (`24px`) for hero panels, `rounded-full` for pills/badges/audio buttons.
- **Motion:** State change `150ms ease-out`, surface enter `250ms cubic-bezier(0.2, 0, 0, 1)`.

---

# 6. Component Guidelines

- **Primary Button:** `#DB2777` bg, `#FFFFFF` text, hover `#BE185D`, `min-h-[44px]`, `rounded-xl`.
- **Pastel Secondary Button:** `#FBCFE8` or `#FDF2F8` bg, `#500724` / `#831843` text, border `#F472B6` / `#FBCFE8`, hover `#FCE7F3`.
- **White Outline Button:** `#FFFFFF` bg, `#831843` text, border `1.5px solid #FBCFE8`, hover `#FDF2F8` + border `#DB2777`.
- **AudioButton:** Idle `#FDF2F8` bg + `#DB2777` `volume_up` (`border #FBCFE8`); Active playing `#DB2777` bg + `#FFFFFF` `stop_circle` (`ring-4 ring-[#FCE7F3]`); Unsupported `#FCE7F3` bg + `#9D174D` opacity-50 `volume_off`.
- **ExampleBlock:** `#FFFFFF` card (`border #FBCFE8`, left bar `4px solid #DB2777`), `AudioButton`, `#500724` bold EN, `#831843` ID, `#9D174D` italic note.
- **FormulaBlock:** Soft pastel pink `#FBCFE8` / `#FDF2F8` card (`border #F472B6`), `#DB2777` pill label (white text), `#FFFFFF` monospace pattern box (`#500724` / `#9D174D` text, `border #FBCFE8`), pure-white example rows with `AudioButton`.
- **TableBlock:** `#FFFFFF` card, `#FCE7F3` header (`#500724` bold text), hover `#FFF5F8`, inline compact pink `AudioButton` on `audioColumns`.
- **TipBlock:** `info` (`#FDF2F8` bg, `#FBCFE8` border, `#DB2777` icon, `#500724` text); `warning` (`#FFFBEB` bg, `#FDE68A` border, `#B45309` icon, `#78350F` text).
- **Quiz Options & Inputs:** MC selected `border-2 #DB2777` + `#FDF2F8`; graded correct emerald + `check_circle` + `"Benar"`; graded wrong red + `cancel` + `"Salah"`; essay input `#FFFFFF`, `h-12`, `text-base` (`16px`), `border #FBCFE8`, focus `#DB2777`.

---

# 7. Do's and Don'ts

- **Do:** Ikuti layout dan proporsi visual dari 10 screen resmi di Stitch Project `10679428808495692988`.
- **Do:** Gunakan `#500724` / `#831843` untuk teks (bukan hitam `#000000` / `#111114`) agar harmonis dengan tema All-Pink & White.
- **Do:** Selalu pasangkan warna merah error (`#B91C1C`) dengan ikon `cancel`/`error` dan label teks agar jelas berbeda dari pink brand (`#DB2777`).
- **Don't:** Jangan gunakan latar belakang hitam/gelap di halaman mana pun.
- **Don't:** Jangan implementasikan 2 screen `Katalog Produk` yang ada di canvas Stitch (di luar scope DasarEnglish V1).

---

# 8. Tailwind CSS v4 Token Mapping (`src/index.css`)

Salin persis blok ini ke `src/index.css` pada `Step 02`:

```css
@import "tailwindcss";

@theme {
  /* Brand Colors: All-Pink Pastel & Rose (Synced with Stitch node_7532509022675231269) */
  --color-rose-950: #500724;
  --color-rose-900: #831843;
  --color-pink-800: #9D174D;
  --color-pink-700: #BE185D;
  --color-pink-600: #DB2777;
  --color-pink-400: #F472B6;
  --color-pink-200: #FBCFE8;
  --color-pink-100: #FCE7F3;
  --color-pink-50: #FDF2F8;

  /* Light Surfaces & Deep Rose Ink */
  --color-canvas: #FFF5F8;
  --color-surface: #FFFFFF;
  --color-surface-subtle: #FCE7F3;
  --color-border: #FBCFE8;
  --color-ink-900: #500724;
  --color-ink-600: #831843;
  --color-ink-500: #9D174D;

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
