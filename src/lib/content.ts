import type { ContentItem, ContentCategory } from "@/types/content";
import aiProjectsData from "@/data/generated/ai-projects.json";
import aiAgentsData from "@/data/generated/ai-agents.json";
import cookingData from "@/data/generated/cooking.json";
import gymmingData from "@/data/generated/gymming.json";
import religiousEducationData from "@/data/generated/religious-education.json";

export const ALL_CONTENT: Record<ContentCategory, ContentItem[]> = {
  "ai-projects": aiProjectsData as ContentItem[],
  "ai-agents": aiAgentsData as ContentItem[],
  "cooking": cookingData as ContentItem[],
  "gymming": gymmingData as ContentItem[],
  "religious-education": religiousEducationData as ContentItem[],
};

export function getContentByCategory(category: ContentCategory): ContentItem[] {
  return ALL_CONTENT[category] || [];
}

export function getAllContentFlat(): ContentItem[] {
  return Object.values(ALL_CONTENT).flat();
}

export function getContentBySlug(category: ContentCategory, slug: string): ContentItem | undefined {
  const items = getContentByCategory(category);
  return items.find((item) => item.slug === slug || item.id === slug);
}

export function getFeaturedContent(): ContentItem[] {
  return getAllContentFlat().filter((item) => item.featured);
}
