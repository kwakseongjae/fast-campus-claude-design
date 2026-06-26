"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  categories,
  getApplications,
  getBookmarks,
  getMeetup,
  getUser,
  logout,
  setUser,
  useStore,
} from "@/lib/store";
import type { CategoryId, User } from "@/lib/types";
import { formatDateTime, gradientFor } from "@/lib/format";
import { Avatar } from "@/components/Avatar";
import { MeetupCard } from "@/components/MeetupCard";
import { EmptyState } from "@/components/EmptyState";

type Tab = "applications" | "bookmarks" | "profile";

export default function MyPage() {
  const [mounted, setMounted] = useState(false);
  const [tab, setTab] = useState<Tab>("applications");
  const user = useStore(() => getUser());
  const applications = useStore(() => getApplications());
  const bookmarkIds = useStore(() => getBookmarks());

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <div className="h-32 animate-pulse rounded-2xl bg-stone-100" />
      </div>
    );
  }

  const bookmarks = bookmarkIds
    .map((id) => getMeetup(id))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));

  const tabs: { id: Tab; label: string; count: number; icon: string }[] = [
    {
      id: "applications",
      label: "신청 내역",
      count: applications.length,
      icon: "🎫",
    },
    {
      id: "bookmarks",
      label: "북마크",
      count: bookmarks.length,
      icon: "🔖",
    },
    {
      id: "profile",
      label: "내 정보",
      count: 0,
      icon: "👤",
    },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      {/* header */}
      <div className="card flex flex-col items-start gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
        <Avatar name={user?.name ?? "게스트"} size={64} />
        <div className="flex-1">
          <h1 className="text-xl font-extrabold text-ink">
            {user ? `${user.name}님` : "게스트"}
          </h1>
          <p className="text-sm text-muted">
            {user ? user.email : "로그인하고 모든 기능을 사용해보세요."}
          </p>
        </div>
        {user ? (
          <button onClick={() => logout()} className="btn btn-secondary">
            로그아웃
          </button>
        ) : (
          <Link href="/login" className="btn btn-primary">
            로그인
          </Link>
        )}
      </div>

      {/* tabs */}
      <div className="mt-6 flex gap-1 rounded-xl border border-line bg-surface p-1">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
              tab === t.id
                ? "flame-gradient text-white shadow-sm"
                : "text-muted hover:text-ink"
            }`}
          >
            {t.icon}
            {t.label}
            {t.count > 0 && (
              <span
                className={`rounded-[2px] px-1.5 text-xs ${
                  tab === t.id ? "bg-white/25" : "bg-stone-100 text-muted"
                }`}
              >
                {t.count}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="mt-6">
        {tab === "applications" && (
          <ApplicationsTab applications={applications} />
        )}
        {tab === "bookmarks" && <BookmarksTab meetups={bookmarks} />}
        {tab === "profile" && <ProfileTab user={user} />}
      </div>
    </div>
  );
}

function ApplicationsTab({
  applications,
}: {
  applications: ReturnType<typeof getApplications>;
}) {
  if (!applications.length) {
    return (
      <EmptyState
        icon="🎫"
        title="아직 신청한 모임이 없어요"
        description="관심 가는 모임에 참가 신청을 하면 여기에 쌓여요."
        action={{ href: "/", label: "모임 둘러보기" }}
      />
    );
  }
  return (
    <ul className="space-y-3">
      {applications.map((a) => {
        const meetup = getMeetup(a.meetupId);
        if (!meetup) return null;
        const cat = categories.find((c) => c.id === meetup.category)!;
        return (
          <li key={a.id}>
            <Link
              href={`/meetups/${meetup.id}`}
              className="card flex items-center gap-4 p-4 transition hover:border-flame-300"
            >
              <div
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl text-2xl"
                style={{ backgroundImage: gradientFor(meetup.id) }}
              >
                {cat.emoji}
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="truncate font-bold text-ink">{meetup.title}</h3>
                <p className="text-xs text-muted">
                  {formatDateTime(meetup.date)} · {meetup.region}
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-[2px] border border-flame-200 bg-flame-50 px-2 py-0.5 text-xs font-bold text-flame-700">
                ✔ 신청완료
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function BookmarksTab({
  meetups,
}: {
  meetups: ReturnType<typeof getMeetup>[];
}) {
  const valid = meetups.filter(Boolean) as NonNullable<typeof meetups[number]>[];
  if (!valid.length) {
    return (
      <EmptyState
        icon="🔖"
        title="북마크한 모임이 없어요"
        description="모임 카드의 북마크 버튼을 눌러 나중에 볼 모임을 저장하세요."
        action={{ href: "/", label: "모임 둘러보기" }}
      />
    );
  }
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {valid.map((m) => (
        <MeetupCard key={m.id} meetup={m} />
      ))}
    </div>
  );
}

function ProfileTab({ user }: { user: User | null }) {
  const [interests, setInterests] = useState<CategoryId[]>(
    user?.interests ?? []
  );
  const [saved, setSaved] = useState(false);

  if (!user) {
    return (
      <EmptyState
        icon="👤"
        title="로그인이 필요해요"
        description="로그인하면 관심사를 저장하고 맞춤 추천을 받을 수 있어요."
        action={{ href: "/login", label: "로그인하기" }}
      />
    );
  }

  const toggle = (id: CategoryId) =>
    setInterests((cur) =>
      cur.includes(id) ? cur.filter((c) => c !== id) : [...cur, id]
    );

  const save = () => {
    setUser({ ...user, interests });
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };

  return (
    <div className="space-y-6">
      <section className="card p-5 sm:p-6">
        <h2 className="text-base font-bold text-ink">기본 정보</h2>
        <dl className="mt-4 space-y-3 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted">이름</dt>
            <dd className="font-medium text-ink">{user.name}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted">이메일</dt>
            <dd className="font-medium text-ink">{user.email}</dd>
          </div>
        </dl>
      </section>

      <section className="card p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-ink">관심 카테고리</h2>
          {saved && (
            <span className="animate-fade-up text-sm font-semibold text-flame-600">
              저장됨 ✓
            </span>
          )}
        </div>
        <p className="mt-1 text-sm text-muted">
          관심사를 바탕으로 맞춤 모임을 추천해드려요.
        </p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          {categories.map((c) => {
            const on = interests.includes(c.id);
            return (
              <button
                key={c.id}
                onClick={() => toggle(c.id)}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-sm font-medium transition ${
                  on
                    ? "border-flame-400 bg-flame-50 text-flame-700"
                    : "border-line bg-surface text-muted hover:border-flame-300"
                }`}
              >
                <span className="text-lg">{c.emoji}</span>
                <span className="flex-1">{c.name}</span>
                {on && <span className="font-bold text-flame-500">✔</span>}
              </button>
            );
          })}
        </div>
        <button onClick={save} className="btn btn-primary mt-4">
          관심사 저장
        </button>
      </section>
    </div>
  );
}
