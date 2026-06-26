"use client";

import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import {
  getHost,
  getMeetupsByHost,
  getReviews,
  reviewStats,
  useStore,
} from "@/lib/store";
import { joinedAgo } from "@/lib/format";
import { Avatar } from "@/components/Avatar";
import { VerifiedBadge } from "@/components/Badge";
import { MeetupCard } from "@/components/MeetupCard";
import { ReviewCard } from "@/components/ReviewCard";

export default function HostProfilePage() {
  const params = useParams<{ id: string }>();
  const id = params.id;
  const host = useStore(() => getHost(id));
  const meetups = useStore(() => getMeetupsByHost(id));

  if (!host) return notFound();

  // aggregate reviews across this host's meetups
  const reviews = meetups
    .flatMap((m) => getReviews(m.id))
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  const totalReviews = meetups.reduce(
    (s, m) => s + reviewStats(m.id).count,
    0
  );

  const now = new Date();
  const upcoming = meetups
    .filter((m) => new Date(m.date) >= now)
    .sort((a, b) => (a.date < b.date ? -1 : 1));
  const past = meetups
    .filter((m) => new Date(m.date) < now)
    .sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
      <Link
        href="/hosts"
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-flame-600"
      >
« 호스트 목록으로
      </Link>

      {/* header */}
      <div className="card overflow-hidden">
        <div className="h-24 flame-gradient opacity-90" />
        <div className="px-5 pb-6 sm:px-8">
          <div className="-mt-10 flex flex-col gap-4 sm:flex-row sm:items-end">
            <div className="rounded-full ring-4 ring-surface">
              <Avatar name={host.name} size={80} />
            </div>
            <div className="flex-1 pb-1">
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-extrabold text-ink">
                  {host.name}
                </h1>
                {host.verified && <VerifiedBadge />}
              </div>
              <p className="mt-1 text-muted">{host.title}</p>
            </div>
          </div>

          <p className="mt-5 max-w-2xl leading-relaxed text-stone-700">
            {host.bio}
          </p>

          {/* stats */}
          <div className="mt-6 grid grid-cols-3 gap-3 sm:max-w-md">
            <Stat icon="★" value={host.rating.toFixed(1)} label="평균 평점" />
            <Stat icon="📅" value={`${host.hostedCount}회`} label="개최 이력" />
            <Stat icon="💬" value={`${totalReviews}`} label="받은 후기" />
          </div>
          <p className="mt-3 text-xs text-faint">{joinedAgo(host.joinedAt)}</p>
        </div>
      </div>

      {/* upcoming meetups */}
      <section className="mt-10">
        <h2 className="text-lg font-bold text-ink">
          진행 예정 모임{" "}
          <span className="text-muted">{upcoming.length}</span>
        </h2>
        {upcoming.length > 0 ? (
          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {upcoming.map((m) => (
              <MeetupCard key={m.id} meetup={m} />
            ))}
          </div>
        ) : (
          <p className="mt-3 text-sm text-muted">
            예정된 모임이 없어요.
          </p>
        )}
      </section>

      {/* past meetups */}
      {past.length > 0 && (
        <section className="mt-10">
          <h2 className="text-lg font-bold text-ink">
            지난 모임 <span className="text-muted">{past.length}</span>
          </h2>
          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {past.map((m) => (
              <MeetupCard key={m.id} meetup={m} />
            ))}
          </div>
        </section>
      )}

      {/* reviews */}
      {reviews.length > 0 && (
        <section className="mt-10">
          <h2 className="flex items-center gap-2 text-lg font-bold text-ink">
            <span aria-hidden>💬</span>
            참가자 후기 <span className="text-muted">{reviews.length}</span>
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {reviews.slice(0, 6).map((r) => (
              <ReviewCard key={r.id} review={r} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function Stat({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
}) {
  return (
    <div className="rounded-xl border border-line bg-canvas/60 p-3 text-center">
      <div className="flex items-center justify-center gap-1 text-flame-500">
        {icon}
      </div>
      <p className="mt-1 text-lg font-extrabold text-ink">{value}</p>
      <p className="text-xs text-muted">{label}</p>
    </div>
  );
}
