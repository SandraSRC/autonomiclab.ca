# Implementation Plan: autonomiclab.ca Website

## Context

Sandra (autonomic neurologist) needs a professional bilingual website for her autonomic testing clinic at Jewish General Hospital. The site will serve as a business card website with patient information and a downloadable physician referral form. We'll scaffold from the existing popgen.ca codebase (Astro + React + Tailwind) to leverage proven patterns for bilingual support, responsive design, and GitHub Pages deployment.

**Why this change:** Create a new professional website to provide information about autonomic testing services and streamline the physician referral process with a downloadable PDF form.

**Intended outcome:** A clean, mobile-responsive, bilingual (EN/FR) website deployed to autonomiclab.ca with placeholder content that Sandra can replace later.

---

## Project Overview

**Tech Stack:**
- **Astro 5.7.14** - Static site generator
- **React 19.1.0** - Interactive components
- **Tailwind CSS 3.3.3** - Styling
- **TypeScript 5.8.3** - Type safety
- **GitHub Pages** - Hosting & deployment

**Site Structure:**
- **Pages:** Home (splash), About (What is Autonomic Testing), Patient Instructions, Referral Form Download, FAQ
- **Languages:** English + French with URL structure `/` (EN) and `/fr/` (FR)
- **Content:** All placeholder text, replaceable via JSON files

**Color Palette:**
- Primary: `#02AFEF` (bright blue)
- Secondary: `#86C2D3` (light blue)
- Accent: `#F1BE07` (yellow)
- Success: `#71A72B` (green)
- Neutrals: `#1F2933`, `#6B7280`, `#F5F7F9`, `#FFFFFF`
- Dark mode support included

---

## Implementation Steps

### 1. Repository Setup & Dependencies

**Location:** `/Users/luke/Documents/GitHub/autonomiclab.ca`

1. Initialize empty repo with git
2. Copy `package.json` from popgen.ca and update:
   - Name: "autonomiclab.ca"
   - Update site URL references
3. Install all dependencies: `npm install`
4. Copy configuration files from popgen.ca:
   - `tsconfig.json`
   - `postcss.config.cjs`
   - `.gitignore`
   - `biome.json`

### 2. Astro Configuration

**File:** `astro.config.mjs`

**Source:** `/Users/luke/Documents/GitHub/popgen.ca/astro.config.mjs`

**Changes:**
- Update `site` URL to `https://autonomiclab.ca`
- Keep same integrations: Tailwind, React, Sitemap
- Keep i18n configuration with `en` (default) and `fr`
- Keep static output mode

### 3. Tailwind Color Palette Integration

**File:** `tailwind.config.cjs`

**Source:** `/Users/luke/Documents/GitHub/popgen.ca/tailwind.config.cjs`

**Changes:**
Replace the `colors` section in `theme.extend`:

```javascript
colors: {
  primary: '#02AFEF',
  secondary: '#86C2D3',
  accent: '#F1BE07',
  'accent-soft': '#F7D882',
  success: '#71A72B',
  'neutral-dark': '#1F2933',
  'neutral-gray': '#6B7280',
  'neutral-light': '#F5F7F9',
  'dark-bg': '#0F1720',
  'dark-surface': '#1A2430',
}
```

Keep the rest of the config (dark mode, font family, etc.)

### 4. Core Components - Copy & Adapt

**Components to copy directly (no changes):**

1. **ModeToggle.jsx** - Dark mode toggle
   - Source: `/Users/luke/Documents/GitHub/popgen.ca/src/components/ModeToggle.jsx`
   - Destination: `src/components/ModeToggle.jsx`

2. **ui/sheet.jsx** - Mobile menu drawer
   - Source: `/Users/luke/Documents/GitHub/popgen.ca/src/components/ui/sheet.jsx`
   - Destination: `src/components/ui/sheet.jsx`

3. **Page.astro** - Base layout
   - Source: `/Users/luke/Documents/GitHub/popgen.ca/src/layouts/Page.astro`
   - Destination: `src/layouts/Page.astro`
   - Update default title/description to autonomiclab context

**Components to adapt:**

4. **Navbar.jsx** - Navigation with bilingual support
   - Source: `/Users/luke/Documents/GitHub/popgen.ca/src/components/Navbar.jsx`
   - Destination: `src/components/Navbar.jsx`
   - Update `routes` object for autonomiclab pages:
     ```javascript
     const routes = {
       en: {
         home: "/",
         about: "/about",
         instructions: "/instructions",
         referral: "/referral",
         faq: "/faq",
         switch: "/fr",
         switchLabel: "Français",
       },
       fr: {
         home: "/fr/",
         about: "/fr/a-propos",
         instructions: "/fr/instructions",
         referral: "/fr/formulaire",
         faq: "/fr/faq",
         switch: "/",
         switchLabel: "English",
       },
     };
     ```
   - Update `pathMapping` for language switching
   - Update site title to "Autonomic Testing Lab"

