# Product Requirements Document (PRD): WFHUBBY.COM Modernization

**Project Title**: Next-Gen `wfhubby.com` Portfolio & Headless Content Platform  
**Target Release**: Q4 2026 / Q1 2027  
**Owner / Author**: Hudzaifah Bin Muhammad Taufiq (@WhiteHatHud / @wfhubby)  
**Status**: Approved Specification / In Progress  

---

## 1. Vision & Executive Summary

The goal of this overhaul is to transform `wfhubby.com` from a hardcoded single-page application into a **high-speed, dark-mode-first AI & Software Engineering Portfolio and Content Hub**. 

### Strategic Pillars:
1. **AI & Software Engineering First**: Elevate AI applications, autonomous agents, and GitHub work to the default landing view (`/`) as interactive square cards with direct links to live deployed web apps.
2. **True URL-Synced Multi-Domain Navigation**: Cleanly partition Hudzaifah's multifaceted life into distinct URL routes: `AI Projects`, `AI Agents`, `Cooking ("WFH Hubby")`, `Gymming`, and `Religious Education (Part-time Asatizah)`.
3. **Decoupled Architecture & Dependency Purge**: Completely eliminate legacy dependencies (`Tempo devtools`, `Supabase`, and unused runtime database calls).
4. **Static-First Speed with Build-Time Google Drive CMS**: Store local media in `/public/images/` and pull structured Markdown/frontmatter content from a private Google Drive folder at build time (`npm run sync:drive`), compiling everything into static JSON files for instantaneous global CDN delivery.
5. **100% Google Cloud / Firebase Ecosystem**: Deploy the static Vite build to **Firebase Hosting** with automated GitHub Actions CI/CD.

---

## 2. User Personas & Target Audiences

| Persona | Primary Goal | Desired Experience |
| :--- | :--- | :--- |
| **Tech Recruiters & Engineering Leads** | Evaluate AI development skills, code quality, and live projects | Land immediately on active AI builds, click live application links, view GitHub repositories, and inspect tech stack badges. |
| **Fellow AI Engineers & Collaborators** | Explore agentic workflows, architecture patterns, and tools | Review autonomous agent capabilities, input/output pipelines, and deep-dive technical Markdown write-ups. |
| **Community & Followers ("WFH Hubby")** | Browse recipes, fitness logs, and Islamic study reflections | View culinary recipes with prep times and ingredients, fitness milestones, and Tazkirah notes in a fast, readable format. |

---

## 3. Information Architecture & Route Map

Navigation is persisted in a sticky top header with true URL-backed routing via `react-router-dom`:

```mermaid
graph TD
    Root["wfhubby.com (App.tsx)"] --> Layout["Shell: Sticky Header, Cmd+K, Theme Toggle, Footer"]
    
    Layout --> R_Home["/ (AI & Engineering - Default Landing)"]
    Layout --> R_Agents["/ai-agents (Autonomous Agents & MCP)"]
    Layout --> R_Cooking["/cooking (WFH Hubby Recipes)"]
    Layout --> R_Gym["/gymming (Workout Splits & PRs)"]
    Layout --> R_Edu["/religious-education (Asatizah Notes)"]
    Layout --> R_About["/about (Bio, Skills Matrix, FAQ)"]
    Layout --> R_Detail["/:category/:slug (Markdown Case Study / Recipe)"]
```

### Detailed Route Specifications:

| Route | View Name | Key Components & Features |
| :--- | :--- | :--- |
| `/` | **AI & Engineering (Home)** | • Compact Hero (Avatar, `@wfhubby`, Bio, GitHub/LinkedIn/Email buttons).<br>• Pinned Build Spotlight.<br>• **Flagship Bento Grid**: Square (`aspect-square`) clickable tiles linking to live deployed apps (`liveUrl`), with secondary GitHub and Case Study actions.<br>• Live GitHub profile/repo stats. |
| `/ai-agents` | **AI Agents Showcase** | • Autonomous agents and MCP server cards.<br>• Agent capabilities bullet points, architecture diagrams, and input/output descriptions. |
| `/cooking` | **Cooking Archive** | • Recipe gallery (Sup Kambing, Korean Fried Chicken, Turkish Pide, etc.).<br>• Prep/cook times, servings, interactive ingredient checklist, step-by-step instructions. |
| `/gymming` | **Gym & Fitness** | • Weekly workout split trackers, strength PR logs, macros, and fitness philosophies. |
| `/religious-education` | **Religious Education** | • Part-time Asatizah reflections, Khutbah/Tazkirah lecture notes, and downloadable study handouts. |
| `/about` | **About & FAQ** | • Full personal profile, comprehensive technical skills matrix, and interactive FAQ accordion. |
| `/:category/:slug` | **Universal Detail Page** | • Renders full Markdown write-up with syntax-highlighted code blocks (`rehype-highlight`), reading time, date, and related tags. |

---

## 4. UI/UX Design System ("Techy Obsidian Dark")

