# PORTFOLIO_SPEC.md: Build Instructions for Claude Code

> **For Claude Code (VS Code):** This file is the single source of truth for building Rohit's personal portfolio website. Read the whole file before writing any code. Work through the **Build Phases (§14)** in order, and commit after each phase. Wherever you see `TODO(ROHIT)`, leave a visible placeholder and list it in the final summary. **Do not invent facts, numbers, links or affiliations.** Every claim on the site must come from §5 to §9 of this file.

---

## 0. TL;DR

| Item | Decision |
|---|---|
| Owner | **Rohit Nagendra Reddy Chinta**, B.Tech CSE, SRM University-AP (graduating June 2027) |
| Purpose | Get admitted to an **English-taught M.Sc. in Germany (Winter 2027)** and impress **future recruiters**. Both audiences are weighted equally. |
| Concept | **"RNRC//OS"**: a retro **terminal + arcade** personal OS, set on **German engineering design** (DIN signage, Bauhaus grid, U-Bahn line maps) |
| Theme | Dark by default: **black + signal yellow + pure orange**. A light "paper" mode is also available. |
| Languages | **English / Deutsch** toggle (URL-based: `/en`, `/de`) |
| Motion | Moderate. Purposeful micro-interactions only. Must respect `prefers-reduced-motion`. |
| Stack | Next.js (App Router) + TypeScript + Tailwind CSS v4 + next-intl + Drizzle ORM + Neon Postgres + Resend. Deployed on **Vercel (free tier, `*.vercel.app`)**. |
| Full-stack features | Contact form with DB storage and email delivery · owner-only analytics dashboard · interactive terminal · downloadable CV and printable CV page · bilingual content |
| Must NOT look like | A generic AI or template portfolio (see §3.6 "Anti-AI-look rules") |

---

## 1. Goals and success criteria

1. **Admissions reviewers** (German professors and admission committees) should, within 60 seconds, see: academic standing (85.1% / CGPA 8.51), research output (1 submitted paper, 1 co-authored manuscript, 1 seed-grant project), relevant coursework, language scores (IELTS 7.5, German A2), and the dMAT result.
2. **Recruiters** should, within 60 seconds, see: real engineering projects with repos, the stack, internship experience, certifications, and a one-click CV download.
3. The site must feel **handcrafted**, with a coherent personal concept and a memorable detail (the terminal, the U-Bahn timeline, a boot screen). It must not look like a template.
4. Technical quality bar:
   - Lighthouse ≥ 95 in Performance, Accessibility, Best Practices and SEO, on mobile.
   - WCAG 2.2 AA contrast in both themes.
   - Fully usable without JavaScript for core content (SSR/SSG).
   - Zero console errors.
   - `npm run build` passes with no TypeScript or ESLint errors.
5. **Free to run:** only Vercel Hobby + Neon free + Resend free + Vercel Web Analytics free.

---

## 2. Audience-driven content priorities

Order of the homepage sections (each is a "stage", see §3):

1. **Boot / Hero**: name, one-line identity, availability banner, CTA buttons (Download CV · View Research · Contact).
2. **About / "Why Germany"**: short story + photo.
3. **Research**: three entries, the most important block for admissions.
4. **Projects**: four entries, the most important block for recruiters.
5. **Experience**: internship and leadership, shown as a U-Bahn line map.
6. **Skills / Inventory**.
7. **Academics**: degrees, grades, coursework, test scores.
8. **Certifications**.
9. **Contact**.

Additional routes: `/[locale]/cv` (printable CV), `/[locale]/research/[slug]` (optional detail pages), `/admin` (owner-only), `/api/*`.

---

## 3. Design direction

### 3.1 Concept: "RNRC//OS"
The site presents itself as Rohit's personal operating system, booting up:
- **Terminal layer** (inspired by the reference `demo-terminal.sitesplaced.com`): shell prompts (`rohit@srm-ap:~$`), `whoami`, `ls projects/`, `git log --career`, a blinking block cursor `▍`, and a footer reading `connection closed · 0 packets lost`.
- **Arcade layer** (inspired by the reference `demo-arcade.sitesplaced.com`): sections are labelled **STAGE 01 to STAGE 08**, with a HUD strip (`LV.04 · CGPA 8.51 · IELTS 7.5 · DE A2`), skills shown as an **inventory** grouped into **WEAPON / TOOL / ARMOR / POTION / RUNE**, an experience heading "BOSSES DEFEATED", a hero button reading "PRESS START", and a contact section titled "CONTINUE? ▸ INSERT COIN".
- **German engineering layer** (the twist that makes it personal and fits the target country):
  - Colours borrowed from **RAL** standard signage: RAL 1003 *Signalgelb* and RAL 2004 *Reinorange*.
  - Section numbers styled like **DIN 1451** road-sign numerals.
  - A strict **Bauhaus 12-column grid** with visible hairline grid marks at the section edges.
  - **Experience timeline drawn as a U-Bahn / S-Bahn line map**: stations = milestones, line colours = categories (Research = yellow, Industry = orange, Leadership = white).
  - Small "Prüfstempel" (inspection-stamp) style badges for certifications, for example a rotated rectangular stamp reading "GEPRÜFT · 2026".
  - Do NOT use flags, beer, Brandenburg Gate clip-art or any other clichés. Keep the German influence typographic and systemic.

Blend the three layers. The base layout is clean and grid-based (German), the voice and micro-copy come from the terminal, and the labels and HUD come from the arcade. The arcade layer is seasoning, not the main dish: content must stay readable for a professor.

