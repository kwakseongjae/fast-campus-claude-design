import type { Review } from "@/lib/types";
import { Avatar } from "./Avatar";
import { RatingStars } from "./RatingStars";

export function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="card p-5">
      <header className="flex items-center gap-3">
        <Avatar name={review.userName} size={40} />
        <div className="flex-1">
          <p className="font-semibold text-ink">{review.userName}</p>
          <p className="text-xs text-faint">{review.createdAt}</p>
        </div>
        <RatingStars value={review.rating} size={14} />
      </header>
      <p className="mt-3 text-sm leading-relaxed text-stone-700">
        {review.body}
      </p>
    </article>
  );
}
