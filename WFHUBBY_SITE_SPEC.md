# Project Architecture, Specs & Upgrade Blueprint: WFHUBBY (NewBlogSite)

> **Document Purpose**: Comprehensive specification of the current portfolio/blog website (`wfhubby.com`), extracting all technologies, layout structures, components, data models, and content details. Provide this markdown to an AI agent (Gemini) to propose architecture modernizations, UI/UX overhauls, database schemas, and feature upgrades.

---

## 1. Executive Summary & Identity

- **Site Brand / Handle**: `@wfhubby` (Domain: `wfhubby.com`)
- **Owner / Profile**:
  - **Name**: Hudzaifah Bin Muhammad Taufiq
  - **Role**: Software Engineer & Part-time Asatizah
  - **Bio & Interests**: Passionate about AI, web dev, cooking for family, gym/fitness, Islamic studies.
  - **Contact Links**:
    - GitHub: `https://github.com/WhiteHatHud`
    - LinkedIn: `https://www.linkedin.com/in/hudzaifah-muhammad-taufiq-5184351b2`
    - Email: `thiswhitecap@gmail.com`
- **Current Theme / Tone**: Personal developer portfolio blending tech projects, culinary creations ("WFH Hubby" cooking), lifestyle/hobbies, and personal FAQs.

---

## 2. Technology Stack & Tooling

### Core Framework & Build
- **Runtime / Language**: TypeScript (`~5.2.2`), React 18 (`18.2.0`), HTML5, CSS3
- **Bundler & Tooling**: Vite (`^6.2.3`), `@vitejs/plugin-react-swc` (SWC fast-refresh)
- **UI & Styling Framework**:
  - **Tailwind CSS** (`^3.4.1`) + `tailwindcss-animate`
  - **Shadcn UI** component pattern (built on **Radix UI primitives**)
  - **Lucide Icons** (`lucide-react`)
  - **Animations**: `framer-motion` (`^11.18.0`)
- **Routing**:
  - `react-router-dom` (`^6.22.3`)
  - Tempo Devtools integration (`tempo-devtools`, `tempo-routes`)
- **State & Forms**:
  - `react-hook-form` (`^7.51.5`) + `@hookform/resolvers` (`^3.6.0`)
  - `date-fns` (`^3.6.0`)
  - `clsx` + `tailwind-merge` (`class-variance-authority`)
- **Backend / Database Client (Declared but not yet connected)**:
  - `@supabase/supabase-js` (`^2.45.6`)

---

## 3. Current Architecture & Site Layout

The site is currently structured primarily as a **Single Page Application (SPA)** with top-level tabs and an unlinked dynamic project detail route:

```mermaid
graph TD
    App[App.tsx / react-router] --> Home[Home.tsx]
    App -.-> ProjectDetail["Project Detail (/project/:id) - Currently hardcoded mock"]
    
    Home --> Header[Sticky Header & Branding: @wfhubby + Logo]
    Home --> TabsNav[Tabs Navigation]
    
    TabsNav --> TabProjects["Projects Tab (ProjectGallery.tsx)"]
    TabsNav --> TabAbout["About Me Tab (Profile, Bio, Skills)"]
    TabsNav --> TabFAQ["FAQ Tab (Accordion/Card Q&A)"]
    TabsNav --> TabHobbies["Hobbies Tab (Cards Grid)"]
    
    TabProjects --> ProjectCard[ProjectCard.tsx]
    Home --> Footer[Footer with Social Links]
```

### Detailed View Breakdown:
1. **Header**:
   - Sticky navbar (`top-0 z-10 bg-background border-b border-border`).
   - Circular brand avatar (`wfhlogo1.png`) and handle `@wfhubby`.
   - Responsive tab buttons: `Projects`, `About Me`, `FAQ`, `Hobbies`.
2. **Projects Tab (`/`)**:
   - Header: "My 3 hours Blogsite".
   - Search bar and category select filter (previously commented out in UI, but present in subcomponents).
   - Card grid rendering cooking / culinary blog cards with thumbnails, titles, short descriptions, categories, and "View Project" links.
3. **About Me Tab**:
   - 2-column layout: Left has square profile picture (`BlogImage.jpg`), title (`Hudzaifah Bin Muhammad Taufiq`), subtitle (`Software Engineer`).
   - Right side contains biography story, tech / personal passions, and skill tags:
     - *Skills*: `JavaScript`, `TypeScript`, `React`, `Node.js`, `Python`, `AWS`, `Docker`, `MongoDB`.
