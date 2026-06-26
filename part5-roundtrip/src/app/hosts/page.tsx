"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { getHosts, useStore } from "@/lib/store";
import { HostCard } from "@/components/HostCard";

type Sort = "rating" | "hosted" | "recent";

export default function HostsPage() {
  const hosts = useStore(() => getHosts());
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("rating");
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return hosts
      .filter((h) => (verifiedOnly ? h.verified : true))
      .filter((h) =>
        q
          ? h.name.toLowerCase().includes(q) ||
            h.title.toLowerCase().includes(q)
          : true
      )
      .sort((a, b) => {
        if (sort === "rating") return b.rating - a.rating;
        if (sort === "hosted") return b.hostedCount - a.hostedCount;
        return a.joinedAt < b.joinedAt ? 1 : -1;
      });
  }, [hosts, query, sort, verifiedOnly]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-6">
        <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
          호스트
        </h1>
        <p className="mt-1 text-muted">
          모임을 이끄는 검증된 호스트들. 평점과 개최 이력을 보고 믿을 수 있는
          호스트를 찾아보세요.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search
            size={18}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-faint"
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="호스트 이름·타이틀 검색"
            className="field pl-10"
          />
        </div>
        <div className="flex items-center gap-2">
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="field w-auto cursor-pointer pr-8 font-medium"
          >
            <option value="rating">평점순</option>
            <option value="hosted">개최순</option>
            <option value="recent">최신 가입순</option>
          </select>
          <button
            onClick={() => setVerifiedOnly((v) => !v)}
            className={`btn ${
              verifiedOnly ? "btn-primary" : "btn-secondary"
            }`}
          >
            인증만
          </button>
        </div>
      </div>

      <p className="mt-6 text-sm text-muted">
        <span className="font-bold text-ink">{list.length}명</span>의 호스트
      </p>

      <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((h) => (
          <HostCard key={h.id} host={h} />
        ))}
      </div>
    </div>
  );
}
