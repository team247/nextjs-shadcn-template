/**
 * Hacker News API service
 * https://github.com/HackerNews/API
 */

import type { HNStory } from "@/types/hackernews";

const HN_API_BASE = "https://hacker-news.firebaseio.com/v0";
const HN_FETCH_INIT = {
  next: {
    revalidate: 60,
  },
} as const;

const FALLBACK_STORIES: HNStory[] = [
  {
    id: 1,
    title: "Welcome to the template",
    url: "https://ui.shadcn.com/",
    score: 247,
    by: "template",
    time: Math.floor(Date.now() / 1000) - 60 * 15,
    descendants: 18,
    type: "story",
  },
  {
    id: 2,
    title: "Next.js App Router starter with modern shadcn defaults",
    url: "https://nextjs.org/docs/app",
    score: 182,
    by: "starter-kit",
    time: Math.floor(Date.now() / 1000) - 60 * 45,
    descendants: 9,
    type: "story",
  },
  {
    id: 3,
    title: "Tailwind CSS v4 setup verified in this template",
    url: "https://ui.shadcn.com/docs/tailwind-v4",
    score: 133,
    by: "build-bot",
    time: Math.floor(Date.now() / 1000) - 60 * 90,
    descendants: 4,
    type: "story",
  },
];

/**
 * Fetch top story IDs
 */
export async function fetchTopStoryIds(limit = 30): Promise<number[]> {
  const res = await fetch(`${HN_API_BASE}/topstories.json`, HN_FETCH_INIT);
  if (!res.ok) throw new Error("Failed to fetch top stories");
  const ids: number[] = await res.json();
  return ids.slice(0, limit);
}

/**
 * Fetch a single story by ID
 */
export async function fetchStory(id: number): Promise<HNStory> {
  const res = await fetch(`${HN_API_BASE}/item/${id}.json`, HN_FETCH_INIT);
  if (!res.ok) throw new Error(`Failed to fetch story ${id}`);
  return res.json();
}

/**
 * Fetch multiple stories by IDs
 */
export async function fetchStories(ids: number[]): Promise<HNStory[]> {
  const stories = await Promise.all(ids.map(fetchStory));
  return stories.filter(Boolean);
}

/**
 * Fetch top stories with details
 */
export async function fetchTopStories(limit = 30): Promise<HNStory[]> {
  try {
    const ids = await fetchTopStoryIds(limit);
    return fetchStories(ids);
  } catch (error) {
    console.warn("Falling back to seeded stories:", error);
    return FALLBACK_STORIES.slice(0, limit);
  }
}
