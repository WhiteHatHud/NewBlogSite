import React from "react";
import { Link } from "react-router-dom";
import { ExternalLink, Github, BookOpen, Sparkles } from "lucide-react";
import type { ContentItem } from "@/types/content";

interface ProjectBentoCardProps {
  project: ContentItem;
  featuredSpotlight?: boolean;
}

export const ProjectBentoCard: React.FC<ProjectBentoCardProps> = ({
  project,
  featuredSpotlight = false,
}) => {
  return (
    <div
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-900/60 backdrop-blur-md transition-all duration-300 hover:border-emerald-500/50 hover:shadow-2xl hover:shadow-emerald-500/10 ${
        featuredSpotlight
          ? "md:col-span-2 md:row-span-2 min-h-[360px]"
          : "aspect-square min-h-[280px]"
      }`}
    >
      {/* Background Cover Image with Dark Gradient Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {project.coverImage ? (
          <img
            src={project.coverImage}
            alt={project.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-35 group-hover:opacity-45"
            onError={(e) => {
              // Fallback to stylized abstract background if image path isn't present
              (e.target as HTMLElement).style.display = "none";
            }}
          />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/70 to-zinc-950/40" />
      </div>

      {/* Top Header Row: Category / Live Status / Actions */}
      <div className="relative z-10 flex items-center justify-between p-5">
        <div className="flex items-center gap-2">
          {project.liveUrl && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/30 px-2.5 py-0.5 text-[10px] font-mono font-medium text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              LIVE APP
            </span>
          )}
          {featuredSpotlight && (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-950/80 border border-amber-500/30 px-2 py-0.5 text-[10px] font-mono text-amber-300">
              <Sparkles className="h-3 w-3" />
              PINNED
            </span>
          )}
        </div>

        {/* Action Buttons (External Links) */}
        <div className="flex items-center gap-1.5">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-zinc-800/80 p-2 text-zinc-400 hover:text-white hover:bg-zinc-700 transition-colors"
              title="View GitHub Repository"
              onClick={(e) => e.stopPropagation()}
            >
              <Github className="h-3.5 w-3.5" />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-emerald-500/20 border border-emerald-500/30 p-2 text-emerald-400 hover:bg-emerald-500 hover:text-zinc-950 transition-all"
              title="Open Live Deployment"
              onClick={(e) => e.stopPropagation()}
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>

      {/* Card Content & Details */}
      <div className="relative z-10 p-5 flex flex-col justify-end gap-2.5">
        <div className="space-y-1">
          <Link
            to={`/${project.category}/${project.slug}`}
            className="group/title inline-flex items-center gap-1.5"
          >
            <h3 className="font-mono text-lg md:text-xl font-bold tracking-tight text-white group-hover/title:text-emerald-400 transition-colors">
              {project.title}
            </h3>
          </Link>
          <p className="text-xs md:text-sm text-zinc-300 line-clamp-2 font-sans">
            {project.summary}
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-zinc-800/80 px-2 py-0.5 text-[10px] font-mono text-zinc-300 border border-zinc-700/50"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Bottom CTA for Detail View */}
        <div className="pt-2 flex items-center justify-between border-t border-zinc-800/60 mt-1">
          <Link
            to={`/${project.category}/${project.slug}`}
            className="inline-flex items-center gap-1 text-[11px] font-mono text-zinc-400 hover:text-emerald-400 transition-colors"
          >
            <BookOpen className="h-3 w-3" />
            <span>Architecture & Case Study →</span>
          </Link>
          <span className="text-[10px] font-mono text-zinc-500">
            {project.date}
          </span>
        </div>
      </div>
    </div>
  );
};