### 3.2 Colour tokens (CSS variables, Tailwind v4 `@theme`)

**Dark (default)**

| Token | Hex | Use |
|---|---|---|
| `--bg` | `#0B0B0A` | page background (warm black) |
| `--bg-raised` | `#151513` | cards / terminal windows |
| `--line` | `#2A2A26` | hairlines, grid marks |
| `--fg` | `#F2EFE6` | body text (warm off-white) |
| `--fg-muted` | `#A8A496` | secondary text |
| `--yellow` | `#F7B500` | primary accent, close to RAL 1003 Signalgelb |
| `--orange` | `#FF5F1F` | secondary accent, close to RAL 2004 Reinorange |
| `--ok` | `#9BE564` | terminal "success" only, used sparingly |

**Light ("Papier")**

| Token | Hex |
|---|---|
| `--bg` | `#F3EFE4` (paper) |
| `--bg-raised` | `#FFFFFF` |
| `--line` | `#D9D3C3` |
| `--fg` | `#141412` |
| `--fg-muted` | `#5B574C` |
| `--yellow` | `#B07F00` (darkened for AA contrast on paper) |
| `--orange` | `#C43E0C` |

Rules:
- Check every text/background pair against WCAG AA.
- Yellow on black is for large or display text and accents. Body text is always `--fg`.
- Theme toggle: `[data-theme]` on `<html>`. Persist it in `localStorage`. Default to dark. Use an inline no-flash script in `<head>`.

### 3.3 Typography (all free, self-hosted via `next/font`)

| Role | Font | Notes |
|---|---|---|
| Display / HUD labels | **Silkscreen** (Google Fonts) | Only for small uppercase HUD labels, stage numbers and buttons. Never for paragraphs. |
| Headings | **Barlow Condensed** 600/700 | DIN-like, German signage feel |
| Body | **IBM Plex Sans** 400/500 | Readable for long text and has full German glyph coverage (ä ö ü ß) |
| Code / terminal | **JetBrains Mono** 400/700 | Terminal blocks, prompts, tags |

Do NOT use Inter, Poppins, Montserrat, or Space Grotesk.

Type scale: fluid `clamp()`. Base size 17px. Line-height 1.6 for body, 1.05 for display.

### 3.4 Layout and components
- Max content width 1200px. 12-column grid, 24px gutter. Show visible grid tick marks (`+` crosshairs) at section corners.
- **Sticky top bar** (thin, 44px):
  - Left: `RNRC//OS` logo-mark, a monogram in a square with a pixel notch. Build it as an SVG.
  - Centre: section nav as numbered links `01 About · 02 Research · 03 Projects…`, which collapses on mobile.
  - Right: `EN | DE` toggle, theme toggle (☀/☾ as pixel icons), and a `⌘K` / `/` button that opens the terminal.
- **HUD strip** under the hero: `LV.04 (4th year) · CGPA 8.51 · IELTS 7.5 · dMAT 281/400 · DEUTSCH A2 · STATUS: SEEKING M.SC. WS 2027`.
- **Cards**:
  - Square corners, 1px `--line` border.
  - Hover: border turns `--yellow`, plus a 4px offset hard shadow in `--orange`. No blur and no glassmorphism.
  - Corner label in Silkscreen (for example `PRJ-01`).
- **Terminal window component**: a title bar with three square buttons (not macOS circles), the title `rohit@srm-ap: ~/research`, and a JetBrains Mono body.
- **Buttons**:
  - Primary: yellow fill, black text, Silkscreen uppercase. On hover the button shifts 2px down and right and its shadow collapses, like an arcade button press.
  - Secondary: outline only.
- **Section header pattern**: `STAGE 03` in a Silkscreen chip, then a big Barlow Condensed heading, then a one-line terminal comment such as `// things I built that actually run`.

### 3.5 Motion (moderate)
- **Boot sequence** on the first visit only (stored in `sessionStorage`):
  - About 1.2s of terminal lines typing (`[ OK ] mounting research…`, `[ OK ] loading projects…`), then the hero.
  - Must be skippable on any key or click.
  - Never shown when `prefers-reduced-motion` is set.
  - Never blocks LCP: the hero is rendered underneath.
- Section reveal: 8px translate + fade, staggered by 40ms. Use CSS + IntersectionObserver, or Motion (`motion/react`) only if needed.
- Hero name: a one-time "scramble/decode" text effect, about 600ms.
- Cursor blink on prompts.
- Optional subtle CRT scanline overlay on the hero only (opacity ≤ 0.04). Turned off in light mode and in reduced-motion mode.
- U-Bahn map: the line draws itself (SVG `stroke-dashoffset`) when scrolled into view.
- No parallax, no 3D/WebGL, no particle backgrounds, no cursor trails.

### 3.6 Anti-AI-look rules (strict)
- No purple/blue gradients, no gradient text, no glassmorphism, no blurred blobs, no glowing orbs.
- No emoji icons in headings. Use pixel or line SVG icons (for example Pixelarticons, MIT licence) or custom ones.
- No generic phrases such as "passionate developer", "crafting digital experiences", "I love turning ideas into reality", or "innovative solutions". Write in specific, concrete, first-person sentences with numbers.
- No three-column "feature cards with icons" hero.
- No stock illustrations. The only image of a person is Rohit's real photo.
- Avoid perfectly centred, symmetrical everything. Use asymmetric grid placements, for example the photo offset to columns 9 to 12 with a hairline frame and a caption like a museum label.
- The photo is treated as a **dithered / duotone image** (black + yellow) by default and switches to the original colours on hover or focus. Implement with CSS filter + SVG `feColorMatrix`, or pre-generate both versions with `sharp` at build time.