5. **Footer.astro** - Site footer
   - Source: `/Users/luke/Documents/GitHub/popgen.ca/src/components/Footer.astro`
   - Destination: `src/components/Footer.astro`
   - Replace PopGen Lab info with:
     ```
     Autonomic Testing Lab
     Jewish General Hospital
     3755 Chemin de la Côte-Sainte-Catherine
     Montreal, QC H3T 1E2
     Fax: 514-340-7567
     ```
   - Update links to autonomiclab pages
   - Keep bilingual structure

### 5. New Components to Create

**FAQItem.jsx** - Accordion component for FAQ
- Location: `src/components/FAQItem.jsx`
- Use Radix UI Accordion or simple React state
- Props: `question` (string), `answer` (string)
- Pattern: Collapsible with chevron icon

**Section Components:**
Create in `src/components/sections/`:

1. **HeroSection.astro** - Simple centered splash
   - Blue gradient background
   - Title + subtitle
   - Clean, professional medical aesthetic

2. **AboutSection.astro** - Info cards about autonomic testing

3. **InstructionsSection.astro** - Patient prep checklist

4. **ReferralSection.astro** - Download button for PDF

5. **FAQSection.astro** - FAQ list with FAQItem components

### 6. Content Structure - JSON Files

**Directory:** `src/content/{en,fr}/`

Create placeholder content JSON files:

**src/content/en/index.json:**
```json
{
  "hero": {
    "title": "Autonomic Testing Services",
    "subtitle": "Jewish General Hospital",
    "description": "Comprehensive autonomic nervous system evaluation"
  },
  "overview": {
    "intro": "We provide specialized testing to evaluate autonomic nervous system function.",
    "services": [
      "Tilt table testing for orthostatic intolerance",
      "Heart rate variability analysis",
      "Blood pressure monitoring",
      "Comprehensive diagnostic reporting"
    ]
  }
}
```

**Additional content files:**
- `src/content/en/about.json` - What is autonomic testing
- `src/content/en/instructions.json` - Patient prep instructions
- `src/content/en/referral.json` - Referral form description
- `src/content/en/faq.json` - FAQ items

**French versions:**
- Mirror all files in `src/content/fr/` with French translations

### 7. Page Implementations

**English pages in `src/pages/`:**

1. **index.astro** - Home page
   - Import Page layout
   - Import HeroSection, AboutSection
   - Load content from JSON
   - Pass `locale="en"`

2. **about.astro** - What is autonomic testing

3. **instructions.astro** - Patient preparation

4. **referral.astro** - Referral form download
   - Include download button: `<a href="/pdfs/referral-form-bilingual.pdf" download>`

5. **faq.astro** - FAQ page with accordion

6. **404.astro** - Copy from `/Users/luke/Documents/GitHub/popgen.ca/src/pages/404.astro`

**French pages in `src/pages/fr/`:**

Mirror all English pages with French locale:
- `index.astro`
- `a-propos.astro` (about)
- `instructions.astro`
- `formulaire.astro` (referral)
- `faq.astro`

### 8. Static Assets

**Copy from popgen.ca:**
- `public/styles/fonts.css` - Font declarations
- `public/fonts/` - Montserrat Variable font files

**Create/add:**
- `public/CNAME` - Contains "autonomiclab.ca"
- `public/robots.txt`
- `public/pdfs/` directory
- `public/assets/` - Images (hero, logo, favicon)

### 9. LaTeX PDF Form Conversion

**Directory:** `latex/`

**Create:** `latex/referral-form.tex`

Convert the existing 2-page bilingual PDF from `/Users/luke/Downloads/Cover letter consult form.pdf` to LaTeX:

**Structure:**
- Page 1: Cover letter (bilingual) from Dr. Reiter-Campeau & Dr. Schondorf
- Page 2: Referral form with fields:
  - Patient name, RAMQ, DOB
  - Referring physician info
  - Reason for referral (checkboxes)
  - History/symptoms field
  - Current medications field
  - Investigation results field

