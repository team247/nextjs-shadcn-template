import type { HNStory } from "@/types/hackernews";
import { cn } from "@/lib/utils";

type StoryCardProps = {
  story: HNStory;
  rank?: number;
  className?: string;
};

/**
 * Story Card Component
 * Displays a Hacker News story with title, score, author, and comments
 */
export function StoryCard({ story, rank, className }: StoryCardProps) {
  const hostname = story.url ? new URL(story.url).hostname : null;
  const timeAgo = getTimeAgo(story.time);

  return (
    <article
      className={cn(
        "group rounded-lg border bg-card p-4 transition-colors hover:bg-accent/50",
        className
      )}
    >
      <div className="flex gap-3">
        {rank && (
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-muted text-sm font-medium text-muted-foreground">
            {rank}
          </span>
        )}
        <div className="min-w-0 flex-1">
          <h3 className="font-medium leading-snug">
            {story.url ? (
              <a
                href={story.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                {story.title}
              </a>
            ) : (
              story.title
            )}
            {hostname && (
              <span className="ml-2 text-sm font-normal text-muted-foreground">
                ({hostname})
              </span>
            )}
          </h3>
          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <PointsIcon className="h-3.5 w-3.5" />
              {story.score} points
            </span>
            <span>by {story.by}</span>
            <span>{timeAgo}</span>
            <a
              href={`https://news.ycombinator.com/item?id=${story.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:underline"
            >
              <CommentIcon className="h-3.5 w-3.5" />
              {story.descendants ?? 0} comments
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

function getTimeAgo(timestamp: number): string {
  const seconds = Math.floor(Date.now() / 1000 - timestamp);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

function PointsIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
      className={className}
    >
      <path d="M10 1l2.928 6.472L20 8.347l-5 5.022L16.18 20 10 16.472 3.82 20 5 13.369 0 8.347l7.072-.875L10 1z" />
    </svg>
  );
}

function CommentIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
      className={className}
    >
      <path
        fillRule="evenodd"
        d="M10 2c-2.236 0-4.43.18-6.57.524C1.993 2.755 1 4.014 1 5.426v5.148c0 1.413.993 2.67 2.43 2.902 1.168.188 2.352.327 3.55.414.28.02.521.18.642.413l1.713 3.293a.75.75 0 001.33 0l1.713-3.293a.783.783 0 01.642-.413 41.102 41.102 0 003.55-.414c1.437-.231 2.43-1.49 2.43-2.902V5.426c0-1.413-.993-2.67-2.43-2.902A41.289 41.289 0 0010 2zM6.75 6a.75.75 0 000 1.5h6.5a.75.75 0 000-1.5h-6.5zm0 2.5a.75.75 0 000 1.5h3.5a.75.75 0 000-1.5h-3.5z"
        clipRule="evenodd"
      />
    </svg>
  );
}
