"use client";

import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import {
  getCategory,
  getHost,
  getMeetup,
  getReviews,
  hasApplied,
  reviewStats,
  useStore,
} from "@/lib/store";
import {
  coverBg,
  formatDateTime,
  formatDuration,
  formatFee,
  relativeDay,
  spotsLeft,
} from "@/lib/format";
import { Avatar } from "@/components/Avatar";
import { CategoryBadge, Pill, VerifiedBadge } from "@/components/Badge";
import { RatingStars } from "@/components/RatingStars";
import { BookmarkButton } from "@/components/BookmarkButton";
import { ReviewCard } from "@/components/ReviewCard";
import { ReviewForm } from "@/components/ReviewForm";

export default function MeetupDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;

  const meetup = useStore(() => getMeetup(id));
  const reviews = useStore(() => getReviews(id));
  const stats = useStore(() => reviewStats(id));
  const applied = useStore(() => hasApplied(id));

  if (!meetup) return notFound();

  const category = getCategory(meetup.category)!;
  const host = getHost(meetup.hostId);
  const left = spotsLeft(meetup.capacity, meetup.attendees.length);
  const full = left <= 0;

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
      <Link
        href="/"
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-flame-600"
      >
« 모임 피드로
      </Link>

      {/* cover */}
      <div
        className="relative flex h-52 items-end overflow-hidden rounded-2xl bg-stone-300 bg-cover bg-center p-6 sm:h-64"
        style={{ backgroundImage: coverBg(meetup.coverUrl, meetup.id) }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/25 to-black/10" />
        <span className="absolute right-6 top-6 text-6xl opacity-90 drop-shadow-lg">
          {category.emoji}
        </span>
        <div className="relative">
          <span className="rounded-full bg-black/25 px-3 py-1 text-sm font-semibold text-white backdrop-blur">
            {relativeDay(meetup.date)}
          </span>
          <h1 className="mt-3 max-w-2xl text-2xl font-extrabold leading-tight text-white drop-shadow-sm sm:text-3xl">
            {meetup.title}
          </h1>
        </div>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_320px]">
        {/* main */}
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <CategoryBadge category={category} />
            {stats.count > 0 && (
              <RatingStars
                value={stats.avg}
                size={15}
                showValue
                count={stats.count}
              />
            )}
          </div>

          <p className="mt-4 text-lg leading-relaxed text-ink">
            {meetup.summary}
          </p>

          {/* host card */}
          {host && (
            <Link
              href={`/hosts/${host.id}`}
              className="card mt-6 flex items-center gap-4 p-4 transition hover:border-flame-300"
            >
              <Avatar name={host.name} size={52} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-ink">{host.name}</span>
                  {host.verified && <VerifiedBadge label={false} />}
                </div>
                <p className="truncate text-sm text-muted">{host.title}</p>
              </div>
              <div className="text-right">
                <RatingStars value={host.rating} size={13} showValue />
                <p className="mt-0.5 text-xs text-muted">
                  {host.hostedCount}회 개최
                </p>
              </div>
            </Link>
          )}

          {/* description */}
          <div className="mt-8">
            <h2 className="text-lg font-bold text-ink">모임 소개</h2>
            <div className="mt-3 space-y-4 leading-relaxed text-stone-700">
              {meetup.description.split("\n\n").map((para, i) => (
                <p key={i} className="whitespace-pre-line">
                  {para}
                </p>
              ))}
            </div>
          </div>

          {/* tags */}
          {meetup.tags.length > 0 && (
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="text-sm font-bold text-faint" aria-hidden>
                TAGS
              </span>
              {meetup.tags.map((t) => (
                <Pill key={t}>#{t}</Pill>
              ))}
            </div>
          )}

          {/* attendees */}
          <div className="mt-8">
            <h2 className="text-lg font-bold text-ink">
              참가자{" "}
              <span className="text-muted">
                {meetup.attendees.length}/{meetup.capacity}
              </span>
            </h2>
            {meetup.attendees.length > 0 ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {meetup.attendees.map((a) => (
                  <span
                    key={a}
                    className="inline-flex items-center gap-2 rounded-full border border-line bg-surface py-1 pl-1 pr-3 text-sm"
                  >
                    <Avatar name={a} size={24} />
                    {a}
                  </span>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-sm text-muted">
                아직 참가자가 없어요. 첫 참가자가 되어보세요!
              </p>
            )}
          </div>

          {/* reviews */}
          <div className="mt-10">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-lg font-bold text-ink">
                <span aria-hidden>💬</span>
                참가자 후기
                <span className="text-muted">{stats.count}</span>
              </h2>
              {stats.count > 0 && (
                <RatingStars value={stats.avg} size={16} showValue />
              )}
            </div>

            <div className="mt-4 space-y-3">
              {reviews.map((r) => (
                <ReviewCard key={r.id} review={r} />
              ))}
            </div>

            <div className="mt-4">
              <ReviewForm meetupId={meetup.id} />
            </div>
          </div>
        </div>

        {/* sidebar */}
        <aside className="lg:sticky lg:top-20 lg:self-start">
          <div className="card p-5">
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-extrabold text-ink">
                {formatFee(meetup.fee)}
              </span>
              <BookmarkButton meetupId={meetup.id} variant="button" />
            </div>

            <dl className="mt-5 space-y-3.5 text-sm">
              <Info icon="📅" label="일정">
                {formatDateTime(meetup.date)}
              </Info>
              <Info icon="⏱" label="진행 시간">
                {formatDuration(meetup.duration)}
              </Info>
              <Info icon="📍" label="장소">
                <span className="font-medium text-ink">{meetup.region}</span>
                <br />
                {meetup.venue}
              </Info>
              <Info icon="👥" label="정원">
                {meetup.attendees.length}/{meetup.capacity}명
                {full ? (
                  <span className="ml-1 font-semibold text-flame-600">
                    · 마감
                  </span>
                ) : (
                  <span className="ml-1 font-semibold text-flame-600">
                    · {left}자리 남음
                  </span>
                )}
              </Info>
            </dl>

            <div className="mt-5">
              {applied ? (
                <div className="rounded-xl bg-flame-50 px-4 py-3 text-center text-sm font-semibold text-flame-700">
                  신청 완료된 모임이에요 ✓
                </div>
              ) : full ? (
                <button className="btn w-full cursor-not-allowed bg-stone-100 text-faint" disabled>
                  정원이 마감됐어요
                </button>
              ) : (
                <Link
                  href={`/meetups/${meetup.id}/apply`}
                  className="btn btn-primary w-full"
                >
                  참가 신청하기 »
                </Link>
              )}
              <p className="mt-2 text-center text-xs text-faint">
                신청 후 호스트 확인을 거쳐 확정됩니다.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Info({
  icon,
  label,
  children,
}: {
  icon: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-2.5">
      <span className="mt-0.5" aria-hidden>
        {icon}
      </span>
      <div className="min-w-0">
        <dt className="text-xs font-medium text-faint">{label}</dt>
        <dd className="text-ink">{children}</dd>
      </div>
    </div>
  );
}