**LaTeX approach:**
- Use `article` document class
- `babel` package for bilingual support
- `tabularx` for form fields
- `xcolor` for autonomiclab colors (#02AFEF primary blue)
- Professional medical formatting

**Compilation:**
```bash
pdflatex referral-form.tex
pdflatex referral-form.tex  # Run twice
mv referral-form.pdf ../public/pdfs/referral-form-bilingual.pdf
```

**Create:** `latex/compile.sh` with above commands
**Create:** `latex/README.md` with compilation instructions

### 10. GitHub Actions Deployment

**File:** `.github/workflows/deploy.yml`

**Source:** `/Users/luke/Documents/GitHub/popgen.ca/.github/workflows/deploy.yml`

**Changes:**
- Update CNAME to `autonomiclab.ca`
- Update HTTPS redirect check to `autonomiclab.ca`
- Keep same Node.js version (20.x)
- Keep same build steps

**Additional GitHub setup:**
1. Configure GitHub Pages in repository settings:
   - Source: Deploy from `gh-pages` branch
   - Custom domain: `autonomiclab.ca`
   - Enforce HTTPS

2. DNS configuration (user will need to do):
   - A records pointing to GitHub Pages IPs
   - CNAME verification

### 11. Mobile-First Responsive Design

**Pattern (following popgen.ca):**

All components use Tailwind responsive classes:
- Default: Mobile styles (< 768px)
- `md:` prefix: Tablet (768px+)
- `lg:` prefix: Desktop (1024px+)

**Key patterns:**
```astro
<!-- Mobile hamburger → Desktop navbar -->
<div class="md:hidden">...</div>  <!-- Mobile only -->
<div class="hidden md:flex">...</div>  <!-- Desktop only -->

<!-- Responsive grid -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">

<!-- Responsive text sizing -->
<h1 class="text-3xl lg:text-5xl">

<!-- Responsive spacing -->
<section class="py-12 lg:py-20">
```

**Navigation:**
- Mobile: Sheet component (slide-out drawer) with hamburger icon
- Desktop: Horizontal links in navbar
- Sticky navbar on scroll

### 12. Dark Mode Support

**Pattern (class-based from popgen.ca):**

All color classes include dark mode variants:
```astro
<section class="bg-white dark:bg-dark-bg">
  <h2 class="text-neutral-dark dark:text-white">
  <p class="text-neutral-gray dark:text-slate-300">
</section>
```

ModeToggle.jsx manages state and localStorage persistence.

---

## Critical Files Reference

Files to copy/reference from popgen.ca:

1. `/Users/luke/Documents/GitHub/popgen.ca/tailwind.config.cjs` - Color system pattern
2. `/Users/luke/Documents/GitHub/popgen.ca/src/components/Navbar.jsx` - Bilingual navigation
3. `/Users/luke/Documents/GitHub/popgen.ca/src/layouts/Page.astro` - Base layout
4. `/Users/luke/Documents/GitHub/popgen.ca/src/content/en/index.json` - Content structure
5. `/Users/luke/Documents/GitHub/popgen.ca/astro.config.mjs` - Astro configuration
6. `/Users/luke/Documents/GitHub/popgen.ca/.github/workflows/deploy.yml` - Deployment pipeline
7. `/Users/luke/Documents/GitHub/popgen.ca/src/components/Footer.astro` - Footer pattern
8. `/Users/luke/Documents/GitHub/popgen.ca/src/pages/index.astro` - Homepage pattern

---

## Verification & Testing

**After implementation:**

1. **Build test:** `npm run build` succeeds without errors
2. **Dev server:** `npm run dev` - all pages render correctly
3. **Language switching:** Navigate between EN/FR versions of each page
4. **Dark mode:** Toggle works and persists across page loads
5. **Mobile responsive:** Test on mobile viewport (375px, 414px)
6. **PDF download:** Referral form downloads correctly
7. **Deployment:** GitHub Actions workflow runs successfully
8. **Live site:** autonomiclab.ca loads with HTTPS

**Browser testing:**
- Chrome, Firefox, Safari, Edge
- Mobile Safari (iOS) and Mobile Chrome (Android)

**Accessibility check:**
- Keyboard navigation works
- Color contrast meets WCAG AA
- Screen reader friendly

---

## Next Steps After Launch

1. Replace placeholder content with real text from Sandra
2. Add actual hospital contact information
3. Create/add professional photos or hero images
4. Set up analytics (Google Analytics or similar) if needed
5. Review and refine FAQ based on common questions
6. Consider adding appointment booking integration in future

---

## Notes

- All content is placeholder text for now - easy to replace via JSON files
- PDF form is recreated in LaTeX for professional formatting
- Site follows medical professional aesthetic with clean, trustworthy design
- Fully bilingual with easy language switching
- Mobile-first responsive design ensures great UX on all devices
- GitHub Pages deployment is free and automated via GitHub Actions
