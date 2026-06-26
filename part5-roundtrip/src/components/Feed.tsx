"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { categories, getMeetups, useStore } from "@/lib/store";
import type { CategoryId } from "@/lib/types";
import { MeetupCard } from "./MeetupCard";
import { EmptyState } from "./EmptyState";

type FeeFilter = "all" | "free" | "paid";
type DateFilter = "all" | "week" | "month";

const REGIONS = ["전체", "서울", "온라인"];

function withinDays(iso: string, days: number) {
  const now = new Date();
  const target = new Date(iso);
  const diff = (target.getTime() - now.getTime()) / 86400000;
  return diff >= -0.5 && diff <= days;
}

export function Feed() {
  const meetups = useStore(() => getMeetups());

  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<CategoryId | "all">("all");
  const [region, setRegion] = useState("전체");
  const [fee, setFee] = useState<FeeFilter>("all");
  const [date, setDate] = useState<DateFilter>("all");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return meetups
      .filter((m) => (cat === "all" ? true : m.category === cat))
      .filter((m) =>
        region === "전체"
          ? true
          : region === "온라인"
            ? m.region.includes("온라인")
            : m.region.includes(region)
      )
      .filter((m) =>
        fee === "all" ? true : fee === "free" ? m.fee === 0 : m.fee > 0
      )
      .filter((m) =>
        date === "all"
          ? true
          : withinDays(m.date, date === "week" ? 7 : 30)
      )
      .filter((m) =>
        q
          ? m.title.toLowerCase().includes(q) ||
            m.summary.toLowerCase().includes(q) ||
            m.tags.some((t) => t.toLowerCase().includes(q))
          : true
      )
      .sort((a, b) => (a.date < b.date ? -1 : 1));
  }, [meetups, query, cat, region, fee, date]);

  const activeFilters =
    (cat !== "all" ? 1 : 0) +
    (region !== "전체" ? 1 : 0) +
    (fee !== "all" ? 1 : 0) +
    (date !== "all" ? 1 : 0);

  const reset = () => {
    setCat("all");
    setRegion("전체");
    setFee("all");
    setDate("all");
    setQuery("");
  };

  return (
    <div>
      {/* category chips */}
      <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
        <Chip active={cat === "all"} onClick={() => setCat("all")}>
          전체
        </Chip>
        {categories.map((c) => (
          <Chip
            key={c.id}
            active={cat === c.id}
            onClick={() => setCat(cat === c.id ? "all" : c.id)}
          >
            <span aria-hidden>{c.emoji}</span> {c.name}
          </Chip>
        ))}
      </div>

      {/* search + filter toggle */}
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search
            size={18}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-faint"
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="모임, 주제, 태그 검색"
            className="field pl-10"
          />
        </div>
        <button
          onClick={() => setShowFilters((s) => !s)}
          className="btn btn-secondary"
        >
          <SlidersHorizontal size={16} />
          필터
          {activeFilters > 0 && (
            <span className="ml-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full flame-gradient px-1.5 text-xs font-bold text-white">
              {activeFilters}
            </span>
          )}
        </button>
      </div>

      {/* filter panel */}
      {showFilters && (
        <div className="card animate-fade-up mt-3 grid gap-4 p-4 sm:grid-cols-3">
          <FilterGroup
            label="지역"
            value={region}
            options={REGIONS.map((r) => ({ value: r, label: r }))}
            onChange={setRegion}
          />
          <FilterGroup
            label="참가비"
            value={fee}
            options={[
              { value: "all", label: "전체" },
              { value: "free", label: "무료" },
              { value: "paid", label: "유료" },
            ]}
            onChange={(v) => setFee(v as FeeFilter)}
          />
          <FilterGroup
            label="일정"
            value={date}
            options={[
              { value: "all", label: "전체" },
              { value: "week", label: "이번 주" },
              { value: "month", label: "한 달 내" },
            ]}
            onChange={(v) => setDate(v as DateFilter)}
          />
        </div>
      )}

      {/* result meta */}
      <div className="mt-6 flex items-center justify-between">
        <p className="text-sm text-muted">
          <span className="font-bold text-ink">{filtered.length}개</span>의 모임
        </p>
        {(activeFilters > 0 || query) && (
          <button
            onClick={reset}
            className="inline-flex items-center gap-1 text-sm font-medium text-flame-600 hover:underline"
          >
            <X size={14} /> 필터 초기화
          </button>
        )}
      </div>

      {/* grid */}
      {filtered.length > 0 ? (
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((m) => (
            <MeetupCard key={m.id} meetup={m} />
          ))}
        </div>
      ) : (
        <div className="mt-4">
          <EmptyState
            icon={<Search size={24} />}
            title="조건에 맞는 모임이 없어요"
            description="필터를 조금 넓혀보거나, 검색어를 바꿔보세요."
          />
        </div>
      )}
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`shrink-0 rounded-[3px] border px-3.5 py-1.5 text-sm font-bold transition ${
        active
          ? "border-[#c2400a] flame-gradient text-white [text-shadow:0_-1px_0_rgba(0,0,0,0.25)]"
          : "border-[#9aa6b4] bg-gradient-to-b from-white to-[#dde2e9] text-[#444] hover:text-flame-600"
      }`}
    >
      {children}
    </button>
  );
}

function FilterGroup({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <p className="label">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o.value}
            onClick={() => onChange(o.value)}
            className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition ${
              value === o.value
                ? "border-flame-400 bg-flame-50 text-flame-700"
                : "border-line bg-surface text-muted hover:border-flame-300"
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
