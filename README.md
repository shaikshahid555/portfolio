# Shahid — Developer Portfolio

A modern, production-ready developer portfolio website engineered with **Next.js 15**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

Built with a dark aesthetic, subtle glowing accents, glassmorphism cards, smooth animations, and a centralized configuration file that makes updating content straightforward.

---

## ⚡ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Deployment**: [Vercel](https://vercel.com/) ready

---

## 🚀 Getting Started

### 1. Prerequisites

Make sure you have Node.js (v18.17+ or v20+) and npm installed.

### 2. Installation

```bash
# Clone or navigate to the directory
cd portfolio

# Install dependencies
npm install
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see your portfolio live.

### 4. Build for Production

```bash
npm run build
npm run start
```

---

## 🛠️ Customizing Your Portfolio

All your content is centralized in a single file:

```text
data/portfolio.ts
```

You do **not** need to touch any UI components to update your information.

### 1. Personal Information & Hero Roles
Open `data/portfolio.ts` and update `portfolioData.personal`:
- `name`: Your name displayed in the hero and navigation
- `roles`: The animated rotating titles in the hero (e.g. `["Software Developer", "Computer Science Student"]`)
- `bio`: Short tagline beneath the hero title
- `socials`: Links to your GitHub, LinkedIn, and Email
- `about.paragraphs`: Your introduction stories in the About section

### 2. Adding / Updating Projects
In `data/portfolio.ts`, locate `portfolioData.projects`:
```typescript
{
  id: "my-new-project",
  title: "Project Name",
  tagline: "Short Catchy Subtitle",
  description: "What the project does and how it was built.",
  technologies: ["React", "Node.js", "Docker"],
  featured: true,
  githubUrl: "https://github.com/your-username/repo",
  liveUrl: "https://your-demo-url.com", // optional
  image: "/images/projects/project-sih.svg", // place your image in public/images/
  category: "Full Stack",
}
```

### 3. Updating Skills
In `data/portfolio.ts`, edit `portfolioData.skillCategories`. You can add new categories or add skills to existing categories (Programming, Frontend, Backend, Database, DevOps, Tools).

### 4. Updating Experience & Hackathons
In `data/portfolio.ts`, update `portfolioData.experiences` with your timeline entries, roles, organizations, dates, and bullet highlights.

### 5. Updating Education
In `data/portfolio.ts`, update `portfolioData.education` with your university name, degree, CGPA, coursework, and campus activities.

### 6. Updating Resume
By default, clicking **Resume** opens the built-in printable ATS resume at `/resume` (`app/resume/page.tsx`), which pulls directly from `data/portfolio.ts` and lets visitors click **Print / Save as PDF**.

When you have your own custom PDF ready, place it at:
```text
public/
  resume.pdf
```
And set `resumeUrl: "/resume.pdf"` inside `data/portfolio.ts` — all Resume buttons will automatically switch to direct PDF downloads.

### 7. Live Contact Form Setup
The contact form in `components/Contact.tsx` delivers messages directly to your email:
- **Out-of-the-box (FormSubmit):** Works automatically via `formsubmit.co` (on your very first test submission, check `shadeedshaik1@gmail.com` and click the one-time activation link).
- **Web3Forms (Recommended, zero activation prompts):** Create a free access key at [web3forms.com](https://web3forms.com/) for `shadeedshaik1@gmail.com` and add `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_key` to `.env.local` (and Vercel Project Environment Variables).

---

## ☁️ Deployment to Vercel

This portfolio is configured for zero-configuration deployment to Vercel:

1. Push your repository to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit of Shahid Developer Portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/portfolio.git
   git push -u origin main
   ```
2. Go to [vercel.com](https://vercel.com) and log in.
3. Click **Add New...** → **Project**.
4. Import your `portfolio` repository.
5. Leave the default settings (Framework Preset: Next.js) and click **Deploy**.
6. Your portfolio is live with free SSL and worldwide CDN!

---

## 📁 Project Architecture

```text
portfolio/
├── app/
│   ├── favicon.ico           # Browser favicon
│   ├── icon.svg              # App icon
│   ├── globals.css           # Tailwind base, dark palette, glassmorphism
│   ├── layout.tsx            # Root layout, metadata & OpenGraph SEO
│   └── page.tsx              # Main page composing all sections
├── components/
│   ├── AnimatedBackground.tsx# Subtle ambient orbs and grid overlay
│   ├── Navbar.tsx            # Sticky navigation with mobile drawer
│   ├── Hero.tsx              # Hero headline, rotating roles & code graphic
│   ├── About.tsx             # Narrative bio, focus areas, and metrics
│   ├── Skills.tsx            # Categorized technology cards & chips
│   ├── Projects.tsx          # Featured project cards with preview zoom
│   ├── Experience.tsx        # Vertical timeline with glowing markers
│   ├── Education.tsx         # University details, coursework & activities
│   ├── Achievements.tsx      # Hackathons, certifications & milestones
│   ├── Contact.tsx           # Direct links, email copy, and message form
│   ├── Footer.tsx            # Copyright, socials, and back-to-top button
│   └── SectionHeading.tsx    # Reusable section title component
├── data/
│   └── portfolio.ts          # Centralized data model & content
├── public/
│   ├── images/
│   │   └── projects/         # High-resolution vector project previews
│   └── resume.pdf            # Resume download target
├── package.json
├── tailwind.config.ts
├── tsconfig.json
├── next.config.mjs
└── README.md
```

---

## 📄 License

MIT © 2026 Shahid
