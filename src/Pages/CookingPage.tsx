import React from "react";
import { Link } from "react-router-dom";
import { Utensils, Clock, Users, ArrowRight } from "lucide-react";
import { getContentByCategory } from "@/lib/content";

export const CookingPage: React.FC = () => {
  const recipes = getContentByCategory("cooking");

  return (
    <div className="container mx-auto px-4 sm:px-8 py-10 space-y-10">
      <div className="space-y-3 max-w-2xl border-b border-zinc-800/80 pb-6">
        <div className="flex items-center gap-2 text-xs font-mono text-amber-400 uppercase tracking-widest">
          <Utensils className="h-4 w-4" />
          <span>"WFH Hubby" Culinary Lab</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-mono font-bold tracking-tight text-white">
          Cooking & Food Archive
        </h1>
        <p className="text-sm sm:text-base text-zinc-400">
          From slow-simmered Indonesian Sup Kambing to artisan Turkish Pide. Authentic comfort recipes cooked with love for the family.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {recipes.map((recipe) => (
          <Link
            key={recipe.id}
            to={`/cooking/${recipe.slug}`}
            className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-900/60 transition-all hover:border-amber-500/50 hover:shadow-xl backdrop-blur-md"
          >
            <div>
              <div className="aspect-[16/10] w-full overflow-hidden bg-zinc-950">
                <img
                  src={recipe.coverImage}
                  alt={recipe.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = "none";
                  }}
                />
              </div>

              <div className="p-5 space-y-2">
                <div className="flex items-center gap-2">
                  {recipe.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-amber-500/10 px-2 py-0.5 text-[10px] font-mono text-amber-400 border border-amber-500/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="font-mono text-lg font-bold text-white group-hover:text-amber-400 transition-colors">
                  {recipe.title}
                </h3>

                <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                  {recipe.summary}
                </p>
              </div>
            </div>

            <div className="px-5 pb-5 pt-3 border-t border-zinc-800/80 flex items-center justify-between text-xs font-mono text-zinc-500">
              {recipe.meta ? (
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {recipe.meta.cookTime || recipe.meta.prepTime}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    {recipe.meta.servings} Servings
                  </span>
                </div>
              ) : (
                <span>{recipe.date}</span>
              )}
              <ArrowRight className="h-3.5 w-3.5 text-zinc-400 group-hover:text-amber-400 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
