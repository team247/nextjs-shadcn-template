/**
 * Hacker News API service
 * https://github.com/HackerNews/API
 */

import type { HNStory } from "@/types/hackernews";

const HN_API_BASE = "https://hacker-news.firebaseio.com/v0";

/**
 * Fetch top story IDs
 */
export async function fetchTopStoryIds(limit = 30): Promise<number[]> {
  const res = await fetch(`${HN_API_BASE}/topstories.json`);
  if (!res.ok) throw new Error("Failed to fetch top stories");
  const ids: number[] = await res.json();
  return ids.slice(0, limit);
}

/**
 * Fetch a single story by ID
 */
export async function fetchStory(id: number): Promise<HNStory> {
  const res = await fetch(`${HN_API_BASE}/item/${id}.json`);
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
  const ids = await fetchTopStoryIds(limit);
  return fetchStories(ids);
}