4. **FAQ Tab**:
   - Card list containing personal Q&A:
     - Learning to cook (Mother's influence)
     - Purpose & aspirations (sharing knowledge, giving back)
     - How to connect ("just DM")
     - Passion & dreams (hard work, inspiring others, peace).
5. **Hobbies Tab**:
   - Visual 3-column card grid with imagery:
     - `Vlogging` ("Ya ya je ni.")
     - `Traveling` ("Travel and explore new cultures, cuisines, and people")
     - `Learning` ("I feel like I learn more than I teach.")
     - `Cooking` ("I wanna be a wfh hubbs so bad tho fr fr.")
     - `Gym` ("If I don't go to the gym, I will be fat.")
6. **Footer**:
   - Copyright notice.
   - External links to GitHub, LinkedIn, and `mailto:` contact link.
7. **Project Detail Page (`src/Pages/project/[id].tsx`)**:
   - Exists as a mockup page displaying image carousels, long descriptions, tags, implementation details, and live/GitHub external links.

---

## 4. Current Data Models & In-Memory Schemas

Currently, data is held in static arrays within component files.

### 4.1 Project / Recipe Entity (`src/components/projects/ProjectGallery.tsx`)
```typescript
interface Project {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  technologies: string[];
  category: "Dessert" | "Soup" | "Main Course" | "Bread" | "Curry" | string;
}
```
**Current Seed Data**:
- `1`: Chocolate Eggs (Dessert)
- `2`: Bakso Instant (Soup)
- `3`: Sup Kambing (Soup)
- `4`: Korean Fried Chicken (Main Course)
- `5`: Turkish Pide (Bread)
- `6`: Thai Green Curry (Curry)

### 4.2 Extended Project Detail Schema (`src/Pages/project/[id].tsx`)
```typescript
interface ProjectImage {
  url: string;
  alt: string;
}

interface ProjectDetail {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  thumbnail: string;
  images: ProjectImage[];
  technologies: string[];
  implementation: string;
  githubUrl?: string;
  liveUrl?: string;
  date: string;
  category: string;
}
```

### 4.3 Hobby Entity
```typescript
interface Hobby {
  title: string;
  description: string;
  image: string; // imported static asset
}
```

### 4.4 FAQ Entity
```typescript
interface FAQItem {
  question: string;
  answer: string;
}
```

---

## 5. Identified Bottlenecks & Areas for Upgrade

1. **No Live Database**:
   - Supabase dependencies (`@supabase/supabase-js`, `src/types/supabase.ts`) are installed, but `supabase.ts` is empty and all items are hard-coded TS arrays.
2. **Tempo Visual Editor Dependency**:
   - Heavy remnants of Tempo builder (`tempo.config.json`, `tempo.local.json`, `tempo-devtools`, `src/tempobook`, `script error-handling.js` in `index.html`). A fresh site should decouple from this for standard, clean builds.
3. **Mismatched Content (Software Projects vs. Cooking Blog)**:
   - The UI mixes software engineering portfolio details (GitHub links, tech stack badges) with cooking recipes inside the `ProjectCard` grid without clear segmentation (e.g. separating Engineering Case Studies from Cooking / Lifestyle Articles).
4. **Static SEO & Metadata**:
   - `index.html` has minimal meta tags (lacks OpenGraph, Twitter cards, structured JSON-LD data, dynamic titles per post).
5. **No CMS or Markdown/MDX Blog Engine**:
   - Adding a new recipe or technical write-up currently requires editing JSX code directly.

---

## 6. Recommended Target Upgrades for the Next-Gen Site

When passing this document to Gemini for suggestions, focus on:

### A. Full-Stack Architecture Recommendations
- **Modern Framework**: Upgrade to **Next.js 15 (App Router)** or **Astro / Remix** for optimal SSR/SSG, fast SEO indexing, and image optimization.
- **Database & CMS**:
  - Connect **Supabase** (PostgreSQL) or use local **MDX / Contentlayer / Decap CMS** for articles and recipes.
  - Implement real schema migrations with Row Level Security (RLS).

### B. Proposed Relational DB Schema (Supabase / Postgres)
```sql
-- 1. Profiles / User
CREATE TABLE profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  bio TEXT,
  avatar_url TEXT,
  links JSONB DEFAULT '{}'::jsonb,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- 2. Content Categories (Engineering, Culinary, Lifestyle, Islamic Insights)
CREATE TABLE categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  description TEXT
);

-- 3. Posts / Projects / Recipes (Unified content model or separate tables)
CREATE TABLE posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  summary TEXT,
  content_markdown TEXT NOT NULL,
  cover_image TEXT,
  gallery_images TEXT[] DEFAULT ARRAY[]::TEXT[],
  post_type TEXT CHECK (post_type IN ('tech_project', 'recipe', 'lifestyle_blog')),
  category_id UUID REFERENCES categories(id),
  tags TEXT[] DEFAULT ARRAY[]::TEXT[],
  metadata JSONB DEFAULT '{}'::jsonb, -- e.g. cooking time, tech stack, github repo
  published BOOLEAN DEFAULT false,
  published_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);
```

### C. UI/UX & Feature Enhancements
- **Dual-Track Persona Support**: Clean toggle or dedicated sections between **Tech Engineering Portfolio** and **WFH Hubby Lifestyle/Cooking Blog**.
- **Interactive Recipe Cards**: Servings calculator, ingredients check-off list, step-by-step cooking mode.
- **Dark/Light Mode**: Full theme toggle using `next-themes` or Tailwind dark variant.
- **Search & Filter**: Client-side instant search (Fuzzy search via Minisearch or Algolia) with tag pills.
- **Interactive Contact & Guestbook**: Supabase-powered contact form or visitor guestbook.
