import { StoryCard } from "@/components/story-card";
import { fetchTopStories } from "@/services/hackernews";

export const revalidate = 60; // Revalidate every 60 seconds

/**
 * SSR Page - Server Side Rendering
 * Data is fetched on the server at request time
 */
export default async function SSRPage() {
  const stories = await fetchTopStories(10);

  return (
    <div className="container py-8">
      <div className="mb-8">
        <div className="mb-2 inline-block rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
          SSR - Server Side Rendering
        </div>
        <h1 className="mb-2 text-4xl font-bold">Hacker News Top Stories</h1>
        <p className="text-lg text-muted-foreground">
          Data fetched on the server. Fast initial load, SEO friendly.
        </p>
      </div>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Top Stories</h2>
          <span className="text-sm text-muted-foreground">
            {stories.length} stories • Auto-refreshes every 60s
          </span>
        </div>
        <div className="space-y-3">
          {stories.map((story, index) => (
            <StoryCard key={story.id} story={story} rank={index + 1} />
          ))}
        </div>
      </section>
    </div>
  );
}
