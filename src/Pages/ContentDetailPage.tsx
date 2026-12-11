import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import {
  ArrowLeft,
  Calendar,
  ExternalLink,
  Github,
  Clock,
  Users,
  CheckCircle2,
  Tag,
  Share2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { getContentBySlug } from "@/lib/content";
import type { ContentCategory } from "@/types/content";

export const ContentDetailPage: React.FC = () => {
  const { category, slug } = useParams<{
    category: ContentCategory;
    slug: string;
  }>();

  const item = category && slug ? getContentBySlug(category, slug) : undefined;
  const [checkedIngredients, setCheckedIngredients] = useState<Record<number, boolean>>({});

  const toggleIngredient = (idx: number) => {
    setCheckedIngredients((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  if (!item) {
    return (
      <div className="container mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-mono font-bold text-white">404 // Article Not Found</h2>
        <p className="text-zinc-400 text-sm">
          The requested content could not be located in the static database.
        </p>
        <Button asChild variant="outline" className="font-mono text-xs">
          <Link to="/">← Return to Homepage</Link>
        </Button>
      </div>
    );
  }

  const getBackPath = () => {
    switch (item.category) {
      case "ai-projects":
        return "/";
      case "ai-agents":
        return "/ai-agents";
      case "cooking":
        return "/cooking";
      case "gymming":
        return "/gymming";
      case "religious-education":
        return "/religious-education";
      default:
        return "/";
    }
  };

  return (
    <article className="container mx-auto max-w-4xl px-4 sm:px-8 py-10 space-y-10">
      {/* Navigation & Header */}
      <div className="space-y-4">
        <Link
          to={getBackPath()}
          className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-400 hover:text-emerald-400 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to {item.category.replace("-", " ")}</span>
        </Link>

        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-zinc-800 px-2.5 py-0.5 text-[10px] font-mono text-emerald-400 uppercase border border-zinc-700">
              {item.category}
            </span>
            <span className="flex items-center gap-1 text-xs font-mono text-zinc-500">
              <Calendar className="h-3.5 w-3.5" />
              {item.date}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-mono font-bold tracking-tight text-white">
            {item.title}
          </h1>

          <p className="text-base sm:text-lg text-zinc-300 font-sans leading-relaxed">
            {item.summary}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          {item.liveUrl && (
            <Button
              asChild
              className="bg-emerald-500 text-zinc-950 hover:bg-emerald-400 font-mono text-xs font-semibold h-9 px-4 rounded-xl"
            >
              <a
                href={item.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Launch Live App</span>
              </a>
            </Button>
          )}

          {item.githubUrl && (
            <Button
              asChild
              variant="outline"
              className="border-zinc-800 bg-zinc-900 text-zinc-200 hover:bg-zinc-800 font-mono text-xs h-9 px-4 rounded-xl"
            >
              <a
                href={item.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5"
              >
                <Github className="h-3.5 w-3.5" />
                <span>View Source Code</span>
              </a>
            </Button>
          )}
        </div>
      </div>

      {/* Hero Cover Image */}
      {item.coverImage && (
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950">
          <img
            src={item.coverImage}
            alt={item.title}
            className="h-full w-full object-cover"
            onError={(e) => {
              (e.target as HTMLElement).style.display = "none";
            }}
          />
        </div>
      )}

      {/* Cooking Metadata / Interactive Ingredients Checklist */}
      {item.category === "cooking" && item.meta && (
        <div className="rounded-2xl border border-amber-500/30 bg-amber-950/20 p-6 space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 border-b border-amber-500/20 pb-4">
            {item.meta.prepTime && (
              <div>
                <span className="text-[10px] font-mono uppercase text-amber-400">Prep Time</span>
                <p className="font-mono text-base font-bold text-white">{item.meta.prepTime}</p>
              </div>
            )}
            {item.meta.cookTime && (
              <div>
                <span className="text-[10px] font-mono uppercase text-amber-400">Cook Time</span>
                <p className="font-mono text-base font-bold text-white">{item.meta.cookTime}</p>
              </div>
            )}
            {item.meta.servings && (
              <div>
                <span className="text-[10px] font-mono uppercase text-amber-400">Yield</span>
                <p className="font-mono text-base font-bold text-white">{item.meta.servings} Servings</p>
              </div>
            )}
          </div>

          {item.meta.ingredients && item.meta.ingredients.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-amber-300">
                Ingredients Checklist (Click to check off)
              </h3>
              <ul className="space-y-2">
                {item.meta.ingredients.map((ing, idx) => (
                  <li
                    key={idx}
                    onClick={() => toggleIngredient(idx)}
                    className="flex items-center gap-3 cursor-pointer text-sm font-sans select-none"
                  >
                    <CheckCircle2
                      className={`h-4 w-4 transition-colors ${
                        checkedIngredients[idx]
                          ? "text-emerald-400"
                          : "text-zinc-600 hover:text-zinc-400"
                      }`}
                    />
                    <span
                      className={
                        checkedIngredients[idx]
                          ? "line-through text-zinc-500"
                          : "text-zinc-200"
                      }
                    >
                      {ing}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Markdown Content Body */}
      <div className="prose prose-invert prose-zinc max-w-none font-sans leading-relaxed text-zinc-300 prose-headings:font-mono prose-headings:text-white prose-a:text-emerald-400 prose-code:text-emerald-300 prose-pre:border prose-pre:border-zinc-800 prose-pre:bg-zinc-950">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeHighlight]}
        >
          {item.contentMarkdown}
        </ReactMarkdown>
      </div>

      {/* Tags Footer */}
      <div className="border-t border-zinc-800/80 pt-6 flex flex-wrap items-center gap-2">
        <Tag className="h-3.5 w-3.5 text-zinc-500" />
        {item.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md bg-zinc-900 px-2.5 py-1 text-xs font-mono text-zinc-400 border border-zinc-800"
          >
            #{tag}
          </span>
        ))}
      </div>
    </article>
  );
};
