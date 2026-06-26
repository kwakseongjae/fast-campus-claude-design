"use client";

import { Bookmark } from "lucide-react";
import { isBookmarked, toggleBookmark, useStore } from "@/lib/store";

export function BookmarkButton({
  meetupId,
  variant = "icon",
}: {
  meetupId: string;
  variant?: "icon" | "button";
}) {
  const marked = useStore(() => isBookmarked(meetupId));

  const onClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleBookmark(meetupId);
  };

  if (variant === "button") {
    return (
      <button
        onClick={onClick}
        className={`btn ${marked ? "btn-secondary" : "btn-secondary"}`}
        aria-pressed={marked}
      >
        <Bookmark
          size={16}
          fill={marked ? "currentColor" : "none"}
          className={marked ? "text-flame-500" : ""}
        />
        {marked ? "북마크됨" : "북마크"}
      </button>
    );
  }

  return (
    <button
      onClick={onClick}
      aria-label={marked ? "북마크 해제" : "북마크"}
      aria-pressed={marked}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/85 text-ink shadow-sm backdrop-blur transition hover:bg-white"
    >
      <Bookmark
        size={17}
        fill={marked ? "currentColor" : "none"}
        className={marked ? "text-flame-500" : "text-stone-500"}
      />
    </button>
  );
}
