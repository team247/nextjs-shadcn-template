/**
 * Hacker News API types
 * https://github.com/HackerNews/API
 */

export type HNStory = {
  id: number;
  title: string;
  url?: string;
  score: number;
  by: string;
  time: number;
  descendants?: number; // comment count
  type: "story" | "job" | "poll";
};

export type HNItem = HNStory & {
  text?: string;
  kids?: number[];
};