- **Default Theme**: Dark mode first (`<html class="dark">`) with an accessible light-mode toggle in the header.
- **Color Tokens**:
  - Background: Deep obsidian `#09090B` with subtle radial grid glow (`bg-[radial-gradient(#1f2937_1px,transparent_1px)] [background-size:24px_24px]`).
  - Card Surfaces: Translucent dark slate (`bg-zinc-900/70 backdrop-blur-md border border-zinc-800/80 hover:border-emerald-500/50`).
  - Accents: Electric Emerald (`#10B981`) for live badges (`● LIVE`) and Cyan (`#06B6D4`) for interactive triggers and terminal labels.
- **Typography**:
  - Primary: Clean modern sans (`Inter` / `Geist`).
  - Code & Metadata: `JetBrains Mono` for tags, commit hashes, metrics, and section numbers (`01 // AI_PROJECTS`).
- **Global Command Palette (`Cmd + K` / `Ctrl + K`)**:
  - Powered by Shadcn `<CommandDialog>` in the sticky header.
  - Allows searching across all AI apps, agents, recipes, workout notes, and Islamic reflections in real time.

---

## 5. Build-Time Google Drive CMS & Data Model

### Workflow Architecture:
1. **Google Drive Storage**: Content authors manage Markdown files in a designated Google Drive folder (`WFHUBBY_CONTENT_ROOT_ID`) with 5 subdirectories (`ai-projects`, `ai-agents`, `cooking`, `gymming`, `religious-education`).
2. **Build-Time Synchronization (`npm run sync:drive`)**:
   - Executes `scripts/sync-drive.ts` using `googleapis` and `gray-matter`.
   - Reads files from Drive, parses frontmatter and markdown content, and outputs structured JSON to `src/data/generated/*.json`.
   - Local fallback seed files are committed to Git so the application can build and run offline without Drive API keys.
3. **Local Static Assets**:
   - All high-res images live under `/public/images/...` and are referenced via static paths (e.g. `/images/cooking/sup-kambing.webp`).

### Core Content Schema (`src/types/content.ts`):
```typescript
export type ContentCategory =
  | "ai-projects"
  | "ai-agents"
  | "cooking"
  | "gymming"
  | "religious-education";

export interface ContentItem {
  id: string;
  slug: string;
  category: ContentCategory;
  title: string;
  summary: string;
  contentMarkdown: string;
  coverImage: string;
  featured?: boolean;
  date: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  agentCapabilities?: string[];
  meta?: {
    prepTime?: string;
    cookTime?: string;
    servings?: number;
    ingredients?: string[];
    workoutSplit?: string;
    topic?: string;
    referenceUrl?: string;
  };
}
```

---

## 6. Deprecation & Cleanup Checklist

- [ ] **Purge Tempo Devtools**:
  - Remove `tempo-devtools` package.
  - Delete `tempo.config.json` and `tempo.local.json`.
  - Remove `src/tempobook/`.
  - Delete Tempo error handling script tag in [index.html](file:///Users/hud/NewBlogSite/index.html).
- [ ] **Purge Supabase Client**:
  - Remove `@supabase/supabase-js`.
  - Delete [src/types/supabase.ts](file:///Users/hud/NewBlogSite/src/types/supabase.ts).
- [ ] **Refactor Routing**:
  - Replace [src/components/home.tsx](file:///Users/hud/NewBlogSite/src/components/home.tsx) single-state tabs with true route components in `src/pages/`.

---

## 7. CI/CD & Hosting Specification

- **Target Host**: Firebase Hosting (Google Cloud Platform).
- **Custom Domain**: `wfhubby.com` (managed via Firebase custom domain SSL).
- **GitHub Actions Pipeline (`.github/workflows/deploy.yml`)**:
  1. Trigger on `push: branches: [main]` or `workflow_dispatch`.
  2. Setup Node.js 22 with npm cache.
  3. Run `npm ci`.
  4. Run `npm run sync:drive` with `GOOGLE_SERVICE_ACCOUNT_JSON` & `WFHUBBY_CONTENT_ROOT_ID`.
  5. Run `npm run build`.
  6. Deploy to Firebase live channel using `FirebaseExtended/action-hosting-deploy@v0`.

---

## 8. Phased Implementation Roadmap

- **Phase 1: Housekeeping & Dependency Cleanup**
  - Remove Tempo & Supabase, clean up `package.json`, set dark theme default in `index.html`.
- **Phase 2: Types, Seed Data & Build Sync Script**
  - Define `src/types/content.ts`.
  - Create `scripts/sync-drive.ts` and populate initial fallback JSON datasets in `src/data/generated/`.
- **Phase 3: Core Layout & Navigation**
  - Build obsidian dark shell, sticky navbar with 5 tab routes, theme toggle, and `Cmd+K` command search.
- **Phase 4: Landing Page & Bento Grid (`/`)**
  - Implement developer hero section and square clickable cards opening live deployed applications.
- **Phase 5: Category Pages & Universal Detail View**
  - Implement `/ai-agents`, `/cooking`, `/gymming`, `/religious-education`, `/about`, and `/:category/:slug` Markdown views.
- **Phase 6: CI/CD & Firebase Hosting**
  - Create `firebase.json` and finalize `.github/workflows/deploy.yml`.
