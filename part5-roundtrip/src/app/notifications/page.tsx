"use client";

import { useEffect, useState } from "react";
import { categories, getPrefs, getUser, setPrefs } from "@/lib/store";
import type { CategoryId, NotificationPrefs } from "@/lib/types";
import { Toggle } from "@/components/Toggle";

export default function NotificationsPage() {
  const [prefs, setLocal] = useState<NotificationPrefs | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const user = getUser();
    setLocal(getPrefs(user?.id ?? "guest"));
  }, []);

  const persist = (next: NotificationPrefs) => {
    setLocal(next);
    setPrefs(next);
    setSaved(true);
    window.clearTimeout((persist as { t?: number }).t);
    (persist as { t?: number }).t = window.setTimeout(
      () => setSaved(false),
      1800
    );
  };

  if (!prefs) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
        <div className="h-40 animate-pulse rounded-2xl bg-stone-100" />
      </div>
    );
  }

  const toggleCategory = (id: CategoryId) =>
    persist({
      ...prefs,
      categories: { ...prefs.categories, [id]: !prefs.categories[id] },
    });

  const toggleChannel = (key: keyof NotificationPrefs["channels"]) =>
    persist({
      ...prefs,
      channels: { ...prefs.channels, [key]: !prefs.channels[key] },
    });

  const allOff = Object.values(prefs.categories).every((v) => !v);

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-extrabold text-ink sm:text-3xl">
            <span aria-hidden>🔔</span>
            알림 설정
          </h1>
          <p className="mt-1 text-muted">
            관심 있는 카테고리의 새 모임만 받아보세요.
          </p>
        </div>
        {saved && (
          <span className="animate-fade-up inline-flex items-center gap-1 rounded-[2px] border border-flame-200 bg-flame-50 px-2.5 py-1 text-sm font-bold text-flame-700">
            ✔ 저장됨
          </span>
        )}
      </div>

      {/* categories */}
      <section className="card mt-8 p-5 sm:p-6">
        <h2 className="text-base font-bold text-ink">카테고리별 알림</h2>
        <p className="mt-1 text-sm text-muted">
          선택한 카테고리에 새 모임이 열리면 알려드려요.
        </p>
        <ul className="mt-4 divide-y divide-line">
          {categories.map((c) => (
            <li
              key={c.id}
              className="flex items-center justify-between gap-4 py-3.5"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-[3px] border border-flame-200 bg-flame-50 text-lg">
                  {c.emoji}
                </span>
                <div>
                  <p className="font-semibold text-ink">{c.name}</p>
                  <p className="text-xs text-muted">
                    {c.id} 카테고리 새 모임 알림
                  </p>
                </div>
              </div>
              <Toggle
                checked={prefs.categories[c.id]}
                onChange={() => toggleCategory(c.id)}
                label={`${c.name} 알림`}
              />
            </li>
          ))}
        </ul>
        {allOff && (
          <p className="mt-3 rounded-lg bg-stone-50 px-3 py-2 text-sm text-muted">
            모든 카테고리 알림이 꺼져 있어요. 새 모임 소식을 놓칠 수 있어요.
          </p>
        )}
      </section>

      {/* channels */}
      <section className="card mt-6 p-5 sm:p-6">
        <h2 className="text-base font-bold text-ink">받을 채널</h2>
        <p className="mt-1 text-sm text-muted">
          어떤 방법으로 알림을 받을지 선택하세요.
        </p>
        <ul className="mt-4 divide-y divide-line">
          <ChannelRow
            icon="📧"
            title="이메일"
            desc="모임 소식과 신청 확정을 메일로"
            checked={prefs.channels.email}
            onChange={() => toggleChannel("email")}
          />
          <ChannelRow
            icon="📱"
            title="푸시 알림"
            desc="앱 푸시로 즉시 받기"
            checked={prefs.channels.push}
            onChange={() => toggleChannel("push")}
          />
          <ChannelRow
            icon="✉"
            title="SMS"
            desc="중요한 알림만 문자로"
            checked={prefs.channels.sms}
            onChange={() => toggleChannel("sms")}
          />
        </ul>
      </section>
    </div>
  );
}

function ChannelRow({
  icon,
  title,
  desc,
  checked,
  onChange,
}: {
  icon: string;
  title: string;
  desc: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <li className="flex items-center justify-between gap-4 py-3.5">
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-[3px] border border-[#c4ccd6] bg-[#eef1f5] text-lg">
          {icon}
        </span>
        <div>
          <p className="font-semibold text-ink">{title}</p>
          <p className="text-xs text-muted">{desc}</p>
        </div>
      </div>
      <Toggle checked={checked} onChange={onChange} label={title} />
    </li>
  );
}
