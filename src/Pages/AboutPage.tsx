import React from "react";
import { Github, Linkedin, Mail, Code, Terminal, Heart, BookOpen, Utensils } from "lucide-react";
import { Button } from "@/components/ui/button";

const SKILLS = [
  { name: "TypeScript / JavaScript", category: "Core" },
  { name: "React 18 & Vite", category: "Frontend" },
  { name: "Node.js & Express", category: "Backend" },
  { name: "Python", category: "AI / Data" },
  { name: "Google Cloud Platform (Firebase)", category: "Cloud" },
  { name: "Tailwind CSS & Radix UI", category: "Design" },
  { name: "Model Context Protocol (MCP)", category: "AI" },
  { name: "Docker", category: "DevOps" },
  { name: "PostgreSQL & SQLite", category: "Database" },
];

const FAQS = [
  {
    q: "Where did I learn how to cook?",
    a: "My mother, my mother, and my mother. Growing up in a large family, cooking is an act of care, love, and patience passed down through generations.",
  },
  {
    q: "What is the @wfhubby brand?",
    a: "It represents balance: an engineer building modern AI tools while taking pride in being a grounded home cook, husband, and family provider.",
  },
  {
    q: "What is my involvement as a part-time Asatizah?",
    a: "I conduct community classes and study circles at my local mosque, exploring Islamic ethics, Quranic principles, and how young Muslims can thrive in contemporary tech and digital fields.",
  },
  {
    q: "What are my engineering career goals?",
    a: "Designing autonomous, high-leverage software architectures and AI systems that solve real human problems cleanly and transparently.",
  },
  {
    q: "How can someone reach out to collaborate?",
    a: "The fastest way is an email to hudzaifah_taufiq@outlook.com or a direct connection on LinkedIn.",
  },
];

export const AboutPage: React.FC = () => {
  return (
    <div className="container mx-auto max-w-4xl px-4 sm:px-8 py-10 space-y-16">
      {/* Bio Header */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <img
            src="/images/BlogImage.jpg"
            alt="Hudzaifah Bin Muhammad Taufiq"
            className="h-28 w-28 rounded-2xl object-cover ring-2 ring-emerald-500/30"
          />
          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl font-mono font-bold text-white">
              Hudzaifah Bin Muhammad Taufiq
            </h1>
            <p className="font-mono text-emerald-400 text-sm">
              @wfhubby // AI & Software Engineer • Part-time Asatizah
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://github.com/WhiteHatHud"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 hover:text-white"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/hudzaifah-muhammad-taufiq-5184351b2"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="mailto:hudzaifah_taufiq@outlook.com"
                className="text-zinc-400 hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="space-y-4 text-zinc-300 font-sans leading-relaxed text-sm sm:text-base border-t border-zinc-800/80 pt-6">
          <p>
            Assalamu'alaikum & welcome! I'm Hudzaifah, a software engineer passionate about modern AI applications, agentic workflows, and performant web technologies. I enjoy building things from zero to one and turning complex systems into elegant, accessible tools.
          </p>
          <p>
            Beyond technology, my life is grounded in three pillars:
          </p>
          <ul className="list-disc list-inside space-y-2 pl-2 text-zinc-300">
            <li>
              <strong className="text-amber-400 font-mono">Culinary Craft</strong>: Cooking authentic, hearty meals for my family ("WFH Hubby").
            </li>
            <li>
              <strong className="text-rose-400 font-mono">Physical Longevity</strong>: Hitting the gym consistently with structured hypertrophy and mobility training.
            </li>
            <li>
              <strong className="text-indigo-400 font-mono">Islamic Education</strong>: Serving as a part-time asatizah sharing religious foundations, ethics, and Tazkirah.
            </li>
          </ul>
        </div>
      </section>

      {/* Technical Skills Matrix */}
      <section className="space-y-4">
        <h2 className="text-xl font-mono font-bold text-white flex items-center gap-2">
          <Code className="h-5 w-5 text-emerald-400" />
          <span>Technical Skills & Tools</span>
        </h2>
        <div className="flex flex-wrap gap-2">
          {SKILLS.map((skill) => (
            <span
              key={skill.name}
              className="rounded-lg border border-zinc-800 bg-zinc-900/80 px-3 py-1.5 font-mono text-xs text-zinc-300"
            >
              {skill.name}
            </span>
          ))}
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="space-y-6">
        <h2 className="text-xl font-mono font-bold text-white flex items-center gap-2">
          <Terminal className="h-5 w-5 text-cyan-400" />
          <span>Frequently Asked Questions</span>
        </h2>
        <div className="space-y-4">
          {FAQS.map((faq, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-5 space-y-2"
            >
              <h3 className="font-mono text-sm sm:text-base font-bold text-white">
                {faq.q}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 font-sans leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
