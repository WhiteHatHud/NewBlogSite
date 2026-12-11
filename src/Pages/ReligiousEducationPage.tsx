import React from "react";
import { Link } from "react-router-dom";
import { BookOpen, Sparkles, Calendar, ArrowRight } from "lucide-react";
import { getContentByCategory } from "@/lib/content";

export const ReligiousEducationPage: React.FC = () => {
  const eduPosts = getContentByCategory("religious-education");

  return (
    <div className="container mx-auto px-4 sm:px-8 py-10 space-y-10">
      <div className="space-y-3 max-w-2xl border-b border-zinc-800/80 pb-6">
        <div className="flex items-center gap-2 text-xs font-mono text-indigo-400 uppercase tracking-widest">
          <BookOpen className="h-4 w-4" />
          <span>Part-time Asatizah Notes</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-mono font-bold tracking-tight text-white">
          Religious Education & Reflections
        </h1>
        <p className="text-sm sm:text-base text-zinc-400">
          Bridging Islamic values, ethics, and Ihsan (excellence) with technology, modern life, and community service.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {eduPosts.map((post) => (
          <Link
            key={post.id}
            to={`/religious-education/${post.slug}`}
            className="group rounded-2xl border border-zinc-800/80 bg-zinc-900/60 p-6 space-y-4 hover:border-indigo-500/50 transition-all backdrop-blur-md flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="rounded bg-indigo-500/10 px-2 py-0.5 text-[10px] font-mono text-indigo-400 border border-indigo-500/20">
                  {post.meta?.topic || "Islamic Studies"}
                </span>
                <span className="text-xs font-mono text-zinc-500">{post.date}</span>
              </div>

              <h3 className="font-mono text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">
                {post.title}
              </h3>

              <p className="text-sm text-zinc-300 font-sans leading-relaxed">
                {post.summary}
              </p>
            </div>

            <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between text-xs font-mono text-indigo-400">
              <span>Read Full Reflection</span>
              <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