---

## 4. Internationalisation (EN/DE)
- Library: **next-intl**, with locale-prefixed routes `/en/...` and `/de/...`. `/` redirects based on the `Accept-Language` header, defaulting to `en`.
- All UI strings go in `messages/en.json` and `messages/de.json`. Long-form content (project and research descriptions) lives in typed content files with `{ en: string; de: string }` fields (see §10).
- The German translation is written by Claude Code in **formal register ("Sie")**, natural rather than literal, using correct technical vocabulary (for example *Masterstudium*, *Abschlussnote*, *Lehrveranstaltungen*, *Forschungsprojekt*, *eingereicht*, *Praktikum*).
  - Add a small footer note on the DE locale only: "Deutschsprachige Fassung – Deutschkenntnisse: A2 (in Vorbereitung auf B1)". This stays honest that a native speaker did not write it.
  - Mark `TODO(ROHIT): Review DE text with a German speaker` in the final summary.
- Keep technical terms in English where German CS practice does (Machine Learning, Edge AI, Thompson Sampling, CI/CD).
- Terminal commands stay in English in both locales. Their output text is localised.
- `<html lang>` and `hreflang` alternates must be correct for SEO.
- The language toggle preserves the current path and scroll section.

---

## 5. Identity and contact (exact values)

```ts
name:        "Rohit Nagendra Reddy Chinta"
shortName:   "Rohit"
monogram:    "RNRC"
tagline_en:  "CS undergrad · Edge AI · Risk-aware ML · Full-stack"
tagline_de:  "Informatikstudent · Edge AI · Risikobewusstes ML · Full-Stack"
status_en:   "Seeking an English-taught M.Sc. in Computer Science in Germany — Winter Semester 2027"
status_de:   "Auf der Suche nach einem englischsprachigen M.Sc. Informatik in Deutschland — Wintersemester 2027"
location:    "Vijayawada, Andhra Pradesh, India"
email:       process.env.NEXT_PUBLIC_CONTACT_EMAIL   // Rohit's personal Gmail, the one printed on the CV PDF in assets/cv. Set it in .env.local / Vercel env.
phone:       "+91 9063581122"
linkedin:    "https://www.linkedin.com/in/rohit-reddy-27626b392/"
github:      "https://github.com/rohitreddy-github"
university:  "SRM University-AP, Amaravati"
graduation:  "June 2027 (expected)"
```

