import Link from "next/link";
import type { Host, Meetup } from "@/lib/types";
import { getCategory, getHost, reviewStats } from "@/lib/store";
import {
  coverBg,
  formatDate,
  formatFee,
  isUpcomingSoon,
  relativeDay,
  spotsLeft,
} from "@/lib/format";
import { CategoryBadge } from "./Badge";
import { Avatar } from "./Avatar";
import { RatingStars } from "./RatingStars";
import { BookmarkButton } from "./BookmarkButton";

export function MeetupCard({ meetup }: { meetup: Meetup }) {
  const category = getCategory(meetup.category)!;
  const host = getHost(meetup.hostId) as Host | undefined;
  const left = spotsLeft(meetup.capacity, meetup.attendees.length);
  const stats = reviewStats(meetup.id);
  const soon = relativeDay(meetup.date);
  const isNew = isUpcomingSoon(meetup.date, 10);

  return (
    <Link
      href={`/meetups/${meetup.id}`}
      className="card group flex flex-col overflow-hidden transition hover:border-flame-300"
    >
      {/* cover */}
      <div
        className="relative h-36 w-full bg-stone-200 bg-cover bg-center"
        style={{ backgroundImage: coverBg(meetup.coverUrl, meetup.id) }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10" />
        <span className="absolute left-4 top-4 text-3xl drop-shadow-md">
          {category.emoji}
        </span>
        <div className="absolute right-3 top-3">
          <BookmarkButton meetupId={meetup.id} />
        </div>
        <span className="absolute bottom-3 left-4 rounded-[2px] bg-black/60 px-2 py-0.5 text-xs font-semibold text-white">
          {soon}
        </span>
      </div>

      {/* body */}
      <div className="flex flex-1 flex-col gap-2.5 p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <CategoryBadge category={category} size="sm" />
            {isNew && <span className="badge-new">NEW</span>}
          </div>
          {stats.count > 0 && (
            <RatingStars value={stats.avg} size={13} showValue count={stats.count} />
          )}
        </div>

        <h3 className="text-[1.02rem] font-bold leading-snug text-ink">
          {meetup.title}
        </h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-muted">
          {meetup.summary}
        </p>

        <div className="mt-auto space-y-1 pt-1 text-sm text-muted">
          <div className="flex items-center gap-1.5">
            <span aria-hidden>📅</span>
            {formatDate(meetup.date)}
          </div>
          <div className="flex items-center gap-1.5">
            <span aria-hidden>📍</span>
            <span className="truncate">{meetup.region}</span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-line pt-3">
          <div className="flex items-center gap-2">
            {host && <Avatar name={host.name} size={26} />}
            <span className="text-xs font-medium text-ink">{host?.name}</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-muted">
              {left > 0 ? `잔여 ${left}석` : "마감"}
            </span>
            <span className="font-bold text-flame-600">
              {formatFee(meetup.fee)}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
