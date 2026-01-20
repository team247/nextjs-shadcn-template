"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { StoryCard } from "@/components/story-card";
import { fetchTopStories } from "@/services/hackernews";
import type { HNStory } from "@/types/hackernews";

/**
 * CSR Page - Client Side Rendering
 * Data is fetched in the browser after initial page load
 */
export default function CSRPage() {
  const [stories, setStories] = useState<HNStory[]>([]);
  const [loading, setLoading] = useState(true);

  const loadStories = async () => {
    setLoading(true);
    try {
      const data = await fetchTopStories(10);
      setStories(data);
    } catch (error) {
      console.error("Failed to fetch stories:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStories();
  }, []);

  return (
    <div className="container py-8">
      <div className="mb-8">
        <div className="mb-2 inline-block rounded-full bg-destructive/10 px-3 py-1 text-sm font-medium text-destructive">
          CSR - Client Side Rendering
        </div>
        <h1 className="mb-2 text-4xl font-bold">Hacker News Top Stories</h1>
        <p className="text-lg text-muted-foreground">
          Data fetched in the browser. Interactive, dynamic updates.
        </p>
      </div>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Top Stories</h2>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground">
              {loading ? "Loading..." : `${stories.length} stories`}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={loadStories}
              disabled={loading}
            >
              {loading ? "Loading..." : "Refresh"}
            </Button>
          </div>
        </div>
        <div className="space-y-3">
          {loading && stories.length === 0 ? (
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="h-20 animate-pulse rounded-lg border bg-muted"
                />
              ))}
            </div>
          ) : (
            stories.map((story, index) => (
              <StoryCard key={story.id} story={story} rank={index + 1} />
            ))
          )}
        </div>
      </section>
    </div>
  );
}