- Rohit explicitly approved showing the phone number and email publicly.
- Read the email address from the env var. Do not hard-code it in the repo.
- Render the email and phone with light obfuscation: assemble them client-side from parts, plus a `mailto:` / `tel:` link. This reduces scraping while keeping them visible and clickable for humans.
- Do **not** name specific target universities anywhere on the site (owner's decision).

---

## 6. About / "Why Germany" copy

Use this text, or polish it while keeping the facts and the voice. It is first person, concrete, and has no buzzwords. Translate it to DE as well.

**Hero sub-line (EN):**
> I build systems that make decisions under uncertainty — on tiny edge devices, in drone networks, and in production ML pipelines.

**About (EN), about 130 words:**
> I have been curious about what computers can actually *do* for as long as I can remember — not the screen, but the machinery underneath that lets a few kilobytes of code steer a drone or read a tremor from a wrist. That curiosity is why I chose Computer Science, and why most of my time at SRM University-AP has gone into research rather than only coursework.
>
> Today I work on two questions: how to make learning systems **risk-aware** instead of average-case, and how to make them small enough to run **on the device** instead of the cloud. I have co-authored work on a 33 KB on-device tremor classifier, led a risk-aware UAV positioning study, and I'm building a multimodal edge-AI system for vehicle cabin comfort under a university seed grant.

**Why Germany (EN), about 90 words:**
> Germany's universities combine rigorous theory with research that ends up in real hardware — exactly the bridge my work sits on. I want a master's where distributed systems, edge AI and machine learning are taught by people who publish in them, and where I can join a research group early. I'm preparing seriously: IELTS 7.5, dMAT 281/400, and German at A2 because I intend to live there, not just study there.

*(Claude Code: put "Why Germany" in a terminal window component titled `cat why_germany.md`.)*

Hobbies are not provided, so omit that block. Leave `TODO(ROHIT): optional hobbies line`.

---

## 7. Research (STAGE 02): three entries

Each research card contains: title, status chip, role, mentor/authors, 2 to 3 bullet points of contribution, a **key-numbers row** (big Barlow numerals), tags, and links.

### R1. Movement-Aware CVaR Thompson Sampling for Risk-Aware UAV Hover-Position Selection
- **Status chip:** `SUBMITTED · ICMOCE 2027`
- **Authors:** Chinta Rohit Nagendra Reddy (first author), Settipalli Rakesh, Bikki Akash. SRM University-AP. Mentor: Mr. Naresh Babu Kakarla.
- **Summary (EN):** A UAV acting as an aerial base station must choose where to hover before it knows how surrounding buildings will affect its link. We formulate hover-position selection as a **risk-sensitive multi-armed bandit**, optimising the Conditional Value-at-Risk (CVaR) of the rate, with movement energy as a second cost. **MA-CVaR-TS** extends CVaR Thompson Sampling with a sample-count stay rule and an amortised movement-energy penalty.
- **Key numbers (use the paper's values only):**
  - `18` candidate positions
  - `50` paired runs per configuration, compared against `6` baselines
  - `96%` less movement energy than CVaR-TS (81 kJ vs ~2,012 kJ per run)
  - `32×` fewer moves (71 moves)
  - Regret on par with CVaR-TS. A fixed-dwell variant with similar energy has `>2×` the regret.
  - Robust across risk levels α = 0.05, 0.1 and 0.2.
- **Tags:** Multi-armed bandits · CVaR · Thompson Sampling · UAV communications · Energy efficiency
- **Links:** Show the abstract on the site. **Do not publicly host the full PDF** while it is under review: button "Preprint on request" → contact form with the subject prefilled. The PDF is in `/assets/papers/` for Rohit's reference only. Do not copy it to `public/`.
- **Visual:** a small inline SVG illustration: an 18-dot grid of candidate positions, with one drone glyph hopping rarely. Animate once when it enters the viewport. Keep it simple and pixel-styled.

### R2. SailmCalm: An Edge-AI Wearable Prototype for Tremor-Related Classification and Multisensor Physiological Monitoring
- **Status chip:** `MANUSCRIPT` · `TODO(ROHIT): confirm status/venue (under review? where?)`
- **Authors:** Raushan Kumar Singh, Yashwanth Seeram, **Rohit Reddy Chinta**, K. Vinay Reddy, Y. Nikhil. SRM University-AP. Rohit is a co-author; never present him as the lead.
- **Summary (EN):** A glove-based prototype that runs a compact 1D-CNN with full-integer quantisation on a Seeed XIAO ESP32-C3 using TensorFlow Lite for Microcontrollers. It classifies tremor-related motion from 2.56 s accelerometer windows, and streams GSR, pulse and skin-temperature telemetry over Wi-Fi (HTTP/JSON) to a Flutter Android app. It is an engineering research prototype, **not a diagnostic device**. Show this disclaimer.
- **Key numbers:**
  - `33.6 KB` INT8 model, `9,088` parameters
  - `83.3%` accuracy, `65.9%` macro-F1 on held-out data
  - `24,060` windows in the dataset
  - `~73 ms` on-device inference
- **Hardware tags:** XIAO ESP32-C3 · MPU6050 · GSR · HRM2511E · DS18B20 · OLED
- **ML tags:** TFLite Micro · INT8 · 1D-CNN · Flutter
- **Links:** none public yet. `TODO(ROHIT): DOI/link once published`.

### R3. Context-Aware Multimodal Edge-AI Framework for Real-Time Vehicle Cabin Comfort Assessment (VCCI)
- **Status chip:** `ONGOING · UNIVERSITY SEED GRANT` · sub-label `Prototype built · Paper in preparation`
- **Mentor:** Dr. Raushan Kumar Singh
- **Summary (EN):** A low-cost system that estimates a **Vehicle Cabin Comfort Index (0–100)** by fusing thermal, acoustic, vibration, illumination and window-state signals. A context-aware acoustic module separates speech and music from vehicle, road and wind noise, so conversation isn't scored as discomfort. The system also ranks the dominant discomfort factor. Lightweight models are designed for real-time on-device inference.
- **Pipeline graphic:** draw it as a horizontal terminal-style flow: `sense → preprocess → features → context check → fuse → VCCI + top factor`.
- **Sensor tags:** BME680 · INMP441 · MPU6050 · BH1750 · reed/Hall window sensor · XIAO-class MCU
  - `TODO(ROHIT): confirm final MCU. The proposal says XIAO ESP32-C3, the CV says XIAO nRF52840 Sense.`
- **Planned outputs:** prototype ✔, research dataset, publication.
- **Links:** none yet.

---

## 8. Projects (STAGE 03): four entries

Card layout:
- Terminal-style header `$ cd sentinel/` + a "★ featured" chip
- Problem (1 line) → What I built (3 bullets) → Numbers → Stack tags
- Buttons: `[ repo ↗ ]`, plus `[ architecture ]`, which expands an ASCII/SVG architecture diagram in place.

Order: P1, P2, P3, P4.

### P1. Sentinel: Production ML for Systematic Trading and Model Compliance ★
- **Repo:** https://github.com/rohitreddy-github/Sentinel-Production-ML-for-Systematic-Trading-Model-Compliance
- **Problem:** daily directional signals for a 7-ETF universe (QQQ, SPY, GLD, TLT, IWM, XLE, XLF), with explainability and governance fit for a regulated desk.
- **Built:**
  - Found and fixed a target-leakage bug that inflated accuracy to 98%. The realistic result after the fix is **55–60% directional accuracy** under 5-fold walk-forward CV with per-fold scaling.
  - SHAP explanation attached to every prediction, JSON-lines audit log, and a champion/challenger model registry.
  - PSI drift detection, data-quality gates, and VaR/CVaR/drawdown risk metrics. FastAPI `/predict` with a <200 ms p99 target. Docker Compose services plus a 5-tab Streamlit monitoring dashboard.
- **Stack:** Python · XGBoost · SHAP · FastAPI · Streamlit · Docker · (C++ per CV)
- **Story hook to highlight:** "The most important commit was the one that made my accuracy *drop*." Leakage honesty resonates with both professors and engineers.

### P2. EstiMate: Production MLOps for Automated Property Appraisal ★
- **Repo:** https://github.com/rohitreddy-github/EstiMate---Production-MLOps-for-Automated-Property-Appraisal
- **Problem:** fast, consistent residential price estimates (INR) with confidence intervals, from 12 property attributes.
- **Built:**
  - Gradient-boosting regression pipeline with a 70/15/15 split and cross-validation. Reports MAE, RMSE and R², with a 90% confidence interval from residuals.
  - MLOps layer: PSI + Kolmogorov–Smirnov drift detection, a prediction monitor (p50/p95/p99 latency), a retraining evaluator (triggers when R² < 0.55), and a feature registry.
  - FastAPI service with `/predict`, `/health` and `/monitoring/*` endpoints. Docker Compose with resource limits and horizontal scaling (`--scale app=4`). Notes for a Kubernetes HPA.
- **Stack:** Python · scikit-learn · FastAPI · Pydantic · Docker · vanilla JS UI

### P3. Enterprise Event Orchestration and Approval System (team project)
- **Repo:** https://github.com/akashakee/event-approval-system (a teammate's repo; label the button "team repo ↗")
- **Problem:** student event proposals with budgets need a traceable faculty approval workflow.
- **Built:** a FastAPI + React 18 monorepo with JWT stateless auth and role-based access (Student / Faculty). PostgreSQL + SQLAlchemy + Alembic migrations. Server-side budget calculations. Tailwind UI. Docker + GitHub Actions CI with Pytest and security checks. Designed for 1,000+ concurrent users (a design target, not a measured load test; word it as "designed for").
- **Stack:** FastAPI · React 18 · PostgreSQL · SQLAlchemy · Alembic · Docker · GitHub Actions · Tailwind

### P4. InsightBoard: AI Executive Performance Narrator (in progress)
- **Repo:** https://github.com/rohitreddy-github/InsightBoard-AI-Executive-Performance-Narrator
- **Problem:** analysts spend hours turning KPI dashboards into leadership commentary.
- **Built so far (phases 1–5):** a canonical long-format CSV contract, Pandas ingestion and cleaning, deterministic rolling z-score anomaly detection with structured "anomaly proofs", Matplotlib chart generation (Base64 for multimodal LLMs), persona-specific prompt assembly with a trend-based fallback narrative, FastAPI endpoints, pytest coverage, and Docker packaging.
- **Status chip:** `IN PROGRESS · PHASE 5/…`
- **Stack:** Python · Pandas · FastAPI · Matplotlib · LLM prompt engineering · Docker · pytest

Below the cards, add a terminal line: `$ ls ~/archive` → a compact list linking to the GitHub profile ("more on GitHub ↗").

---

## 9. Experience, skills, academics, certifications

### 9.1 Experience: U-Bahn line map (STAGE 04, "BOSSES DEFEATED")
Stations in chronological order, each with a date, a title and a 1–2 line description. Tapping a station expands its details.

| Line | Date | Station |
|---|---|---|
| Leadership (white) | Jun 2024 – May 2025 | Member, Sports Council, SRM University-AP |
| Leadership (white) | Sep 2024 – Apr 2025 | Head of Events Wing & Board Member, Microsoft Student Community |
| Leadership (white) | 2025 | Head of Committee, UDGAM 2025 (national-level university sports event) |
| Industry (orange) | May – Jul 2025 | Salesforce Developer Intern, Smart Bridge (Remote, AICTE virtual internship). Apex triggers and classes automating workflows; the resume records a ~20% cut in manual data entry. Apex unit tests >85% coverage. Custom objects and Master-Detail data models. Agentblazer Champion programme. |
| Research (yellow) | 2025 – present | UAV MA-CVaR-TS study (first author, submitted) |
| Research (yellow) | 2025 – present | SailmCalm wearable (co-author) |
| Research (yellow) | 2026 – present | VCCI edge-AI project (seed grant, ongoing) |
| Terminus | Jun 2027 | "B.Tech CSE — graduation" → dotted line continuing to "M.Sc. · Germany · WS 2027 ▸" |

`TODO(ROHIT): exact start dates for research items.` Use year-only until then.

Mobile: render the map vertically.

### 9.2 Skills: Inventory (STAGE 05)
A pixel "inventory grid". Each slot is a skill with a level shown as pixel pips (■■■□). Group the slots like this:
- **WEAPON** (languages): Python ■■■■ · JavaScript ■■■■ · SQL ■■■■ · Java ■■■□ · C++ ■■■□ · C ■■□□
- **TOOL** (dev): React · Node.js · FastAPI · Flask · REST APIs · HTML/CSS · Tailwind
- **ARMOR** (infra / DevOps): Docker ■■■□ · Kubernetes ■■■□ · GitHub Actions · Git · AWS ■■□□ · Salesforce (Apex, LWC)
- **POTION** (data / ML): Pandas · scikit-learn · TensorFlow / TFLite Micro · XGBoost · SHAP · PostgreSQL · MongoDB · Streamlit
- **RUNE** (research): Multi-armed bandits · CVaR / risk-aware learning · Edge AI / TinyML · Sensor fusion · Embedded (ESP32 / XIAO)

Hovering or focusing a slot shows a tooltip: "Used in: Sentinel, EstiMate". Derive this from the project tags data.

Levels come only from the CV (Advanced = 4, Intermediate = 3, Basic = 2). Items without a stated level get no pips.

### 9.3 Academics (STAGE 06)
- **B.Tech, Computer Science and Engineering**, SRM University-AP. Aug 2023 – Jun 2027 (expected). **CGPA 8.51 / 10 (85.1%)**
- **Intermediate (MPC)**, Pragathi Junior College, Board of Intermediate Education AP. 2021–2023. **90.5%**
  - `TODO(ROHIT): confirm stream (MPC?)`. If unconfirmed, write just "Intermediate Education".
- **Secondary (SSC)**, Bhashyam E.M High School. 2021. **100%**
- **Relevant coursework** (compact tag cloud, grouped):
  - Core: Data Structures & Algorithms · OOP · Operating Systems · Computer Networks · Computer Organization & Architecture · Automata & Compiler Design · Software Engineering
  - Systems: Distributed Cloud Computing · Parallel & Distributed Computing · Distributed Operating Systems · Edge Computing
  - AI: Machine Learning · Generative AI
  - Dev: Full Stack Development
  - *(COA, ACD, SE and DOS come from Rohit's semester folders. Keep them; Rohit can remove any.)*
- **Test scores** (HUD-style score boxes):
  - IELTS Academic **7.5**
  - dMAT **281 / 400 (80%)**
  - German **A2**
  - English C1 · Telugu (native) · Hindi (fluent)

### 9.4 Certifications (STAGE 07): "Prüfstempel" cards
Each card has: issuer, title, date, credential ID (if any), and a "verify" or "view" link opening the PDF from `/certs/`.

| Title | Issuer | Date | ID / file |
|---|---|---|---|
| Oracle Certified Professional: Java SE 17 Developer | Oracle University | 18 Feb 2026 | ID `103347340OCPJSE17` · `oracle-ocp-java-se17-certificate.pdf` + badge image |
| Inspect Rich Documents with Gemini Multimodality and Multimodal RAG (Intermediate skill badge) | Google Cloud | Apr 2026 | `gcp-gemini-multimodal-rag-badge.pdf` |
| Prompt Design in Vertex AI (Introductory skill badge) | Google Cloud | Apr 2026 | `gcp-prompt-design-vertex-ai-badge.pdf` |
| Salesforce Developer with Agentblazer Champion (8-week virtual internship) | Salesforce · AICTE · SmartBridge | Issued 8 Aug 2025 | ID `VIP-SDWAC-2025-4285` · `salesforce-agentblazer-internship-certificate.pdf` |

- Convert the first page of each PDF to a WebP thumbnail at build time, or once with a script (`scripts/make-thumbs.ts` using `pdf-to-img` or `pdfjs` + `sharp`). Commit the outputs.
- `TODO(ROHIT): Google Cloud Skills Boost public profile / Credly links if available.`

---

## 10. Content architecture
All content is typed and lives in `/content`. No CMS: content changes go through git, which keeps the site free and fast.

```
content/
  profile.ts          // §5 identity + taglines (localised)
  about.ts            // §6 copy {en,de}
  research.ts         // ResearchItem[]
  projects.ts         // Project[]
  experience.ts       // Station[] for the U-Bahn map
  skills.ts           // InventoryItem[]
  academics.ts        // Degree[], coursework, scores
  certifications.ts   // Cert[]
messages/
  en.json  de.json    // UI strings, nav, buttons, terminal output
```

Types (sketch):

```ts
type L10n = { en: string; de: string };
type ResearchItem = { slug: string; title: L10n; status: 'submitted'|'manuscript'|'ongoing'|'published';
  statusLabel: L10n; role: L10n; people: string; summary: L10n; bullets: L10n[];
  numbers: { value: string; label: L10n }[]; tags: string[]; links: { label: L10n; href: string }[]; todo?: string };
type Project = { slug: string; title: string; featured: boolean; repo?: string; repoLabel?: L10n;
  problem: L10n; built: L10n[]; numbers?: { value: string; label: L10n }[]; stack: string[]; status?: L10n; diagram?: string };
```

Validate all content with **zod** at build time. The build fails on missing translations.

---

## 11. Full-stack features

### 11.1 Interactive terminal (`⌘K`, `/` or the button)
- A modal terminal overlay. It is keyboard-first, has a focus trap, and closes on `Esc`.
- Commands (output localised):
  - `help`
  - `whoami`
  - `about`
  - `research [n]`
  - `projects [n]`
  - `skills`
  - `academics`
  - `scores`
  - `certs`
  - `cv` (triggers the download)
  - `contact` (scrolls to the form)
  - `lang de|en`
  - `theme dark|light`
  - `github`
  - `linkedin`
  - `sudo hire rohit` (playful reply plus an email link)
  - `clear`
  - `history`
  - `exit`
- Supports tab-completion, ↑/↓ history, and "command not found — try `help`".
- Every command maps to a real section or data source in `/content`. No hard-coded duplicate facts.
- Accessible: `role="dialog"`, an `aria-live="polite"` output region, and a visible focus ring. Every command's information is also on the normal page.

### 11.2 Contact form (STAGE 08 "CONTINUE? ▸ INSERT COIN")
- Fields:
  - name
  - email
  - role select: Professor / Admissions · Recruiter · Student · Other
  - subject
  - message
  - a hidden honeypot field
- **Server Action** or `POST /api/contact`:
  1. Validate with zod.
  2. Check the honeypot and a minimum form-fill time (>3 s).
  3. Rate-limit to 3 per hour per hashed IP (SHA-256 of IP + secret salt; never store raw IPs), implemented with the DB.
  4. Insert into the `messages` table.
  5. Send an email to `CONTACT_TO_EMAIL` via **Resend** (free tier, sender `onboarding@resend.dev` until a custom domain exists), with `reply-to` set to the visitor's email.
  6. Return a localised success state, styled as `[ OK ] packet delivered`.
- Without JavaScript, the form still posts (progressive enhancement).
- Next to the form, show direct contact options: email, phone, LinkedIn, GitHub.

### 11.3 Owner-only analytics and admin
1. **Vercel Web Analytics** (`@vercel/analytics`) + **Speed Insights**. Free, cookieless, and visible only in Rohit's Vercel dashboard.
2. Custom **`/admin`** dashboard (not linked anywhere; `noindex`):
   - **Auth:** single-owner login. A password is checked against `ADMIN_PASSWORD_HASH` (bcrypt/argon2) from env. The session is a signed, HTTP-only, `SameSite=Strict` cookie (`jose` JWT, 7-day expiry). Rate-limit login attempts.
   - **Self-hosted, privacy-friendly page-view logging:**
     - A tiny `POST /api/track` beacon from the client, carrying path, locale, referrer host, coarse device type, and country from the Vercel `x-vercel-ip-country` header.
     - Respect `DNT` / `Sec-GPC`.
     - No cookies. Daily-salted hash for unique-visitor counting. No raw IP stored.
     - Skip bots by user-agent.
   - **Dashboard shows:**
     - visits per day (30 days, a simple SVG bar chart in the site's style)
     - top pages
     - top referrers
     - countries (highlight **DE**)
     - locale split EN/DE
     - CV downloads count
     - terminal commands used (count only)
     - the message inbox (mark read / archive)
   - All admin APIs verify the session server-side.
3. **Privacy page** `/[locale]/privacy`: a short GDPR-style note (no cookies, what is logged, retention 12 months, contact). This matters for a German audience.
   - Also add an **Impressum-style** contact block in the footer. It is not legally required for a private portfolio outside Germany, but it is a nice German touch.

### 11.4 CV
- `public/cv/Rohit_Nagendra_Reddy_Chinta_CV.pdf`, provided in `assets/cv/`. Download buttons in the hero, the nav and the terminal. Track downloads via `/api/track?event=cv_download`.
- `/[locale]/cv`: a **print-optimised HTML CV** generated from `/content`, in a Europass-like structure (Personal info → Education → Research → Projects → Experience → Skills → Languages → Certifications).
  - The `@media print` stylesheet produces a clean A4 page: black on white, no nav. A "Print / Save as PDF" button calls `window.print()`.
  - Because it is generated from the same content files, it is always in sync with the site.

### 11.5 SEO and sharing
- Metadata per locale: title "Rohit Nagendra Reddy Chinta — CS · Edge AI · Risk-aware ML".
- Dynamic **OG image** via `next/og`: black background, yellow name in Barlow Condensed, the HUD strip, and the RNRC monogram.
- JSON-LD `Person` schema (alumniOf, knowsAbout, sameAs LinkedIn/GitHub). Do not include the phone number in JSON-LD.
- `sitemap.ts` and `robots.ts` (disallow `/admin`, `/api`).
- Favicon set from the monogram SVG.

---

## 12. Tech stack and project structure

- **Next.js 15+ (App Router, latest stable)**, React Server Components by default, TypeScript `strict`.
- **Tailwind CSS v4** with CSS-variable tokens (§3.2). No component library. Build the small components yourself. (`lucide-react` or `pixelarticons` for icons is fine.)
- **next-intl**, **zod**, **Drizzle ORM + @neondatabase/serverless** (Neon Postgres, added through the Vercel Marketplace integration, free tier), **Resend**, **jose**, **bcryptjs**, **motion** (optional, only if CSS isn't enough), **sharp** (thumbnails and the duotone photo).
- Tooling: ESLint (next config) + Prettier, **Vitest** for unit tests (content schema, terminal command parser, rate limiter, i18n completeness), **Playwright** smoke test (home renders in EN/DE, terminal opens, contact form validation, admin redirect when logged out).
- GitHub Actions CI: install → lint → typecheck → test → build on every PR. Vercel handles deploys (preview per PR, production on `main`).

```
/
├─ app/
│  ├─ [locale]/
│  │  ├─ layout.tsx  page.tsx
│  │  ├─ cv/page.tsx
│  │  ├─ privacy/page.tsx
│  │  └─ research/[slug]/page.tsx      (optional)
│  ├─ admin/ (layout.tsx, page.tsx, login/page.tsx)
│  ├─ api/ (contact/route.ts, track/route.ts, admin/*)
│  ├─ opengraph-image.tsx  sitemap.ts  robots.ts
├─ components/ (terminal/, hud/, ubahn-map/, inventory/, cards/, boot/, ui/)
├─ content/   messages/   lib/ (db/, schema.ts, auth.ts, rate-limit.ts, i18n.ts)
├─ public/ (cv/, certs/, img/)
├─ scripts/ (make-thumbs.ts, make-duotone.ts, hash-password.ts)
├─ drizzle/ (migrations)
├─ tests/ (unit/, e2e/)
└─ middleware.ts   (next-intl locale routing + /admin guard)
```

**DB schema (Drizzle):**
- `messages(id, created_at, name, email, role, subject, body, locale, ip_hash, read_at, archived)`
- `page_views(id, ts, path, locale, referrer_host, country, device, visitor_hash, event)`
  - `event` is one of: `pageview`, `cv_download`, `terminal_cmd`, `contact_submit`.
- `rate_limits(key, window_start, count)`

**Env vars** (document them in `.env.example`; never commit real values):
```
DATABASE_URL=                 # Neon (auto-set by Vercel integration)
RESEND_API_KEY=
CONTACT_TO_EMAIL=             # Rohit's Gmail (same as on the CV)
NEXT_PUBLIC_CONTACT_EMAIL=    # same address, shown on the site
ADMIN_PASSWORD_HASH=          # generate with: npm run hash-password
SESSION_SECRET=               # 32+ random bytes
IP_HASH_SALT=                 # random
NEXT_PUBLIC_SITE_URL=https://<project>.vercel.app
```

---

## 13. Assets provided

All assets are in the project's `portfolio/assets/` folder (Rohit will copy them into the repo):

| File | Destination in repo | Notes |
|---|---|---|
| `photo/rohit.jpg` | `public/img/rohit.jpg` | Passport-style photo on a white background. Crop to 4:5. Generate the duotone version and the original WebP/AVIF with `sharp`. Remove the white background, or frame it with a hairline border on a paper-coloured panel. |
| `cv/Rohit_Nagendra_Reddy_Chinta_CV.pdf` | `public/cv/` | Downloadable CV |
| `certs/*.pdf` (5 files) | `public/certs/` | Plus generated thumbnails |
| `papers/*.pdf` (2 files) | **do NOT put in `public/`** | Reference only, for writing the research copy. Both are unpublished. |

---

## 14. Build phases (do them in order, and commit after each)

1. **Scaffold:**
   - `create-next-app` (TS, App Router, Tailwind, ESLint).
   - Prettier, Vitest, Playwright.
   - CI workflow.
   - `.env.example`.
2. **Design system:**
   - Tokens (both themes), fonts, the grid with crosshair marks.
   - Button, card, terminal window, HUD chip, section header, and the theme toggle with the no-flash script.
   - A `/styleguide` dev-only page showing every component in both themes.
3. **i18n and content layer:**
   - next-intl routing and middleware, message files.
   - All `/content` files with zod schemas.
   - Write the EN copy, then the DE translations.
   - A test that fails on missing keys.
4. **Homepage sections:** Hero (+ boot sequence, decode effect, HUD) → About / Why Germany (+ duotone photo) → Research → Projects → U-Bahn experience map → Inventory → Academics → Certifications → Contact (UI only) → Footer.
5. **Interactive terminal:** parser, commands, completion, history, accessibility, unit tests.
6. **Backend:**
   - Drizzle schema and migrations on Neon.
   - Contact action with Resend, rate limiting, honeypot.
   - Tracking beacon.
7. **Admin:** login, session, dashboard charts, inbox.
8. **CV page and print CSS**, privacy page, OG image, sitemap, robots, JSON-LD, favicons.
9. **Polish:**
   - Reduced motion and keyboard navigation audit.
   - Contrast check in both themes.
   - Lighthouse ≥ 95.
   - Mobile pass at 360px, tablet, and 1440px.
   - Fix all console warnings.
10. **Deploy:**
    - Push to GitHub.
    - Import into Vercel, add the Neon integration, set the env vars, run migrations.
    - Verify the production contact email, admin login and analytics.
    - Write a `README.md` with: setup, env vars, how to edit content, how to add a project, how to deploy, and how to change the admin password.

At the end, print a summary listing every `TODO(ROHIT)` with its file path.

---

## 15. Acceptance checklist
- [ ] Every fact on the site traces back to §5 to §9. Nothing is invented.
- [ ] EN and DE are complete. The toggle keeps the current path. `hreflang` is correct.
- [ ] Dark is the default and light works. No flash of the wrong theme. AA contrast in both.
- [ ] The boot sequence is skippable, shown on the first visit only, and off in reduced-motion mode.
- [ ] The terminal works by keyboard only. All commands return correct, localised output.
- [ ] Contact form: validation, honeypot, rate limit, DB row stored, email received, no-JS fallback.
- [ ] `/admin` is inaccessible without login. The dashboard shows real data. It is `noindex`.
- [ ] CV download works and is tracked. `/cv` prints cleanly on A4.
- [ ] Unpublished papers are not publicly downloadable.
- [ ] No target-university names anywhere.
- [ ] Lighthouse mobile ≥ 95 in all four categories. No console errors. `npm run build`, lint and tests pass.
- [ ] None of the §3.6 anti-AI patterns are present.
- [ ] Deployed at `https://<name>.vercel.app` (suggested project name: `rohit-chinta` or `rnrc`).

---

## 16. Open items for Rohit (`TODO(ROHIT)`)
1. SailmCalm: publication status and venue, and a DOI when available.
2. VCCI: final microcontroller (ESP32-C3 vs nRF52840 Sense).
3. Exact start months for the research projects.
4. Intermediate stream (MPC?).
5. Optional: hobbies line, a Google Cloud / Credly profile link, and a live demo URL for any project.
6. Have a German speaker review the DE text.
7. Update the CV PDF in `public/cv/` whenever the resume changes. The `/cv` HTML page updates automatically from `/content`.
8. Put your email in `.env.local` and in the Vercel env (`CONTACT_TO_EMAIL`, `NEXT_PUBLIC_CONTACT_EMAIL`).
