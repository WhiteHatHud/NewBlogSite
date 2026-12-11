import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { getAllContentFlat } from "@/lib/content";
import {
  Code,
  Bot,
  Utensils,
  Dumbbell,
  BookOpen,
  User,
  ExternalLink,
  Laptop,
} from "lucide-react";

interface CommandMenuProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const CommandMenu: React.FC<CommandMenuProps> = ({ open, onOpenChange }) => {
  const navigate = useNavigate();
  const allContent = getAllContentFlat();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [open, onOpenChange]);

  const handleSelect = (callback: () => void) => {
    onOpenChange(false);
    callback();
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "ai-projects":
        return <Code className="mr-2 h-4 w-4 text-emerald-400" />;
      case "ai-agents":
        return <Bot className="mr-2 h-4 w-4 text-cyan-400" />;
      case "cooking":
        return <Utensils className="mr-2 h-4 w-4 text-amber-400" />;
      case "gymming":
        return <Dumbbell className="mr-2 h-4 w-4 text-rose-400" />;
      case "religious-education":
        return <BookOpen className="mr-2 h-4 w-4 text-indigo-400" />;
      default:
        return <Laptop className="mr-2 h-4 w-4" />;
    }
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Type a command or search articles, AI apps, recipes..." />
      <CommandList className="max-h-[380px] overflow-y-auto">
        <CommandEmpty>No results found.</CommandEmpty>

        <CommandGroup heading="Navigation">
          <CommandItem onSelect={() => handleSelect(() => navigate("/"))}>
            <Code className="mr-2 h-4 w-4 text-emerald-400" />
            <span>AI & Engineering Projects</span>
          </CommandItem>
          <CommandItem onSelect={() => handleSelect(() => navigate("/ai-agents"))}>
            <Bot className="mr-2 h-4 w-4 text-cyan-400" />
            <span>AI Agents Showcase</span>
          </CommandItem>
          <CommandItem onSelect={() => handleSelect(() => navigate("/cooking"))}>
            <Utensils className="mr-2 h-4 w-4 text-amber-400" />
            <span>WFH Hubby Cooking Archive</span>
          </CommandItem>
          <CommandItem onSelect={() => handleSelect(() => navigate("/gymming"))}>
            <Dumbbell className="mr-2 h-4 w-4 text-rose-400" />
            <span>Gymming & Mobility</span>
          </CommandItem>
          <CommandItem onSelect={() => handleSelect(() => navigate("/religious-education"))}>
            <BookOpen className="mr-2 h-4 w-4 text-indigo-400" />
            <span>Religious Education & Reflections</span>
          </CommandItem>
          <CommandItem onSelect={() => handleSelect(() => navigate("/about"))}>
            <User className="mr-2 h-4 w-4 text-violet-400" />
            <span>About Hudzaifah & FAQ</span>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Projects, Articles & Recipes">
          {allContent.map((item) => (
            <CommandItem
              key={item.id}
              value={`${item.title} ${item.tags.join(" ")} ${item.summary}`}
              onSelect={() =>
                handleSelect(() => navigate(`/${item.category}/${item.slug}`))
              }
            >
              {getCategoryIcon(item.category)}
              <div className="flex flex-col flex-1">
                <span className="font-medium text-sm text-foreground">
                  {item.title}
                </span>
                <span className="text-xs text-muted-foreground line-clamp-1">
                  {item.summary}
                </span>
              </div>
              {item.liveUrl && (
                <ExternalLink className="h-3 w-3 text-muted-foreground ml-2" />
              )}
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
};
